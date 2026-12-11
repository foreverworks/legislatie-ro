import { describe, expect, it } from "vitest";
import { articleFile, normaliseText, readArticle, readIndex, writeArticle, writeIndex, type Article } from "../src/format.ts";

const article: Article = {
  code: "cod-fiscal",
  article: "6^1",
  path: ["Titlul I - Dispoziții generale", "Capitolul II - \"Interpretarea\" codului"],
  since: "2024-01-01",
  source: "https://legislatie.just.ro/Public/DetaliiDocument/277778",
  text: "**Articolul 6^1** - Regula\r\n\r\n\r\n(1) Text cu diacritice: ș, ț, ă.  \n(2) Alt alineat.",
};

describe("article files", () => {
  it("round-trips an article, text normalised", () => {
    const back = readArticle(writeArticle(article));
    expect(back).toEqual({ ...article, text: normaliseText(article.text) });
    expect(back.text).toBe("**Articolul 6^1** - Regula\n\n(1) Text cu diacritice: ș, ț, ă.\n(2) Alt alineat.");
  });

  it("writes the same bytes for the same article, so an unchanged article never shows in a diff", () => {
    expect(writeArticle(article)).toBe(writeArticle({ ...article, text: article.text.replace(/\r\n/g, "\n") }));
  });

  it("writes front matter any YAML reader takes", () => {
    const head = writeArticle(article).split("\n").slice(0, 7);
    expect(head[0]).toBe("---");
    expect(head[2]).toBe('article: "6^1"');
    expect(head[6]).toBe("---");
  });

  it("refuses a since that is not a date", () => {
    expect(() => writeArticle({ ...article, since: "1 ian. 2024" })).toThrow(/not a date/);
  });

  it("names files safely", () => {
    expect(articleFile("291")).toBe("art-291.md");
    expect(articleFile("6^1")).toBe("art-6_1.md");
    expect(() => articleFile("../x")).toThrow();
    expect(() => articleFile("  ")).toThrow();
  });
});

describe("index", () => {
  it("round-trips the act's metadata and lists the articles", () => {
    const ix = {
      code: "cod-fiscal",
      title: "Codul fiscal",
      act: "Legea nr. 227/2015",
      consolidation: "2026-08-01",
      documentId: 171282,
      source: "https://legislatie.just.ro/Public/DetaliiDocument/171282",
      articles: [{ article: "1", path: [], heading: "Obiectul" }, { article: "6^1", path: [], heading: "" }],
    };
    const file = writeIndex(ix);
    const { articles: _, ...meta } = ix;
    expect(readIndex(file)).toEqual(meta);
    expect(file).toContain("- [Art. 1](art-1.md) Obiectul\n- [Art. 6^1](art-6_1.md)\n");
  });
});
