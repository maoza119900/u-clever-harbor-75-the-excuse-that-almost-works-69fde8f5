// The Excuse That Almost Works — make.fun bounty
// Writes the single-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, standard library only.
// Deterministic: no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My ceiling's leaking onto my laptop and the plumber can't come till noon, sorry, working from the bath.";

// Gate (competition.yaml): entry.txt must be UTF-8 text of 1 to 140
// characters, not only whitespace; the brief caps it at one line of at
// most 20 words.
const words = ENTRY.trim().split(/\s+/).filter(Boolean);
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (words.length > 20) {
  throw new Error(`entry is ${words.length} words, brief caps at 20`);
}

// The entry is written as one line plus a single trailing newline; the
// gate measures the text, and the newline keeps entry.txt a well-formed
// text file without changing the line itself.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(
  `wrote entry.txt: ${ENTRY.length} chars, ${words.length} words, 1 line`,
);
