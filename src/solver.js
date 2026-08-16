// Lattice solver: finds the shortest route from S to E on a level grid.
// A level is a rectangular grid of characters:
//   S  start        E  exit
//   .  open floor   #  wall

const STEPS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

function findCell(grid, target) {
  for (let row = 0; row < grid.length; row += 1) {
    const col = grid[row].indexOf(target);
    if (col !== -1) return [row, col];
  }
  return null;
}

function isOpen(grid, row, col) {
  if (row < 0 || row >= grid.length) return false;
  const line = grid[row];
  if (col < 0 || col >= line.length) return false;
  return line[col] !== '#';
}

/**
 * Solve one level.
 * @returns {{solvable: boolean, moves: number|null}} shortest move count, or null
 */
export function solve(level) {
  const grid = level.grid;
  const start = findCell(grid, 'S');
  const exit = findCell(grid, 'E');
  if (!start || !exit) return { solvable: false, moves: null };

  const seen = new Set([start.join(',')]);
  let frontier = [start];
  let moves = 0;

  while (frontier.length > 0) {
    if (frontier.some(([r, c]) => r === exit[0] && c === exit[1])) {
      return { solvable: true, moves };
    }
    const next = [];
    for (const [row, col] of frontier) {
      for (const [dr, dc] of STEPS) {
        const r = row + dr;
        const c = col + dc;
        const key = `${r},${c}`;
        if (!isOpen(grid, r, c) || seen.has(key)) continue;
        seen.add(key);
        next.push([r, c]);
      }
    }
    frontier = next;
    moves += 1;
  }

  return { solvable: false, moves: null };
}
