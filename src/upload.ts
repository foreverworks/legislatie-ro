// Publishes the dataset: the two Parquet files and the card, in one Hugging Face commit, then
// tags that revision with the GitHub commit it was built from.
//
//   HF_TOKEN=... GIT_SHA=... node src/upload.ts <dir with articles.parquet and embeddings-bge-m3.parquet>

import { createHash } from "node:crypto";
import { appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { createRepo, repoExists, uploadFiles } from "@huggingface/hub";

export const DATASET = "foreverworks/legislatie-ro";
const HUB = "https://huggingface.co";

const dir = process.argv[2] ?? "out";
const accessToken = process.env.HF_TOKEN;
const gitSha = process.env.GIT_SHA;
if (!accessToken) throw new Error("HF_TOKEN is not set");
if (!gitSha || !/^[0-9a-f]{40}$/.test(gitSha)) throw new Error("GIT_SHA must be the 40-hex commit the files were built from");

const repo = { type: "dataset" as const, name: DATASET };
if (!(await repoExists({ repo, accessToken }))) {
  await createRepo({ repo, accessToken, visibility: "public", license: "cc-by-4.0" });
  console.log(`created ${DATASET}`);
}

const card = readFileSync(new URL("../dataset/README.md", import.meta.url), "utf8").replaceAll("{{GIT_SHA}}", gitSha);
const sha256 = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");

/**
 * Whether the Hub's main already holds these exact files. The Hub makes a new, empty revision for an
 * upload of identical files, and every new revision wakes the dataset's readers, so an unchanged
 * build is not uploaded.
 */
async function unchanged(): Promise<boolean> {
  const tree = await fetch(`${HUB}/api/datasets/${DATASET}/tree/main`, { headers: { authorization: `Bearer ${accessToken}` } });
  if (!tree.ok) return false;
  const onHub = new Map(((await tree.json()) as Array<{ path: string; lfs?: { oid: string } }>).map((f) => [f.path, f.lfs?.oid]));
  for (const name of ["articles.parquet", "embeddings-bge-m3.parquet"]) {
    if (onHub.get(name) !== sha256(join(dir, name))) return false;
  }
  const hubCard = await fetch(`${HUB}/datasets/${DATASET}/raw/main/README.md`, { headers: { authorization: `Bearer ${accessToken}` } });
  return hubCard.ok && (await hubCard.text()) === card;
}

const result = (await unchanged()) ? undefined : await uploadFiles({
  repo,
  accessToken,
  commitTitle: `Build from foreverworks/legislatie-ro@${gitSha.slice(0, 12)}`,
  commitDescription: `https://github.com/foreverworks/legislatie-ro/commit/${gitSha}`,
  files: [
    { path: "README.md", content: new Blob([card]) },
    { path: "articles.parquet", content: pathToFileURL(join(dir, "articles.parquet")) },
    { path: "embeddings-bge-m3.parquet", content: pathToFileURL(join(dir, "embeddings-bge-m3.parquet")) },
  ],
});
// No commit means nothing changed since the last upload; the tag below still names this build.
const revision = result?.commit.oid ?? "main";
console.log(result ? `uploaded ${result.commit.url}` : "no change on the Hub");
// The nightly run reranks the golden questions only when the published dataset changed.
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${result ? "true" : "false"}\n`);

const tag = await fetch(`${HUB}/api/datasets/${DATASET}/tag/${revision}`, {
  method: "POST",
  headers: { authorization: `Bearer ${accessToken}`, "content-type": "application/json" },
  body: JSON.stringify({ tag: gitSha, message: `foreverworks/legislatie-ro@${gitSha}` }),
});
if (tag.ok) console.log(`tagged ${revision} as ${gitSha}`);
else if (tag.status === 409) console.log(`tag ${gitSha} already exists`);
else throw new Error(`tagging failed: HTTP ${tag.status} ${await tag.text()}`);
