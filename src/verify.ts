// Checks a published (or local) build the way a reader would use it: counts the articles, then asks
// the golden questions (golden/questions.jsonl) and measures where the article that answers each one
// ranks, in two stages:
//
//   vector  each question's BGE-M3 vector (Workers AI, as the texts were embedded) against every
//           chunk in force, articles ranked by their best chunk. Question vectors are kept in a cache
//           file, so an unchanged set embeds nothing.
//   rerank  the first CANDIDATES articles of that ranking reordered by Workers AI's relevance model,
//           which reads the question with each article's best chunk. It costs a model call per
//           question, so it runs only when asked (--rerank, or RERANK=true).
//
// The measures are compared with golden/baseline.json; a drop of more than one question's worth fails
// the run, and every question whose rank moved is printed. Exits 1 when a check fails. A spent daily
// Workers AI allocation is a warning, not a failure: it is the account's limit, not the dataset's fault.
//
//   node src/verify.ts [base] [--rerank] [--write-baseline]
//   base: a folder with the two Parquet files, or hf://datasets/foreverworks/legislatie-ro (default)
//   GOLDEN_VECTOR_CACHE: the question vectors' cache file (default .cache/golden-vectors.json)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { DuckDBInstance } from "@duckdb/node-api";
import { chunkInput, sha256 } from "./chunks.ts";
import { type Baseline, type Measures, type Question, type Ranks, answers, fingerprint, measures, moved, parseQuestions, rankOf, regressions, reranked } from "./golden.ts";
import { DIM, RERANK_MODEL, WORKERS_AI_MODEL, embedAll, rerank } from "./workers-ai.ts";

const args = process.argv.slice(2);
const base = args.find((a) => !a.startsWith("--")) ?? "hf://datasets/foreverworks/legislatie-ro";
const withRerank = args.includes("--rerank") || process.env.RERANK === "true";
const writeBaseline = args.includes("--write-baseline");
const QUESTIONS = new URL("../golden/questions.jsonl", import.meta.url);
const BASELINE = new URL("../golden/baseline.json", import.meta.url);
const CACHE = process.env.GOLDEN_VECTOR_CACHE ?? ".cache/golden-vectors.json";
/** How many articles of the vector ranking the reranker reads, as the fleet's rag does by default. */
const CANDIDATES = 20;
const PARALLEL = 4;

const file = (name: string) => `'${`${base}/${name}`.replace(/'/g, "''")}'`;
const spent = (e: unknown) => /daily .*allocation/i.test(String(e));

const db = await DuckDBInstance.create(":memory:");
const con = await db.connect();
const rows = async <T>(q: string) => (await con.runAndReadAll(q)).getRowObjectsJS() as T[];

const [count] = await rows<{ article_versions: number; in_force: number }>(
  `select count(*)::int as article_versions, count(*) filter (where valid_to is null)::int as in_force from ${file("articles.parquet")}`);
console.log(count);
let failed = count!.in_force > 0 ? 0 : 1;

// Every chunk in force, once, so each question is a scan of memory and not of the Hub. A unit is a
// file: the fiscal norms number their points again in every title, so code and number are not unique.
await con.run(`create table units as
  select a.file, a.code, a.article, a.text, e.chunk, e."start", e."end", e.vector::float[${DIM}] as vector
  from ${file("embeddings-bge-m3.parquet")} e join ${file("articles.parquet")} a using (sha256)
  where a.valid_to is null`);

const jsonl = readFileSync(QUESTIONS, "utf8");
const questions = parseQuestions(jsonl);
const inForce = new Set((await rows<{ u: string }>("select distinct code || ' ' || article as u from units")).map((r) => r.u));
for (const q of questions) {
  for (const u of answers(q)) {
    if (!inForce.has(`${u.code} ${u.article}`)) {
      failed++;
      console.log(`FAILED: ${q.id} expects ${u.code} art. ${u.article}, which is not in force in the dataset`);
    }
  }
}

/** The question vectors: from the cache when it holds them for this model, else embedded now. */
async function questionVectors(): Promise<Map<string, number[]> | undefined> {
  const cached: { model?: string; vectors?: Record<string, number[]> } = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, "utf8")) : {};
  const vectors = new Map(cached.model === WORKERS_AI_MODEL ? Object.entries(cached.vectors ?? {}) : []);
  const missing = questions.filter((q) => !vectors.has(sha256(q.question)));
  if (missing.length > 0) {
    try {
      await embedAll(missing.map((q) => q.question), (from, vs) => vs.forEach((v, i) => vectors.set(sha256(missing[from + i]!.question), Array.from(v))));
    } catch (e) {
      if (!spent(e)) throw e;
      return undefined;
    }
    mkdirSync(dirname(CACHE), { recursive: true });
    writeFileSync(CACHE, JSON.stringify({ model: WORKERS_AI_MODEL, vectors: Object.fromEntries(vectors) }));
  }
  console.log(`question vectors: ${questions.length - missing.length} from the cache, ${missing.length} embedded`);
  return vectors;
}

