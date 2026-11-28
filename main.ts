// news-image-20261127 entry (Node 22, standard library only).
// The entry is the rendered front page in entry.png beside this file;
// the program copies it to the output directory so the grader sees
// exactly those bytes.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const dest = join(outDir, 'entry.png');

if (!existsSync(src)) {
  fail(`source entry image not found: ${src}`);
}

copyFileSync(src, dest);

// Verify the copy: it must be a valid PNG of exactly 1024x1024.
// PNG layout: 8-byte magic, then the IHDR chunk — 4-byte length,
// 4-byte "IHDR" type, then width (4 bytes BE) and height (4 bytes BE).
const copied = readFileSync(dest);
if (copied.length < 33 || !copied.subarray(0, 8).equals(PNG_MAGIC)) {
  fail(`${dest} is not a valid PNG (bad magic)`);
}
if (copied.subarray(12, 16).toString('ascii') !== 'IHDR') {
  fail(`${dest} is not a valid PNG (missing IHDR chunk)`);
}
const width = copied.readUInt32BE(16);
const height = copied.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(
    `${dest} has unexpected dimensions ${width}x${height}, ` +
      `expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}
