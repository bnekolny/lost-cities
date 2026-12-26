# Lost Cities Scorer

A mobile-friendly, unofficial score keeper for the two-player card game Lost Cities. Tap
the cards each player laid down and it adds up all three rounds.

It runs entirely in the browser. The game in progress is saved on the device, so a
refresh or a locked phone won't lose it.

## Scoring

Each color a player starts is scored on its own:

1. Add up the numbered cards and subtract 20.
2. Multiply by 2, 3 or 4 for one, two or three wager cards.
3. Add 20 if the color has eight or more cards, wagers included. This is not multiplied.

Colors with no cards score 0. The highest total after three rounds wins. The ×2, ×3 and ×4
buttons stand for a color's first, second and third wager card. A sixth color can
be switched on below the score sheet.

## Development

Requires the Node version in `.nvmrc`.

```sh
npm install
npm run dev
```

| Command          | Purpose                         |
| ---------------- | ------------------------------- |
| `npm test`       | Run the tests                   |
| `npm run lint`   | Lint                            |
| `npm run format` | Format with Prettier            |
| `npm run build`  | Type-check and build to `dist/` |

Code layout:

- `src/game` – rules and scoring as pure functions
- `src/state` – reducer and browser storage
- `src/components` – presentational React components

## Deployment

Pushes to `main` are tested, built and published to GitHub Pages by
`.github/workflows/ci.yml`. To enable this once per repository, go to
**Settings → Pages** and set **Source** to **GitHub Actions**.

## Disclaimer

This is a fan-made tool, not affiliated with or endorsed by the game's designer or
publishers. Lost Cities is a trademark of its respective owner and is used here only to
identify the game. No artwork or rulebook text from the game is included; the landscapes
are original drawings. The Cinzel typeface is used under the SIL Open Font License.
