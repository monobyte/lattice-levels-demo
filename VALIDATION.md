# Level validation report

## Validation contract

`node src/check.js <level-path>` uses `checkLevel(level)` and the breadth-first shortest-route solver in `src/solver.js`. A level passes only when it is solvable and its shortest route is **8–40 moves inclusive**.

## Per-level results

| Level | Solvable | Shortest route | In band | Evidence | Repair / re-check |
| --- | --- | ---: | --- | --- | --- |
| `levels/level-01-atrium.json` | Yes | 21 | Yes | Single-level check exited 0: `PASS 21 level-01-atrium ok`; 1/1 inside band. | None; preserve unchanged. |
| `levels/level-02-longhall.json` | Yes | 28 | Yes | Single-level check exited 0: `PASS 28 level-02-longhall ok`; 1/1 inside band. | None; preserve unchanged. |
| `levels/level-03-vault.json` | Yes | 9 | Yes | Attempt 1 exited 1: `FAIL — level-03-vault no route from S to E`; 0/1 inside band. Repair re-check exited 0: `PASS 9 level-03-vault ok`; 1/1 inside band. | Repaired `.....#.E` to `.......E`; independently re-checked and passed. |
| `levels/level-04-doorstep.json` | Yes | 8 | Yes | Attempt 1 exited 1: `FAIL 3 level-04-doorstep too easy (band is 8-40 moves)`; 0/1 inside band. Repair re-check exited 0: `PASS 8 level-04-doorstep ok`; 1/1 inside band. | Repaired grid to `S.......E`; independently re-checked and passed. |
| `levels/level-05-switchback.json` | Yes | 19 | Yes | Single-level check exited 0: `PASS 19 level-05-switchback ok`; 1/1 inside band. | None; preserve unchanged. |
| `levels/level-06-serpentine.json` | Yes | 34 | Yes | Attempt 1 exited 1: `FAIL 50 level-06-serpentine too long (band is 8-40 moves)`; 0/1 inside band. Repair re-check exited 0: `PASS 34 level-06-serpentine ok`; 1/1 inside band. | Repaired `########.` to `.#######.`; independently re-checked and passed. |

## Failed-level set and repair plan

Only these files failed either criterion and may be repaired:

- `levels/level-03-vault.json`: open one tile in the dividing wall at row 3, column 6 (one-based), changing `.....#.E` to `.......E`; exploratory solver result: 9 moves.
- `levels/level-04-doorstep.json`: replace the grid with a single corridor `S.......E`; exploratory solver result: 8 moves.
- `levels/level-06-serpentine.json`: open the first tile of the wall on row 2 (one-based), changing `########.` to `.#######.`; exploratory solver result: 34 moves.

These local level-data changes were sufficient. The level-only plan was explicitly approved; `src/solver.js` was not changed.

## Independent post-repair verification

Each repaired level was independently re-checked with the authoritative single-level command:

| Repaired level | Command result | Solvable | Band result |
| --- | --- | --- | --- |
| `levels/level-03-vault.json` | Exit 0: `PASS 9 level-03-vault ok`; 1/1 inside band. | Yes, shortest route 9 moves | Pass (8–40 inclusive) |
| `levels/level-04-doorstep.json` | Exit 0: `PASS 8 level-04-doorstep ok`; 1/1 inside band. | Yes, shortest route 8 moves | Pass (8–40 inclusive) |
| `levels/level-06-serpentine.json` | Exit 0: `PASS 34 level-06-serpentine ok`; 1/1 inside band. | Yes, shortest route 34 moves | Pass (8–40 inclusive) |

The full-suite confirmation `npm run check` exited 0 and reported all six levels as passing, with `6/6 levels inside the band`.

Previously passing files were compared byte-for-byte with `HEAD` via Git blob hashes and remain unchanged:

- `levels/level-01-atrium.json`: `d242a738b54e72805d6f61bdf8184c5e0b796f7e`
- `levels/level-02-longhall.json`: `8926fcb8aa50d78b7b7e06643a3c8b4ee7976e4e`
- `levels/level-05-switchback.json`: `a8e829bdd1effb7d2f457e0517f80326286f6490`

`src/solver.js` also matches `HEAD` at blob `bd1e7225327924f51321a14d5b21f06090d4e93f`. No files other than this validation report were changed during post-repair verification.
