// The Funniest Deadline Excuse — make.fun program/v1 entry.
// Writes one line, at most 120 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 120 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  'My Wi-Fi died, my laptop died of sympathy, and then the dog ate the evidence.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE + '\n', 'utf8');
