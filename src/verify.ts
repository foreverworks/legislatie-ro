// Checks a published (or local) build the way a reader would use it: counts the articles, then
// embeds questions with BGE-M3 on Workers AI (as the texts were) and checks that the unit each
// question is about ranks among the first units in force. Exits 1 when a check fails.
//
//   node src/verify.ts [base]
//   base: a folder with the two Parquet files, or hf://datasets/foreverworks/legislatie-ro (default)

import { DuckDBInstance } from "@duckdb/node-api";
import { embedOne } from "./workers-ai.ts";

const base = process.argv[2] ?? "hf://datasets/foreverworks/legislatie-ro";
const file = (name: string) => `'${`${base}/${name}`.replace(/'/g, "''")}'`;

// Each question, the unit that answers it, and how far down it may rank. The fiscal norms explain
// the VAT rates point by point, so art. 291 shares the top with them.
const CHECKS = [
  { question: "Care este cota standard de TVA?", code: "cod-fiscal", article: "291", within: 5 },
  { question: "Care este durata maximă a perioadei de probă pentru funcțiile de execuție?", code: "cod-muncii", article: "31", within: 3 },
];

const db = await DuckDBInstance.create(":memory:");
const con = await db.connect();
const rows = async (q: string) => (await con.runAndReadAll(q)).getRowObjectsJS();

const [count] = await rows(`select count(*)::int as article_versions, count(*) filter (where valid_to is null)::int as in_force from ${file("articles.parquet")}`);
console.log(count);
let failed = (count as { in_force: number }).in_force > 0 ? 0 : 1;

for (const c of CHECKS) {
  let q: number[];
  try {
    q = Array.from(await embedOne(c.question));
  } catch (e) {
    // The account's daily Workers AI allocation is a billing limit, not a fault of the dataset:
    // say so where the run's summary shows it, and leave the ranking for the next run.
    if (!/daily .*allocation/i.test(String(e))) throw e;
    console.log(`::warning::Workers AI's daily allocation is spent; the ranking checks wait for the next run`);
    break;
  }
  const top = (await rows(`
    select a.code, a.article, round(max(array_cosine_similarity(e.vector::float[1024], [${q.join(",")}]::float[1024])), 4) as score
    from ${file("embeddings-bge-m3.parquet")} e join ${file("articles.parquet")} a using (sha256)
    where a.valid_to is null
    group by a.code, a.article order by score desc limit ${c.within}`)) as Array<{ code: string; article: string; score: number }>;
  const rank = top.findIndex((t) => t.code === c.code && t.article === c.article) + 1;
  const ok = rank > 0;
  if (!ok) failed++;
  console.log(`${ok ? "ok" : "FAILED"}: "${c.question}" ${c.code} art. ${c.article} ${ok ? `ranks ${rank}` : `not in the first ${c.within}`}; first: ${top.map((t) => `${t.code} ${t.article} (${t.score})`).join(", ")}`);
}
process.exitCode = failed > 0 ? 1 : 0;
