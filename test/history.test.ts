import { describe, expect, it } from "vitest";
import { parseRawLog, versions } from "../src/history.ts";

const b = (n: number) => String(n).padStart(40, "b");
const z = "0".repeat(40);
const log = [
  "\x01c1\t2016-01-01",
  "",
  `:000000 100644 ${z} ${b(1)} A\tcodes/cf/art-1.md`,
  `:000000 100644 ${z} ${b(2)} A\tcodes/cf/art-2.md`,
  `:000000 100644 ${z} ${b(9)} A\tcodes/cf/index.md`,
  "\x01c2\t2017-02-01",
  "",
  `:100644 100644 ${b(1)} ${b(3)} M\tcodes/cf/art-1.md`,
  `:100644 100644 ${b(9)} ${b(8)} M\tcodes/cf/index.md`,
  "\x01c3\t2018-03-01",
  "",
  `:100644 000000 ${b(2)} ${z} D\tcodes/cf/art-2.md`,
  `:000000 100644 ${z} ${b(4)} A\tREADME.md`,
].join("\n");

describe("history", () => {
  it("reads article changes and skips everything else", () => {
    const commits = parseRawLog(log);
    expect(commits.map((c) => [c.sha, c.date, c.changes.length])).toEqual([["c1", "2016-01-01", 2], ["c2", "2017-02-01", 1], ["c3", "2018-03-01", 1]]);
    expect(commits[2]!.changes[0]).toEqual({ status: "D", path: "codes/cf/art-2.md", blob: b(2) });
  });

  it("folds changes into versions with their validity", () => {
    const v = versions(parseRawLog(log)).sort((x, y) => (x.path + x.validFrom).localeCompare(y.path + y.validFrom));
    expect(v).toEqual([
      { path: "codes/cf/art-1.md", blob: b(1), validFrom: "2016-01-01", validTo: "2017-02-01", commit: "c1" },
      { path: "codes/cf/art-1.md", blob: b(3), validFrom: "2017-02-01", validTo: null, commit: "c2" },
      { path: "codes/cf/art-2.md", blob: b(2), validFrom: "2016-01-01", validTo: "2018-03-01", commit: "c1" },
    ]);
  });
});
