import { useState } from "react";
import { createRoot } from "react-dom/client";
import type { HeightEntry } from "./data";
import {
  errorPercent,
  MAX_METERS,
  MIN_METERS,
  metersToFeet,
  ROUNDS,
  rating,
  sampleEntries,
  scoreGuess,
} from "./game";

type Phase = "intro" | "playing" | "reveal" | "summary";

interface Result {
  entry: HeightEntry;
  guess: number;
  score: number;
}

const DEFAULT_GUESS = Math.round(MAX_METERS / 2);

function formatMeters(meters: number): string {
  return `${Math.round(meters).toLocaleString("en-US")} m`;
}

export function App() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [entries, setEntries] = useState<HeightEntry[]>([]);
  const [round, setRound] = useState(0);
  const [guess, setGuess] = useState(DEFAULT_GUESS);
  const [results, setResults] = useState<Result[]>([]);

  function startGame() {
    setEntries(sampleEntries(ROUNDS));
    setRound(0);
    setGuess(DEFAULT_GUESS);
    setResults([]);
    setPhase("playing");
  }

  function lockIn() {
    const entry = entries[round];
    if (!entry) return;
    const score = scoreGuess(guess, entry.meters);
    setResults((prev) => [...prev, { entry, guess, score }]);
    setPhase("reveal");
  }

  function next() {
    if (round + 1 >= entries.length) {
      setPhase("summary");
      return;
    }
    setRound((r) => r + 1);
    setGuess(DEFAULT_GUESS);
    setPhase("playing");
  }

  const total = results.reduce((sum, r) => sum + r.score, 0);
  const currentEntry = entries[round];
  const lastResult = results[results.length - 1];

  if (phase === "intro") {
    return (
      <div style={styles.page}>
        <h1 style={styles.emoji}>🦊📏</h1>
        <h1 style={styles.title}>Measure Up</h1>
        <p style={styles.subtitle}>
          Guess the real height of famous landmarks, mountains, creatures and
          more. Get as close as you can; learn a fact with every guess.
        </p>
        <p style={styles.muted}>
          How it works: drag the slider (0 to 12,000 m), or type an exact
          number.
        </p>
        <button type="button" style={styles.primary} onClick={startGame}>
          Start guessing
        </button>
      </div>
    );
  }

  if (phase === "summary") {
    return (
      <div style={styles.page}>
        <h1 style={styles.emoji}>🏆</h1>
        <h1 style={styles.title}>Game over!</h1>
        <p style={styles.subtitle}>
          You scored{" "}
          <strong>
            {total.toLocaleString("en-US")} /{" "}
            {(ROUNDS * 1000).toLocaleString("en-US")}
          </strong>{" "}
          points.
        </p>
        <ul style={styles.list}>
          {results.map((r) => (
            <li key={r.entry.name} style={styles.resultRow}>
              <span>
                {r.entry.emoji} {r.entry.name}
              </span>
              <span style={styles.muted}>
                {formatMeters(r.guess)} → {formatMeters(r.entry.meters)} ·{" "}
                <strong>{r.score}</strong> pts
              </span>
            </li>
          ))}
        </ul>
        <button type="button" style={styles.primary} onClick={startGame}>
          Play again
        </button>
      </div>
    );
  }

  if (phase === "reveal" && lastResult) {
    const offBy = errorPercent(lastResult.guess, lastResult.entry.meters);
    const r = rating(lastResult.score);
    return (
      <div style={styles.page}>
        <p style={styles.category}>{lastResult.entry.category}</p>
        <p style={styles.rating}>
          {r.emoji} {r.label}
        </p>
        <p style={styles.answer}>
          {lastResult.entry.emoji} {lastResult.entry.name}
        </p>
        <p style={styles.subtitle}>
          The answer: <strong>{formatMeters(lastResult.entry.meters)}</strong> (
          {metersToFeet(lastResult.entry.meters).toLocaleString("en-US")} ft)
        </p>
        <p style={styles.muted}>
          Your guess: {formatMeters(lastResult.guess)} · you were{" "}
          <strong>{offBy}%</strong> off · <strong>+{lastResult.score}</strong>{" "}
          pts
        </p>
        <p style={styles.fact}>💡 {lastResult.entry.fact}</p>
        <button type="button" style={styles.primary} onClick={next}>
          {round + 1 >= entries.length ? "See my score" : "Next"}
        </button>
      </div>
    );
  }

  if (!currentEntry) {
    return null;
  }

  return (
    <div style={styles.page}>
      <p style={styles.category}>
        {currentEntry.category} · {round + 1} of {entries.length}
      </p>
      <p style={styles.emoji}>{currentEntry.emoji}</p>
      <h1 style={styles.name}>{currentEntry.name}</h1>
      <p style={styles.muted}>How tall is it, in meters?</p>
      <div style={styles.guessRow}>
        <input
          type="range"
          min={MIN_METERS}
          max={MAX_METERS}
          step={1}
          value={guess}
          onChange={(e) => setGuess(Number(e.target.value))}
          aria-label="Height slider"
          style={styles.slider}
        />
        <input
          type="number"
          min={MIN_METERS}
          max={MAX_METERS}
          step={1}
          value={guess}
          onChange={(e) => setGuess(Number(e.target.value))}
          aria-label="Your guess in meters"
          style={styles.number}
        />
        <span style={styles.meters}>m</span>
      </div>
      <button type="button" style={styles.primary} onClick={lockIn}>
        Lock in my guess
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    textAlign: "center",
    maxWidth: 640,
    padding: "2rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    alignItems: "center",
  },
  emoji: { fontSize: "4rem", margin: 0 },
  title: { fontSize: "2.5rem", margin: 0, fontWeight: 700 },
  name: { fontSize: "1.75rem", margin: 0, fontWeight: 600 },
  subtitle: {
    fontSize: "1.1rem",
    lineHeight: 1.5,
    color: "var(--text)",
    margin: 0,
  },
  muted: { color: "var(--muted)", margin: 0, fontSize: "0.95rem" },
  category: {
    color: "var(--accent)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: "0.8rem",
    fontWeight: 600,
    margin: 0,
  },
  rating: { fontSize: "1.5rem", margin: 0, fontWeight: 600 },
  answer: { fontSize: "1.75rem", margin: 0, fontWeight: 600 },
  fact: {
    fontStyle: "italic",
    color: "var(--text)",
    lineHeight: 1.5,
    maxWidth: 480,
    margin: 0,
  },
  primary: {
    background: "var(--accent)",
    color: "var(--bg)",
    border: "none",
    padding: "12px 32px",
    fontSize: "1rem",
    fontWeight: 600,
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  guessRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    width: "100%",
    justifyContent: "center",
  },
  slider: { flex: 1, minWidth: 200, maxWidth: 400 },
  number: {
    width: 90,
    padding: "8px",
    fontSize: "1rem",
    background: "var(--surface)",
    color: "var(--text)",
    border: "1px solid var(--muted)",
    borderRadius: "6px",
  },
  meters: { color: "var(--muted)", fontSize: "1rem" },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    width: "100%",
    maxWidth: 480,
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  resultRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "1rem",
    padding: "0.5rem 0.75rem",
    background: "var(--surface)",
    borderRadius: "8px",
    fontSize: "0.95rem",
  },
};

const el = document.getElementById("root");
if (el) {
  const root = createRoot(el);
  root.render(<App />);
}
