// Writes one AI-agent status line about a quick fix that became a rewrite to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "Quick fix is almost done — just had to rewrite the whole repo to keep the diff small. ETA: soon.");
