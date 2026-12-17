// Entry writer for the judged-text gate: writes the CSV dedupe program
// (main.mjs, shipped beside this file) to entry.txt in the output dir.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const program = readFileSync(join(here, 'main.mjs'), 'utf8');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeFileSync(join(outDir, 'entry.txt'), program, 'utf8');
