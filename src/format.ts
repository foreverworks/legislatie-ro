// The mirror's file format: one Markdown file per article, with front matter.
//
// Front matter holds only what changes when the article's text changes, so a commit for a new
// consolidation touches exactly the articles it amended and `git log -p` on one file is that
// article's amendment history. What changes with every consolidation (its date, its document id)
// lives in the code's index.md.
//
// Every front matter value is written as JSON, which is also valid YAML: any YAML reader reads
// the files, and this module reads them back without a YAML dependency.

export interface Article {
  /** The code's slug, its folder under codes/, e.g. "cod-fiscal". */
  code: string;
  /** The article's number as the act writes it, e.g. "291" or "6^1". */
  article: string;
  /** The article's place in the act, outermost first, e.g. ["Titlul VII - Taxa pe valoarea adăugată", "Capitolul VIII - Cotele"]. */
  path: string[];
  /** The in-force date (YYYY-MM-DD) of the consolidation that gave the article this text. */
  since: string;
  /** The portal page of the consolidation that gave the article this text. */
  source: string;
  /** The article's text as Markdown, its heading line first. */
  text: string;
}

export interface CodeIndex {
  code: string;
  title: string;
  /** The act's own reference, e.g. "Legea nr. 227/2015". */
  act: string;
  /** The in-force date of the consolidation the files hold. */
  consolidation: string;
  /** The portal's document id of that consolidation. */
  documentId: number;
  source: string;
  /** The articles in the act's order, for the table of contents. */
  articles: Array<{ article: string; path: string[]; heading: string }>;
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The file name of an article: "6^1" becomes "art-6_1.md". Numbers keep their own order in index.md. */
export function articleFile(article: string): string {
  const safe = article.trim().replace(/\^/g, "_").replace(/[^0-9A-Za-z_.-]+/g, "-");
  if (safe === "" || safe.startsWith(".")) throw new Error(`article number cannot name a file: ${JSON.stringify(article)}`);
  return `art-${safe}.md`;
}

export function articlePath(code: string, article: string): string {
  return `codes/${code}/${articleFile(article)}`;
}

function frontMatter(fields: Array<[string, unknown]>): string {
  return ["---", ...fields.map(([k, v]) => `${k}: ${JSON.stringify(v)}`), "---"].join("\n");
}

/** Normalises text the same way everywhere, so a hash or a diff never sees a line-ending change. */
export function normaliseText(text: string): string {
  return text.replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
}

export function writeArticle(a: Article): string {
  if (!DATE.test(a.since)) throw new Error(`since is not a date: ${a.since}`);
  return frontMatter([
    ["code", a.code],
    ["article", a.article],
    ["path", a.path],
    ["since", a.since],
    ["source", a.source],
  ]) + "\n\n" + normaliseText(a.text) + "\n";
}

function readFrontMatter(file: string): { fields: Record<string, unknown>; body: string } {
  const match = /^---\n([\s\S]*?)\n---\n\n?([\s\S]*)$/.exec(file);
  if (!match) throw new Error("no front matter");
  const fields: Record<string, unknown> = {};
  for (const line of match[1]!.split("\n")) {
    const at = line.indexOf(": ");
    if (at < 1) throw new Error(`bad front matter line: ${line}`);
    fields[line.slice(0, at)] = JSON.parse(line.slice(at + 2));
  }
  return { fields, body: match[2]! };
}

function str(fields: Record<string, unknown>, key: string): string {
  const v = fields[key];
  if (typeof v !== "string") throw new Error(`${key} is not a string`);
  return v;
}

export function readArticle(file: string): Article {
  const { fields, body } = readFrontMatter(file);
  const path = fields.path;
  if (!Array.isArray(path) || !path.every((p) => typeof p === "string")) throw new Error("path is not a list of strings");
  return {
    code: str(fields, "code"),
    article: str(fields, "article"),
    path,
    since: str(fields, "since"),
    source: str(fields, "source"),
    text: normaliseText(body),
  };
}

export function writeIndex(ix: CodeIndex): string {
  const toc = ix.articles
    .map((a) => `- [Art. ${a.article}](${articleFile(a.article)})${a.heading ? ` ${a.heading}` : ""}`)
    .join("\n");
  return frontMatter([
    ["code", ix.code],
    ["title", ix.title],
    ["act", ix.act],
    ["consolidation", ix.consolidation],
    ["document_id", ix.documentId],
    ["source", ix.source],
  ]) + `\n\n# ${ix.title}\n\nConsolidated form in force from ${ix.consolidation}. Source: ${ix.source}\n\n${toc}\n`;
}

export function readIndex(file: string): Omit<CodeIndex, "articles"> {
  const { fields } = readFrontMatter(file);
  const documentId = fields.document_id;
  if (typeof documentId !== "number") throw new Error("document_id is not a number");
  return {
    code: str(fields, "code"),
    title: str(fields, "title"),
    act: str(fields, "act"),
    consolidation: str(fields, "consolidation"),
    documentId,
    source: str(fields, "source"),
  };
}
