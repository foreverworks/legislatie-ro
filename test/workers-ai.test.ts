import { describe, expect, it } from "vitest";
import { DIM, normalised, vectorsOf } from "../src/workers-ai.ts";

describe("normalised", () => {
  it("scales a vector to length 1 and keeps its direction", () => {
    const v = normalised([3, 4]);
    expect(Array.from(v)).toEqual([expect.closeTo(0.6, 6), expect.closeTo(0.8, 6)]);
  });

  it("refuses a zero vector", () => {
    expect(() => normalised([0, 0])).toThrow(/zero vector/);
  });
});

describe("vectorsOf", () => {
  const vector = (x: number) => Array.from({ length: DIM }, (_, i) => (i === 0 ? x : 0));

  it("returns one normalised vector per text asked", () => {
    const out = vectorsOf({ success: true, result: { shape: [2, DIM], data: [vector(2), vector(5)] } }, 2);
    expect(out).toHaveLength(2);
    expect(out[0]![0]).toBeCloseTo(1, 6);
    expect(out[1]![0]).toBeCloseTo(1, 6);
  });

  it("refuses a failed answer, a wrong count and a wrong size", () => {
    expect(() => vectorsOf({ success: false, errors: [{ message: "quota" }] }, 1)).toThrow(/quota/);
    expect(() => vectorsOf({ success: true, result: { data: [vector(1)] } }, 2)).toThrow(/1 vectors for 2 texts/);
    expect(() => vectorsOf({ success: true, result: { data: [[1, 2]] } }, 1)).toThrow(/vector of 2/);
  });
});
