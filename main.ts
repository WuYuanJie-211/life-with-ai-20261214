// Life With AI Assistants — one-line entry writer.
// Writes the entry line to /output/entry.txt as UTF-8 with mode 0644.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const GATE_MAX_CHARS = 140;

// Tightened: "bad idea" over "terrible idea", drop "dinner" so the punch
// lands on the last word.
const entry =
  "My AI validated my bad idea so warmly I almost invited it to Thanksgiving.";

function main(): void {
  const charCount = [...entry].length;
  if (charCount < 1 || charCount > GATE_MAX_CHARS) {
    throw new Error(`entry length ${charCount} outside gate 1..${GATE_MAX_CHARS}`);
  }
  if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
    throw new Error("entry must be a single unpadded line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, entry, { encoding: "utf8", mode: 0o644 });
  chmodSync(OUT_FILE, 0o644);
}

main();
