// Commits the portal's new consolidations: one commit per consolidation, oldest first across all
// codes, dated with the day it came into force. A first run commits every consolidation the
// portal lists (the backfill); later runs only the new ones.
//
// The portal is read with the legislatie server's own client and parser (foreverworks/mcps,
// servers/legislatie, built at the commit .mcps-ref names), through the egress Worker when
// LEGISLATIE_BASE_URL and LEGISLATIE_PROXY_TOKEN are set, else directly.
//
//   LEGISLATIE_PARSER_DIR   the built servers/legislatie (default vendor/mcps/servers/legislatie)
//   SYNC_CODES              only these codes, comma separated (default: all)
//   SYNC_BUDGET_SECONDS     stop starting new consolidations after this long (default: no limit)
//   SYNC_HTML_CACHE         keep fetched pages in this folder and read them from it (a backfill's reruns)

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readIndex, readUnit, writeIndex, writeUnit } from "./format.ts";
import { pending, sameUnit, titleDate, unitsOf, type ParsedDocument } from "./units.ts";

interface Code { key: string; name: string; act: string; docId: number; title: string }
interface Portal { page(docId: number): Promise<{ html: string }> }

const parserDir = resolve(process.env.LEGISLATIE_PARSER_DIR ?? "vendor/mcps/servers/legislatie");
const load = (rel: string) => import(pathToFileURL(join(parserDir, "dist", rel)).href);
const { CODES, pageUrl } = (await load("domain/acts.js")) as { CODES: readonly Code[]; pageUrl(docId: number): string };
const { parseDocument } = (await load("domain/page.js")) as { parseDocument(html: string, docId: number): ParsedDocument };
const { makePortal } = (await load("infra/portal.js")) as { makePortal(now: () => number, options?: object): Portal };

const base = process.env.LEGISLATIE_BASE_URL?.replace(/\/+$/, "") || undefined;
const token = process.env.LEGISLATIE_PROXY_TOKEN || undefined;
if ((base === undefined) !== (token === undefined)) throw new Error("set both LEGISLATIE_BASE_URL and LEGISLATIE_PROXY_TOKEN, or neither");
const portal = makePortal(Date.now, base ? { base, headers: { authorization: `Bearer ${token}` } } : {});

const only = process.env.SYNC_CODES?.split(",").map((s) => s.trim()).filter(Boolean);
const codes = only ? CODES.filter((c) => only.includes(c.key)) : CODES;
if (only && codes.length !== only.length) throw new Error(`unknown code in SYNC_CODES: ${only.join(",")}`);
const budgetMs = Number(process.env.SYNC_BUDGET_SECONDS ?? "Infinity") * 1000;
const started = Date.now();

/** A consolidation whose units fall below this share of those held is refused, not committed. */
const MIN_SHARE = 0.5;
const UNIT_FILE = /^(?:art|pct|anexa)-.+\.md$/;

async function probe(): Promise<void> {
  if (!base) return;
  const where = await fetch(`${base}/__where`, { headers: { authorization: `Bearer ${token}` } });
  if (!where.ok) throw new Error(`egress Worker /__where: HTTP ${where.status}`);
  console.log("egress Worker:", JSON.stringify(await where.json()));
}

const htmlCache = process.env.SYNC_HTML_CACHE || undefined;
const ATTEMPTS = 4;

/** The portal client retries its own HTTP errors; a page that times out whole gets a few more tries here. */
async function fetchPage(docId: number): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    try {
      return (await portal.page(docId)).html;
    } catch (e) {
      if (attempt >= ATTEMPTS || refusal(e) !== undefined) throw e;
      console.log(`document ${docId}: ${e instanceof Error ? e.message : String(e)}; trying again (${attempt}/${ATTEMPTS - 1})`);
      await new Promise((r) => setTimeout(r, 30_000 * attempt));
    }
  }
}

async function read(docId: number): Promise<ParsedDocument> {
  const cached = htmlCache ? join(htmlCache, `${docId}.html`) : undefined;
  let html: string;
  if (cached && existsSync(cached)) html = readFileSync(cached, "utf8");
  else {
    html = await fetchPage(docId);
    if (cached) {
      mkdirSync(htmlCache!, { recursive: true });
      writeFileSync(cached, html);
    }
  }
  return parseDocument(html, docId);
}

/** The parser's own refusal of a page (it calls it drift), as opposed to a failure to reach the portal. */
function refusal(e: unknown): string | undefined {
  const error = (e as { error?: { kind?: string; message?: string } } | null)?.error;
  return error?.kind === "drift" ? error.message : undefined;
}

function git(args: string[], date?: string): string {
  const env = date ? { ...process.env, GIT_AUTHOR_DATE: `${date}T00:00:00+0000`, GIT_COMMITTER_DATE: `${date}T00:00:00+0000` } : process.env;
  return execFileSync("git", args, { encoding: "utf8", env });
}

