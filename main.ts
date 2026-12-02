// Standup Alibi Sprint — one-line entry for make.fun.
// Writes the entry line to /output/entry.txt (1-180 chars).
// Node 22, standard library only. The grader runs with CWD=/ and reads
// /output as another user, so the output is written fresh and chmod 0644.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "My cat sat on my keyboard, opened a spreadsheet, and started building a pivot table, so I had to let her finish her quarterly review before joining.";

// Guard: the bounty caps the line at 180 chars; fail loudly instead of
// submitting a line the gate would reject.
if (LINE.length > 180) throw new Error(`entry line is ${LINE.length} chars, over the 180 limit`);

// Guard: a blank line would also be rejected by the gate.
if (!LINE.trim()) throw new Error('entry line is empty or whitespace only');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, LINE, 'utf8');
chmodSync(file, 0o644);
console.log(`entry.txt written (${LINE.length}/180 chars, ${Buffer.byteLength(LINE, 'utf8')} bytes)`);
