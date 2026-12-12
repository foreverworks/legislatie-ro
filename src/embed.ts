// Builds embeddings-bge-m3.parquet for articles.parquet. A text already embedded (same sha256,
// same model) is copied from the cache, the dataset's previous embeddings file, so only new or
// changed texts reach the model.
//
//   node src/embed.ts <articles.parquet> <out.parquet> [cache.parquet | hf://datasets/...]
//
// The vectors come from Workers AI (src/workers-ai.ts: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN).
// EMBED_BUDGET_SECONDS stops embedding new texts after that long and writes what it has.

import { DuckDBInstance, arrayValue, ARRAY, FLOAT } from "@duckdb/node-api";
import { chunk, type Chunk } from "./chunks.ts";
import { DIM, embedAll } from "./workers-ai.ts";

export const MODEL = "BAAI/bge-m3";

const [articles, out, cache] = process.argv.slice(2);
if (!articles || !out) throw new Error("usage: node src/embed.ts <articles.parquet> <out.parquet> [cache]");
const budgetMs = Number(process.env.EMBED_BUDGET_SECONDS ?? "Infinity") * 1000;
const sql = (s: string) => `'${s.replace(/'/g, "''")}'`;

const db = await DuckDBInstance.create(":memory:");
const con = await db.connect();
const rows = async <T>(q: string) => (await con.runAndReadAll(q)).getRowObjectsJS() as T[];

await con.run(`create table vectors (chunk_id varchar, sha256 varchar, chunk integer, "start" integer, "end" integer, vector float[${DIM}])`);
let cached = 0;
if (cache) {
  try {
    await con.run(`insert into vectors select chunk_id, sha256, chunk, "start", "end", vector::float[${DIM}] from read_parquet(${sql(cache)})`);
    cached = (await rows<{ n: number }>("select count(distinct sha256)::int as n from vectors"))[0]!.n;
  } catch (e) {
    // The first run has no dataset yet; anything else is a real failure.
    if (!/404|not found|No files found|does not exist/i.test(String(e))) throw e;
    console.log(`no cache at ${cache}, embedding everything`);
  }
}

const todo = await rows<{ sha256: string; text: string }>(`
  select sha256, any_value(text) as text from read_parquet(${sql(articles)})
  where sha256 not in (select sha256 from vectors) group by sha256 order by sha256`);
const chunks: Chunk[] = todo.flatMap((t) => chunk(t.text));
console.log(`${cached} texts cached, ${todo.length} to embed in ${chunks.length} chunks`);

if (chunks.length > 0) {
  const app = await con.createAppender("vectors");
  const started = Date.now();
  // A text cut short by the budget loses its chunks below, so a text is either fully embedded or
  // left whole for the next run.
  let embedded = 0;
  let reported = 0;
  await embedAll(
    chunks.map((c) => c.input),
    (from, vectors) => {
      vectors.forEach((v, j) => {
        const c = chunks[from + j]!;
        app.appendVarchar(`${c.sha256}:${c.index}`);
        app.appendVarchar(c.sha256);
        app.appendInteger(c.index);
        app.appendInteger(c.start);
        app.appendInteger(c.end);
        app.appendArray(arrayValue(Array.from(v)), ARRAY(FLOAT, DIM));
        app.endRow();
      });
      embedded += vectors.length;
      if (embedded - reported >= 1000 || embedded === chunks.length) {
        reported = embedded;
        console.log(`${embedded}/${chunks.length} chunks, ${Math.round((Date.now() - started) / 1000)} s`);
      }
    },
    () => {
      if (Date.now() - started <= budgetMs) return false;
      console.log(`budget reached after ${embedded} chunks; the rest waits for the next run`);
      return true;
    },
  );
  app.closeSync();
  const expected = new Map<string, number>();
  for (const c of chunks) expected.set(c.sha256, (expected.get(c.sha256) ?? 0) + 1);
  await con.run(`create temp table expected (sha256 varchar, n integer)`);
  const ex = await con.createAppender("expected");
  for (const [sha, n] of expected) { ex.appendVarchar(sha); ex.appendInteger(n); ex.endRow(); }
  ex.closeSync();
  await con.run(`delete from vectors where sha256 in (
    select e.sha256 from expected e join (select sha256, count(*) as n from vectors group by sha256) v using (sha256) where v.n < e.n)`);
}

// Keep only vectors of texts the articles still hold, in a stable order.
await con.run(`copy (
    select chunk_id, sha256, chunk, "start", "end", vector from vectors
    where sha256 in (select sha256 from read_parquet(${sql(articles)}))
    order by sha256, chunk)
  to ${sql(out)} (format parquet, compression zstd, row_group_size 10000)`);
const [s] = await rows<{ n: number; texts: number; missing: number }>(`
  select (select count(*)::int from read_parquet(${sql(out)})) as n,
         (select count(distinct sha256)::int from read_parquet(${sql(out)})) as texts,
         (select count(distinct sha256)::int from read_parquet(${sql(articles)})
            where sha256 not in (select sha256 from read_parquet(${sql(out)}))) as missing`);
console.log(`wrote ${out}: ${s!.n} chunks for ${s!.texts} texts, ${s!.missing} texts not embedded yet`);
