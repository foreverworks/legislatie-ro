// Checks a published (or local) build the way a reader would use it: counts the articles, then
// embeds a question with BGE-M3 and prints the articles in force whose chunks rank first.
//
//   node src/verify.ts [base] ["question"]
//   base: a folder with the two Parquet files, or hf://datasets/foreverworks/legislatie-ro (default)

import { DuckDBInstance } from "@duckdb/node-api";

const base = process.argv[2] ?? "hf://datasets/foreverworks/legislatie-ro";
const question = process.argv[3] ?? "Care este cota standard de TVA?";
const file = (name: string) => `'${`${base}/${name}`.replace(/'/g, "''")}'`;

const db = await DuckDBInstance.create(":memory:");
const con = await db.connect();
const rows = async (q: string) => (await con.runAndReadAll(q)).getRowObjectsJS();

console.log(await rows(`select count(*)::int as article_versions, count(*) filter (where valid_to is null)::int as in_force from ${file("articles.parquet")}`));

const { pipeline, env } = await import("@huggingface/transformers");
if (process.env.MODEL_CACHE) env.cacheDir = process.env.MODEL_CACHE;
const embed = await pipeline("feature-extraction", "Xenova/bge-m3", { dtype: "fp32" });
const q = Array.from((await embed([question], { pooling: "cls", normalize: true })).data as Float32Array);
console.log(`question: ${question}`);
console.log(await rows(`
  select a.code, a.article, round(max(array_cosine_similarity(e.vector::float[1024], [${q.join(",")}]::float[1024])), 4) as score
  from ${file("embeddings-bge-m3.parquet")} e join ${file("articles.parquet")} a using (sha256)
  where a.valid_to is null
  group by a.code, a.article order by score desc limit 3`));
