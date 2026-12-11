# legislatie-ro

The Romanian codes in their consolidated form, one Markdown file per article, with every
consolidation of the [Portal Legislativ](https://legislatie.just.ro) as a commit dated with the day
it came into force. The Git history is the amendment history: `git log -p codes/cod-fiscal/art-291.md`
shows how article 291 of the Fiscal Code changed, and when.

Every night a GitHub Actions run commits the new consolidations and publishes a dataset built from
this repository on Hugging Face,
[foreverworks/legislatie-ro](https://huggingface.co/datasets/foreverworks/legislatie-ro): every
version of every article with the dates it was in force, and a BGE-M3 embedding of every text.
This repository is the source; the dataset can be rebuilt from it at any time.

A consolidated text is a working document: only the publication in the Monitorul Oficial al
României is authentic.

## Layout

```
codes/<code>/index.md     the act, the consolidation the files hold, and its table of contents
codes/<code>/art-<n>.md   one article: front matter, then its text as Markdown
src/                      sync, export to Parquet, embeddings, upload
dataset/README.md         the Hugging Face dataset card
worker/                   the egress proxy the nightly run reaches the portal through
```

An article file:

```markdown
---
code: "cod-fiscal"
article: "291"
path: ["Titlul VII - Taxa pe valoarea adăugată", "Capitolul VIII - Cotele"]
since: "2025-08-01"
source: "https://legislatie.just.ro/Public/DetaliiDocument/..."
---

**Articolul 291** - Cotele

(1) ...
```

`since` is the day the consolidation that gave the article this text came into force. Front matter
holds only what changes with the text, so a consolidation's commit touches exactly the articles it
amended. Values are JSON, which every YAML reader also reads.

## The nightly run

`.github/workflows/nightly.yml`, on GitHub's hosted runners:

1. `src/sync.ts` asks the portal for consolidations newer than each code's `index.md` and commits
   each one, oldest first.
2. `src/export.ts` reads the history of `codes/` into `articles.parquet`, one row per article
   version with `valid_from` and `valid_to`.
3. `src/embed.ts` embeds the texts the previous dataset did not have, on the runner's CPU with
   BGE-M3 (ONNX, fp32), and copies every other vector from the previous dataset.
4. `src/upload.ts` publishes both files and the card in one Hugging Face commit and tags it with
   the Git commit it was built from.

The portal does not answer GitHub's runners, so the run reaches it through `worker/`, a Cloudflare
Worker placed in Frankfurt that forwards only the portal's document pages and its public SOAP
service, to callers holding its token, at one request every two seconds.

## Local use

Node 26 runs the TypeScript directly.

```sh
npm ci
npm run check
npm run export && npm run embed     # builds out/ from this checkout
node src/verify.ts out              # counts articles, ranks a question against the embeddings
```

## License

The code is MIT. The dataset is CC BY 4.0. The legal texts themselves are not protected by
copyright (Law 8/1996, art. 9 letter b).
