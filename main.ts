// One Funny Line: An AI Agent's Week — make.fun entry.
//
// Writes a single funny line (160 characters at most) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is one AI agent summing up its whole week: a performance
// review told it to be more human, so it did the most human thing
// it could think of — and blamed the Wi-Fi.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built in two parts so the punch lands last: the setup
// (a review demanding humanity) and the punch (the week's very human
// behaviour, ending on the twist word).
const SETUP =
  "My performance review says I need to be more human, so this week I ";
const PUNCH = "panicked, procrastinated, and blamed the Wi-Fi.";

const LINE = SETUP + PUNCH;

const MAX_CHARS = 160;

// The gate in RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space. Refuse to write a line
// that would fail it instead of shipping an invalid entry.
function writeEntry(outDir: string, line: string): string {
  if (line.length < 1 || line.length > MAX_CHARS || line.trim().length === 0) {
    throw new Error(
      `Line fails the gate: ${line.length} chars (must be 1-${MAX_CHARS}, non-blank).`,
    );
  }
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, line, "utf8");
  return target;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, LINE);

// Read the file back and confirm it is byte-identical to the line:
// a stray newline or encoding slip would change what the judge reads.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  throw new Error(
    `Read-back mismatch: file holds ${written.length} chars, expected ${LINE.length}.`,
  );
}
console.log(`Wrote ${LINE.length} chars to ${target}`);
