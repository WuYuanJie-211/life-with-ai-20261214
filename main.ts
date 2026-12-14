// Life With AI Assistants — one-line entry writer.
// Writes the entry line to /output/entry.txt as UTF-8 with mode 0644.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const GATE_MAX_CHARS = 140;

// Round 2 revision: cut "poured my heart out" and "whole" so the setup
// runs faster and the punch lands on the final two words.
const entry =
  "I vented to my chatbot for an hour and it returned my breakdown as bullet points.";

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