interface Candidate {
  code: string;
  article: string;
  score: number;
  passage: string;
}

async function candidates(vector: number[]): Promise<Candidate[]> {
  const found = await rows<{ code: string; article: string; score: number; text: string; chunk: number; start: number; end: number }>(`
    select any_value(code) as code, any_value(article) as article, max(s) as score, any_value(text) as text,
           arg_max(chunk, s) as chunk, arg_max("start", s) as "start", arg_max("end", s) as "end"
    from (select *, array_cosine_similarity(vector, [${vector.join(",")}]::float[${DIM}]) as s from units)
    group by file order by score desc limit ${CANDIDATES}`);
  return found.map((f) => ({ code: f.code, article: f.article, score: Math.round(f.score * 10_000) / 10_000, passage: chunkInput(f.text, f.chunk, f.start, f.end) }));
}

/** Runs fn over items, a few at a time, keeping their order. */
async function pool<T, R>(items: readonly T[], fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]!);
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  return out;
}

const vectors = await questionVectors();
if (vectors === undefined) {
  console.log("::warning::Workers AI's daily allocation is spent; the golden questions wait for the next run");
} else {
  const lists = await pool(questions, (q) => candidates(vectors.get(sha256(q.question))!));
  let reorders: Candidate[][] | undefined;
  if (withRerank) {
    try {
      reorders = await pool(questions, async (q) => {
        const list = lists[questions.indexOf(q)]!;
        return reranked(list, await rerank(q.question, list.map((c) => c.passage)));
      });
    } catch (e) {
      if (!spent(e)) throw e;
      console.log("::warning::Workers AI's daily allocation is spent; the rerank stage waits for the next run");
    }
  }

  const ranks: Ranks = {};
  const show = (r: number | null) => (r === null ? "miss" : String(r));
  questions.forEach((q: Question, i) => {
    const v = rankOf(q, lists[i]!);
    const r = reorders ? rankOf(q, reorders[i]!) : undefined;
    ranks[q.id] = r === undefined ? { vector: v } : { vector: v, rerank: r };
    const top = (reorders?.[i] ?? lists[i]!).slice(0, 3).map((c) => `${c.code} ${c.article}`).join(", ");
    console.log(`${q.id} [${q.style}] ${q.code} art. ${q.article}: vector ${show(v)}${r === undefined ? "" : `, rerank ${show(r)}`}; first: ${top}`);
  });

  const stage = (key: "vector" | "rerank"): Measures | undefined => {
    const list = Object.values(ranks).map((r) => r[key]);
    return list.every((r) => r !== undefined) ? measures(list as Array<number | null>) : undefined;
  };
  const now = { vector: stage("vector")!, rerank: reorders ? stage("rerank") : undefined };
  console.log(`vector (${WORKERS_AI_MODEL}): ${JSON.stringify(now.vector)}`);
  if (now.rerank) console.log(`rerank (${RERANK_MODEL}, ${CANDIDATES} candidates): ${JSON.stringify(now.rerank)}`);

  const baseline: Baseline = { questions: fingerprint(jsonl), vector: now.vector, ...(now.rerank ? { rerank: now.rerank } : {}), ranks };
  const text = `${JSON.stringify(baseline, null, 2)}\n`;
  if (writeBaseline) {
    writeFileSync(BASELINE, text);
    console.log(`wrote ${BASELINE.pathname}`);
  } else if (!existsSync(BASELINE)) {
    // Where the Workers AI credentials live only in CI, the first good run's log is where the baseline comes from.
    failed++;
    console.log(`FAILED: no golden/baseline.json; if this build is good, commit this as golden/baseline.json:\n::group::golden/baseline.json\n${text}::endgroup::`);
  } else {
    const b = JSON.parse(readFileSync(BASELINE, "utf8")) as Baseline;
    if (b.questions !== fingerprint(jsonl)) {
      failed++;
      console.log("FAILED: golden/baseline.json was measured on another question set; measure again with --rerank --write-baseline");
    } else {
      for (const line of moved(ranks, b.ranks)) console.log(`moved: ${line}`);
      const drops = [
        ...regressions("vector", now.vector, b.vector, questions.length),
        ...(now.rerank && b.rerank ? regressions("rerank", now.rerank, b.rerank, questions.length) : []),
      ];
      for (const d of drops) console.log(`FAILED: ${d}`);
      failed += drops.length;
    }
  }
}
process.exitCode = failed > 0 ? 1 : 0;
