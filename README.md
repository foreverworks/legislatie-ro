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
codes/<code>/index.md       the act, the consolidation the files hold, and its table of contents
codes/<code>/art-<n>.md     an article
codes/<code>/pct-<..>-<n>.md  a numbered point of a set of norms, named by its title, chapter and section
codes/<code>/anexa-<n>.md   an annex
src/                        sync, export to Parquet, embeddings, upload
dataset/README.md           the Hugging Face dataset card
worker/                     the egress proxy the nightly run reaches the portal through
.mcps-ref                   the foreverworks/mcps commit whose legislatie parser the sync uses
```

A unit file:

```markdown
---
code: "cod-muncii"
kind: "article"
article: "37"
path: ["Titlul II","Capitolul II"]
since: "2017-08-07"
source: "https://legislatie.just.ro/Public/DetaliiDocument/191867"
---

# Articolul 37

Drepturile și obligațiile privind relațiile de muncă dintre angajator și salariat se stabilesc ...

## Note

> (la 07-08-2017, Articolul 37 ... a fost modificat de ...)
```

`since` is the day the consolidation that gave the unit this text came into force, and `source`
is that consolidation's page. Front matter holds only what changes with the unit, so a
consolidation's commit touches exactly the units it amended. Values are JSON, which every YAML
reader also reads. The text is the portal's, one line per paragraph, nested items indented; the
portal's notes on the unit (amendments, reproduced texts) follow under "Note".

The Constitution has no consolidations on the portal, only its republished form; it is one commit
dated with the act's own date.

## The nightly run

`.github/workflows/nightly.yml`, on GitHub's hosted runners:

1. `src/sync.ts` reads each code's list of consolidations and commits those newer than its
   `index.md`, oldest first across all codes, with the legislatie server's own portal client and
   parser (foreverworks/mcps, `servers/legislatie`, built at `.mcps-ref`).
2. `src/export.ts` reads the history of `codes/` into `articles.parquet`, one row per unit
   version with `valid_from` and `valid_to`.
3. `src/embed.ts` embeds the texts the previous dataset did not have with BGE-M3 on Cloudflare
   Workers AI (`@cf/baai/bge-m3`, `src/workers-ai.ts`), and copies every other vector from the
   previous dataset.
4. `src/upload.ts` publishes both files and the card in one Hugging Face commit and tags it with
   the Git commit it was built from.
5. `src/verify.ts` reads the published dataset as a reader would and asks it the golden questions
   (below).

## The golden questions

`golden/questions.jsonl` holds about 50 questions in Romanian, each with the article that answers
it (and any other article that answers it just as well): direct ones that use the article's own
words, paraphrases that avoid them, and everyday situations. The run measures where that article
ranks, in two stages:

- **vector**: each question's BGE-M3 vector against every chunk in force, articles ranked by their
  best chunk. The questions' vectors are cached between runs, so an unchanged set embeds nothing.
- **rerank**: the first 20 articles reordered by Workers AI's relevance model
  (`@cf/cloudflare/clef-flash`), which reads the question with each article's best chunk. It runs
  only when the dataset on the Hub changed or a push changed the questions or the measuring code,
  because the model reads every candidate's text on every call (about 11,000 tokens a question).

Each stage gives hit@1, hit@3 and MRR@10. `golden/baseline.json` holds the measures and every
question's rank from a good build; a measure that falls by more than one question's worth fails the
run, and every question that moved is printed. After a change to the questions, measure again with
`node src/verify.ts --rerank --write-baseline` and commit the new baseline. Retrieval here uses the
vectors alone; a search engine that also matches full text ranks somewhat differently.

The portal does not answer GitHub's runners, so the run reaches it through `worker/`, a Cloudflare
Worker placed in Frankfurt that forwards only the portal's document pages and its public SOAP
service, to callers holding its token, at one request every two seconds.

## Local use

Node 26 runs the TypeScript directly.

```sh
npm ci
npm run check
npm run export && npm run embed     # builds out/ from this checkout
node src/verify.ts out --rerank     # counts articles, asks the golden questions (Workers AI credentials)
```

## License

The code is MIT. The dataset is CC BY 4.0. The legal texts themselves are not protected by
copyright (Law 8/1996, art. 9 letter b).