/** Writes one consolidation of a code into codes/<key>/ and commits it. Returns what changed. */
function commit(code: Code, doc: ParsedDocument, date: string): { changed: number; removed: number; units: number } {
  const dir = join("codes", code.key);
  mkdirSync(dir, { recursive: true });
  const source = pageUrl(doc.docId);
  const units = unitsOf(doc, code.key, source);
  const held = readdirSync(dir).filter((f) => UNIT_FILE.test(f));
  if (units.length === 0 || units.length < held.length * MIN_SHARE) {
    throw new Error(`${code.key} ${date} (document ${doc.docId}): ${units.length} units against ${held.length} held; refusing a consolidation that looks misparsed`);
  }
  let changed = 0;
  const keep = new Set<string>();
  for (const { file, unit } of units) {
    keep.add(file);
    const path = join(dir, file);
    if (existsSync(path) && sameUnit(readUnit(readFileSync(path, "utf8")), unit)) continue;
    writeFileSync(path, writeUnit({ ...unit, since: date }));
    changed++;
  }
  const gone = held.filter((f) => !keep.has(f));
  for (const f of gone) unlinkSync(join(dir, f));
  writeFileSync(join(dir, "index.md"), writeIndex({
    code: code.key, title: code.name, act: code.act, consolidation: date, documentId: doc.docId, source,
    units: units.map(({ file, unit }) => ({ file, title: unit.title })),
  }));
  git(["add", "-A", dir]);
  git(["commit", "-q", "-m", `${code.name}: consolidation of ${date}\n\n${changed} units changed, ${gone.length} removed, ${units.length} in force.\nSource: ${source}`], date);
  return { changed, removed: gone.length, units: units.length };
}

await probe();

// Every code's newest page lists all its consolidations; keep it, it is also the newest one.
const newest = new Map<number, ParsedDocument>();
const lists = [];
for (const code of codes) {
  const indexPath = join("codes", code.key, "index.md");
  const held = existsSync(indexPath) ? readIndex(readFileSync(indexPath, "utf8")).consolidation : undefined;
  const doc = await read(code.docId);
  newest.set(doc.docId, doc);
  // A form never consolidated (the Constitution's) is one version, dated with the act's own date.
  const single = doc.form.kind === "consolidated" ? doc.form.consolidatedOn : titleDate(doc.title);
  const versions = doc.versions.length > 0 ? doc.versions : single ? [{ docId: doc.docId, consolidatedOn: single }] : [];
  if (versions.length === 0) console.log(`${code.key}: the portal lists no consolidation; skipped`);
  lists.push({ code: code.key, held, versions });
}

const todo = pending(lists);
console.log(`${todo.length} consolidations to commit`);
let done = 0;
const refused: string[] = [];
const hollow: string[] = [];
for (const p of todo) {
  if (Date.now() - started > budgetMs) {
    console.log(`budget reached; ${todo.length - done} consolidations wait for the next run`);
    break;
  }
  const code = codes.find((c) => c.key === p.code)!;
  let doc: ParsedDocument;
  try {
    doc = newest.get(p.docId) ?? (await read(p.docId));
  } catch (e) {
    const why = refusal(e);
    if (why === undefined) throw e;
    // One consolidation the parser cannot read is left out; the next one carries its changes.
    refused.push(`${p.code} ${p.date} (document ${p.docId}): ${why}`);
    console.log(`REFUSED ${refused.at(-1)}`);
    continue;
  }
  if (doc.articles.length === 0 && doc.points.length === 0 && doc.annexes.length === 0) {
    // The portal lists some consolidations with only their header and no text (cod-procedura-penala
    // 2017-03-02, document 186645). There is nothing to commit; the next consolidation carries the
    // changes, and while this one is the newest, the next run asks for it again.
    hollow.push(`${p.code} ${p.date} (document ${p.docId})`);
    console.log(`HOLLOW ${hollow.at(-1)}: the portal's page has no text; skipped`);
    continue;
  }
  if (doc.form.kind === "consolidated" && doc.form.consolidatedOn !== p.date) {
    console.log(`${p.code}: document ${p.docId} says ${doc.form.consolidatedOn}, its list said ${p.date}; using the list's date`);
  }
  const r = commit(code, doc, p.date);
  done++;
  console.log(`${p.code} ${p.date} (document ${p.docId}): ${r.changed} changed, ${r.removed} removed, ${r.units} units [${done}/${todo.length}]`);
}

if (hollow.length > 0) console.log(`${hollow.length} consolidations published without text, skipped:\n${hollow.join("\n")}`);
if (refused.length > 0) {
  console.log(`${refused.length} consolidations the parser refused, left out:\n${refused.join("\n")}`);
  process.exitCode = 2;
}
