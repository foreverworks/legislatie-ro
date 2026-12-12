// Builds articles.parquet from the repo's git history: one row per article version, with the
// dates it was in force. Run from the repo root: node src/export.ts [out/articles.parquet]

import { execFileSync, spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DuckDBInstance, listValue, VARCHAR, LIST } from "@duckdb/node-api";
import { content, readUnit } from "./format.ts";
import { parseRawLog, versions, type Version } from "./history.ts";
import { sha256 } from "./chunks.ts";

const out = process.argv[2] ?? "out/articles.parquet";

/** Reads many blobs through one `git cat-file --batch`. */
async function readBlobs(ids: string[]): Promise<Map<string, string>> {
  const proc = spawn("git", ["cat-file", "--batch"], { stdio: ["pipe", "pipe", "inherit"] });
  const chunks: Buffer[] = [];
  proc.stdout.on("data", (b: Buffer) => chunks.push(b));
  const done = new Promise<void>((resolve, reject) => proc.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`git cat-file exited ${code}`)))));
  proc.stdin.end(ids.join("\n") + "\n");
  await done;
  const all = Buffer.concat(chunks);
  const blobs = new Map<string, string>();
  let at = 0;
  for (const id of ids) {
    const nl = all.indexOf(10, at);
    const [sha, type, size] = all.subarray(at, nl).toString("utf8").split(" ");
    if (sha !== id || type !== "blob") throw new Error(`git cat-file answered ${sha} ${type} for ${id}`);
    const start = nl + 1;
    const end = start + Number(size);
    blobs.set(id, all.subarray(start, end).toString("utf8"));
    at = end + 1;
  }
  return blobs;
}

const log = execFileSync(
  "git",
  ["log", "--reverse", "--no-renames", "--raw", "--no-abbrev", "--date=short", "--format=%x01%H%x09%ad", "--", "codes/"],
  { encoding: "utf8", maxBuffer: 1 << 30 },
);
const all: Version[] = versions(parseRawLog(log));
const blobs = await readBlobs([...new Set(all.map((v) => v.blob))]);

mkdirSync(dirname(out), { recursive: true });
const db = await DuckDBInstance.create(":memory:");
const con = await db.connect();
await con.run(`create table articles (
  code varchar, kind varchar, article varchar, path varchar[], valid_from varchar, valid_to varchar,
  title varchar, text varchar, notes varchar[], sha256 varchar, source_url varchar, git_commit varchar, file varchar)`);
const app = await con.createAppender("articles");
for (const v of all) {
  const a = readUnit(blobs.get(v.blob)!);
  const text = content(a);
  app.appendVarchar(a.code);
  app.appendVarchar(a.kind);
  app.appendVarchar(a.article);
  app.appendList(listValue(a.path), LIST(VARCHAR));
  app.appendVarchar(v.validFrom);
  if (v.validTo === null) app.appendNull();
  else app.appendVarchar(v.validTo);
  app.appendVarchar(a.title);
  app.appendVarchar(text);
  app.appendList(listValue(a.notes), LIST(VARCHAR));
  app.appendVarchar(sha256(text));
  app.appendVarchar(a.source);
  app.appendVarchar(v.commit);
  app.appendVarchar(v.path);
  app.endRow();
}
app.closeSync();
await con.run(`copy (
    select code, kind, article, path, valid_from::date as valid_from, valid_to::date as valid_to, title, text, notes, sha256, source_url, git_commit, file
    from articles order by code, file, valid_from)
  to '${out.replace(/'/g, "''")}' (format parquet, compression zstd, row_group_size 20000)`);
const [row] = (await con.runAndReadAll("select count(*)::int as n, count(*) filter (where valid_to is null)::int as current from articles")).getRowObjectsJS();
console.log(`wrote ${out}: ${row!.n} unit versions, ${row!.current} in force`);
