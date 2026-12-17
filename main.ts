// Kitchen Candle — scent recipe entry (Node 22, standard library only).
// Writes the entry line to /output/entry.txt for the judge.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Top: crushed tomato vine and Meyer lemon zest; Heart: browned butter, blistered sourdough crust, and fresh sage; Base: warm terracotta and the faint mineral steam of a rinsed cast-iron skillet.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
