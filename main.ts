// Entry program for "Indonesia in One Line"
// (u-rainaaprilia-indonesia-in-one-line-13ce195d).
//
// The entry is one line, at most 280 characters, promoting
// Indonesia to the world through one concrete thing a reader
// can stand in — a dawn on Mount Bromo — so that someone who
// has never been there wants to book a flight. The grader runs
// this program and reads the text it writes to entry.txt in the
// output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line (edit 2): same single Bromo dawn, tightened
// into one breath — "crater smoke curling" instead of "as crater
// smoke curls" — and the ending now does the judge's third job:
// it turns longing into a booking. The reader is not merely
// trying to get back someday; they are booking the return flight
// before they have even left, so Indonesia feels close, possible
// and worth the flight now.
export const ENTRY_LINE =
  "Stand on Mount Bromo at dawn, crater smoke curling through cold air as the sun turns the sea of sand gold, and you will book your return flight before you have even left.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 280 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 280 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
