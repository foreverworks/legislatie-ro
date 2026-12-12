---
license: cc-by-4.0
language:
  - ro
pretty_name: Romanian codes, consolidated, article by article
tags:
  - legal
  - romania
  - legislation
task_categories:
  - text-retrieval
size_categories:
  - 10K<n<100K
configs:
  - config_name: articles
    data_files: articles.parquet
    default: true
  - config_name: embeddings-bge-m3
    data_files: embeddings-bge-m3.parquet
---

# Romanian codes, consolidated, article by article

The Romanian codes (fiscal, fiscal procedure, civil, civil procedure, penal, penal procedure,
labour and others) in their consolidated form, one row per version of each article, with the
dates each version was in force, and a dense embedding of every text with BGE-M3.

It is built every night from the Git repository
[foreverworks/legislatie-ro](https://github.com/foreverworks/legislatie-ro), which keeps one
Markdown file per article and one commit per consolidation, dated with the day that consolidation
came into force. That repository is the source; this dataset is derived from it and can be rebuilt
from it at any time. This revision was built from commit `{{GIT_SHA}}`, and every revision carries
a tag named after the commit it was built from.

## Source and its limits

The texts come from the Ministry of Justice's Portal Legislativ,
[legislatie.just.ro](https://legislatie.just.ro). A consolidated text is a working document: only
the publication in the Monitorul Oficial al României is authentic. Check anything that matters
against the official publication.

## License

The dataset (its structure, metadata, history and embeddings) is published under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The legal texts themselves are not
protected by copyright: Law 8/1996 on copyright, art. 9 letter b, excludes official texts of a
legislative nature and their official translations.

## Files

### `articles.parquet`

| Column | Type | Meaning |
|---|---|---|
| `code` | string | The code's key, e.g. `cod-fiscal` |
| `kind` | string | `article`, `point` (a numbered point of a set of norms) or `annex` |
| `article` | string | The unit's reference: an article's number (`291`, `6^1`), a point's (`37`), an annex's label |
| `path` | list of string | The unit's place in the act, outermost first (title, chapter, section) |
| `valid_from` | date | The day this version came into force |
| `valid_to` | date, null | The day the next version (or the repeal) came into force; null while in force |
| `title` | string | The title line, e.g. `Articolul 291 - Cotele` |
| `text` | string | The title line, a blank line, then the text as the portal gives it |
| `notes` | list of string | The portal's notes on the unit: amendments, reproduced texts |
| `sha256` | string | SHA-256 of `text` (UTF-8), the key into the embeddings |
| `source_url` | string | The portal page of the consolidation that gave the article this text |
| `git_commit` | string | The commit of the source repository that wrote this version |
| `file` | string | The unit's file in the source repository, e.g. `codes/cod-fiscal/art-291.md`: a stable id for the unit across its versions |

### `embeddings-bge-m3.parquet`

| Column | Type | Meaning |
|---|---|---|
| `chunk_id` | string | `<sha256>:<chunk>` |
| `sha256` | string | The text the chunk belongs to (`articles.sha256`) |
| `chunk` | int | The chunk's position in the text, from 0 |
| `start`, `end` | int | Character offsets of the chunk in the text |
| `vector` | float[1024] | The chunk's dense embedding |

Texts up to 2,000 characters are embedded whole. Longer ones are cut at paragraph breaks into
pieces of at most 2,000 characters, and each piece after the first is embedded with the article's
title line in front of it. The model is [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (its
ONNX export [Xenova/bge-m3](https://huggingface.co/Xenova/bge-m3), fp32), dense output, CLS
pooling, L2-normalised. Embed a question the same way and compare with a dot product.

## Querying

The articles in force today, with DuckDB:

```sql
SELECT code, article, text
FROM 'hf://datasets/foreverworks/legislatie-ro/articles.parquet'
WHERE code = 'cod-fiscal' AND article = '291' AND valid_to IS NULL;
```

An article as it read on a given day:

```sql
SELECT text FROM 'hf://datasets/foreverworks/legislatie-ro/articles.parquet'
WHERE code = 'cod-fiscal' AND article = '291'
  AND valid_from <= DATE '2024-06-01' AND (valid_to IS NULL OR valid_to > DATE '2024-06-01');
```

Semantic search: embed the question with BGE-M3, then rank the chunks of the texts in force.

```python
from sentence_transformers import SentenceTransformer
import duckdb

q = SentenceTransformer("BAAI/bge-m3").encode("Care este cota standard de TVA?", normalize_embeddings=True).tolist()
duckdb.sql(f"""
  SELECT a.code, a.article, array_cosine_similarity(e.vector::FLOAT[1024], {q}::FLOAT[1024]) AS score
  FROM 'hf://datasets/foreverworks/legislatie-ro/embeddings-bge-m3.parquet' e
  JOIN 'hf://datasets/foreverworks/legislatie-ro/articles.parquet' a USING (sha256)
  WHERE a.valid_to IS NULL
  ORDER BY score DESC LIMIT 5
""").show()
```
