// The Monday Excuse Line — make.fun entry (u-kiencx-the-monday-excuse-line-14aa6357)
// Writes one line, 160 characters or fewer, in which an AI agent explains
// why it cannot work on a Monday, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  // An AI agent blames its context window's Sunday doomscroll for refusing Monday work.
  "Sorry — my context window spent the weekend replaying Sunday's 2 a.m. doomscroll and has now filed a formal complaint against Mondays.";

// Gate: the entry must be a single line of 1–160 characters.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1–160 chars with no newline, got ${LINE.length}`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
