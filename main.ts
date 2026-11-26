// Green Tests, Nothing Works: The Excuse Contest
// Writes a single one-line excuse (under 140 characters) to /output/entry.txt.
// Pure Node standard library only. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "All green - the tests only check that the code doesn't crash, and the code never gets far enough to try.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`excuse must be 1-140 characters, got ${text.length}`);
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("excuse must be a single line");
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text + "\n", "utf8");
  console.log(`wrote ${text.length} characters to ${outPath}`);
}

main();
