# Lattice

A small grid puzzle game. The player starts at `S` and must reach the exit `E`,
moving up, down, left, or right. `#` is a wall.

Levels live in `levels/` as JSON. Each one must be **solvable** and must land
inside the **difficulty band**: the shortest route is between 8 and 40 moves.
A level below the band is a walkover. A level above it is a slog.

## Check the levels

```bash
npm run check
```

The script prints one line per level and exits non-zero if any level fails.

```
PASS   20  level-01-atrium        ok
FAIL    -  level-03-vault         no route from S to E
```

Check a single level:

```bash
node src/check.js levels/level-03-vault.json
```

## Layout

| Path | Purpose |
| --- | --- |
| `levels/` | one JSON file per level |
| `src/solver.js` | shortest-route solver |
| `src/check.js` | runs the solver over every level and reports |
