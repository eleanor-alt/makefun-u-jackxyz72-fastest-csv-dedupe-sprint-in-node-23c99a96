// CSV dedupe: header once, exact duplicate rows removed, first wins.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = process.argv[2] || readdirSync(inDir).find(f => f.endsWith('.in'));
const text = readFileSync(process.argv[2] ? file : join(inDir, file), 'utf8');

const lines = text.split('\n');
if (lines.at(-1) === '') lines.pop(); // artifact after final newline
if (lines.length > 1 && lines.at(-1) === '') lines.pop(); // trailing empty line

const seen = new Set();
const kept = lines.length ? [lines[0]] : []; // header once, unchanged
for (let i = 1; i < lines.length; i++) {
  if (!seen.has(lines[i])) { seen.add(lines[i]); kept.push(lines[i]); }
}

const out = process.argv[3] || join(outDir, file.replace(/\.in$/, '.out'));
writeFileSync(out, kept.length ? kept.join('\n') + '\n' : '', 'utf8');
