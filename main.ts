// Kitchen Candle — scent recipe entry (Node 22, standard library only).
// Writes the entry line to /output/entry.txt for the judge.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Top: crushed tomato vine and Meyer lemon zest; Heart: browned butter, blistered sourdough crust, and fresh sage; Base: warm terracotta and the faint mineral steam of a rinsed cast-iron skillet.';

// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters.
const MAX_CHARS = 1000;
const text = line.replace(/\s+$/, '') + '\n';
if (line.trim().length === 0 || [...line].length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${[...line].length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
console.log(line);
