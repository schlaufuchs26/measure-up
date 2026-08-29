import { describe, expect, test } from "bun:test";
import { ENTRIES } from "../data";
import {
  errorPercent,
  MAX_METERS,
  MIN_METERS,
  metersToFeet,
  ROUNDS,
  rating,
  sampleEntries,
  scoreGuess,
} from "../game";

describe("metersToFeet", () => {
  test("converts and rounds to whole feet", () => {
    expect(metersToFeet(1)).toBe(3);
    expect(metersToFeet(330)).toBe(1083);
    expect(metersToFeet(0)).toBe(0);
  });
});

describe("sampleEntries", () => {
  test("returns the requested number of entries", () => {
    expect(sampleEntries(ROUNDS)).toHaveLength(ROUNDS);
  });

  test("returns no duplicates", () => {
    const picked = sampleEntries(10);
    const names = picked.map((e) => e.name);
    expect(new Set(names).size).toBe(names.length);
  });

  test("only returns entries from the dataset", () => {
    const picked = sampleEntries(5);
    const known = new Set(ENTRIES.map((e) => e.name));
    for (const entry of picked) {
      expect(known.has(entry.name)).toBe(true);
    }
  });

  test("does not mutate the source list", () => {
    const before = ENTRIES.map((e) => e.name).join("|");
    sampleEntries(5);
    expect(ENTRIES.map((e) => e.name).join("|")).toBe(before);
  });
});

describe("scoreGuess", () => {
  test("scores a perfect guess as 1000", () => {
    expect(scoreGuess(828, 828)).toBe(1000);
  });

  test("scores an exactly-double guess as 0", () => {
    expect(scoreGuess(100, 50)).toBe(0);
  });

  test("clamps negative scores to 0", () => {
    expect(scoreGuess(200, 50)).toBe(0);
  });

  test("rewards a close guess", () => {
    const score = scoreGuess(810, 828);
    expect(score).toBeGreaterThan(900);
    expect(score).toBeLessThan(1000);
  });
});

describe("errorPercent", () => {
  test("returns 0 for an exact guess", () => {
    expect(errorPercent(100, 100)).toBe(0);
  });

  test("returns whole percentage error", () => {
    expect(errorPercent(110, 100)).toBe(10);
    expect(errorPercent(50, 100)).toBe(50);
  });
});

describe("rating", () => {
  test("maps score tiers to labels", () => {
    expect(rating(980).label).toBe("Spot on!");
    expect(rating(850).label).toBe("Great!");
    expect(rating(700).label).toBe("Not bad!");
    expect(rating(400).label).toBe("Close-ish");
    expect(rating(100).label).toBe("Way off");
  });
});

describe("constants", () => {
  test("slider bounds and round count are sane", () => {
    expect(MIN_METERS).toBe(0);
    expect(MAX_METERS).toBeGreaterThan(8000);
    expect(ROUNDS).toBeGreaterThan(0);
  });
});
