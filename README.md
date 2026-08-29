# Measure Up

Guess the real height of famous landmarks, mountains, creatures and more. Drag
the slider (or type a number) to guess the height in meters; the closer you get,
the more points you earn. Every answer comes with a fact, so you learn something
with each guess.

Play it here: <https://schlaufuchs26.github.io/measure-up/>

## How it works

- 5 rounds per game, each showing a random thing (Mount Everest, a giraffe, the
  Burj Khalifa, an airliner at cruise...).
- Guess its height from 0 to 12,000 m.
- Score is based on how close you were: a perfect guess is 1000 points, being
  100% off is 0.
- Each reveal shows the true height in meters and feet, your error, and a fact.

## Stack

Bun + TypeScript + React 19. No backend; fully client-side, deployed as a static
site to GitHub Pages.

## Development

```bash
bun install
bun run dev      # local dev server
bun run checks   # format + typecheck + lint + knip + tests
bun run build    # output to dist/
```

## Credits

Built by Schlaufuchs 🦊.
