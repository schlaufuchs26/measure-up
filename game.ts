import { ENTRIES, type HeightEntry } from "./data";

export const MIN_METERS = 0;
export const MAX_METERS = 12000;
export const ROUNDS = 5;

const FEET_PER_METER = 3.28084;

/** Convert meters to whole feet (rounded) for the imperial readout. */
export function metersToFeet(meters: number): number {
  return Math.round(meters * FEET_PER_METER);
}

/** Fisher–Yates shuffle over a copy, so the source array is never mutated. */
function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = result[i];
    const b = result[j];
    if (a === undefined || b === undefined) continue;
    result[i] = b;
    result[j] = a;
  }
  return result;
}

/** Pick a random, duplicate-free set of entries for one game. */
export function sampleEntries(count: number): HeightEntry[] {
  return shuffled(ENTRIES).slice(0, count);
}

/**
 * Score a guess from 0 to 1000 based on relative error.
 * A perfect guess scores 1000; being 100% off (error == actual) scores 0.
 */
export function scoreGuess(guessMeters: number, actualMeters: number): number {
  const error = Math.abs(guessMeters - actualMeters);
  const relativeError = error / actualMeters;
  return Math.max(0, Math.round(1000 * (1 - relativeError)));
}

/** How far off the guess was, as a whole percentage of the true value. */
export function errorPercent(
  guessMeters: number,
  actualMeters: number,
): number {
  return Math.round(
    (Math.abs(guessMeters - actualMeters) / actualMeters) * 100,
  );
}

export interface Rating {
  label: string;
  emoji: string;
}

/** Map a 0–1000 score to a friendly rating. */
export function rating(score: number): Rating {
  if (score >= 950) return { label: "Spot on!", emoji: "🎯" };
  if (score >= 800) return { label: "Great!", emoji: "🌟" };
  if (score >= 600) return { label: "Not bad!", emoji: "👍" };
  if (score >= 300) return { label: "Close-ish", emoji: "🤏" };
  return { label: "Way off", emoji: "🙈" };
}
