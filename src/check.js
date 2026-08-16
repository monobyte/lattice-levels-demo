// Checks every level in levels/ is solvable and sits inside the difficulty band.
// Usage: node src/check.js [levelFile ...]

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { solve } from './solver.js';

export const DIFFICULTY_BAND = { min: 8, max: 40 };

const LEVELS_DIR = 'levels';

function loadLevel(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

export function checkLevel(level) {
  const { solvable, moves } = solve(level);
  if (!solvable) {
    return { id: level.id, pass: false, moves: null, reason: 'no route from S to E' };
  }
  if (moves < DIFFICULTY_BAND.min) {
    return { id: level.id, pass: false, moves, reason: `too easy (band is ${DIFFICULTY_BAND.min}-${DIFFICULTY_BAND.max} moves)` };
  }
  if (moves > DIFFICULTY_BAND.max) {
    return { id: level.id, pass: false, moves, reason: `too long (band is ${DIFFICULTY_BAND.min}-${DIFFICULTY_BAND.max} moves)` };
  }
  return { id: level.id, pass: true, moves, reason: 'ok' };
}

const files = process.argv.slice(2);
const targets = files.length > 0
  ? files
  : readdirSync(LEVELS_DIR).filter((f) => f.endsWith('.json')).map((f) => join(LEVELS_DIR, f));

const results = targets.map((file) => checkLevel(loadLevel(file)));

for (const result of results) {
  const moves = result.moves === null ? '   -' : String(result.moves).padStart(4);
  console.log(`${result.pass ? 'PASS' : 'FAIL'} ${moves}  ${result.id.padEnd(22)} ${result.reason}`);
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} levels inside the band.`);
process.exit(failed.length > 0 ? 1 : 0);
