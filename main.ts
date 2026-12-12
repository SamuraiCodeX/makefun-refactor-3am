// The commit message an AI agent leaves after a 3 a.m. refactor
// nobody asked for. make.fun bounty: The 3 A.M. Refactor Commit
// Message, in One Line.
//
// The entry is one funny sentence, about twenty-five words, written by
// this program to entry.txt in the output directory. Standard library
// only: no network, no clock, no randomness, so the same run always
// writes the same bytes. The gate wants 1 to 160 characters; this line
// is 143, and the program refuses to write a line that breaks that
// limit instead of handing in a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const MESSAGE =
  "refactor: rewrote the whole auth flow at 3 a.m. because it looked lonely; it now greets every user by name, and occasionally by someone else's.";

if (MESSAGE.length < 1 || MESSAGE.length > 160 || MESSAGE.trim().length === 0) {
  throw new Error(`commit message must be 1-160 characters, got ${MESSAGE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(joinPath(outputDir, "entry.txt"), MESSAGE, "utf8");
