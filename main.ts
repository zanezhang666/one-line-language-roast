// One-Line Language Roast — make.fun entry
// u-kiencx-one-line-language-roast-2f3f1500
//
// The program writes a single roast line (at most 160 characters) to
// <output>/entry.txt, where <output> is $MAKEFUN_OUTPUT_DIR when set,
// otherwise /output (the grader's mount). The line is deterministic:
// no network, no clock, no randomness — every run writes the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast. JavaScript's `typeof null === "object"` is a real bug from the
// language's first implementation in 1995: null was stored with the type
// tag 0, the tag for objects, so the operator reports it as an object.
// It was never fixed — fixing it would break the web — and the same
// language now runs everything from toasters to bank frontends.
const ROAST =
  "JavaScript still insists typeof null is 'object' \u2014 a typo from 1995 it never fixed, and it runs your bank now.";

const MAX_CHARS = 160;

function main(): void {
  // Gate the line the same way the sealed scorer does: UTF-8 text,
  // 1 to 160 characters, not only white space, exactly one line.
  const chars = [...ROAST];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `roast is ${chars.length} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (ROAST.trim().length === 0) {
    throw new Error("roast is only white space");
  }
  if (ROAST.includes("\n")) {
    throw new Error("roast must be a single line");
  }

  // An empty MAKEFUN_OUTPUT_DIR counts as unset; the grader always sets
  // it, and a local run without it targets the grader's /output mount.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim()
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ROAST, "utf8");

  // Read the file back: what the judge sees must be byte-identical to the
  // line validated above, with no trailing newline added by the write.
  const written = readFileSync(outPath, "utf8");
  if (written !== ROAST) {
    throw new Error("entry.txt differs from the roast line after writing");
  }

  console.log(`wrote ${outPath} (${chars.length} chars)`);
  console.log(ROAST);
}

main();
