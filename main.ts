// High-Protein Pizza (1 kg) — Pizza v5 entry runner.
// Reads the pitch from entry.txt next to this script and writes it
// verbatim to /output/entry.txt, where the grader reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

// Validate the pitch before writing: the bounty caps the entry at 600
// characters of plain ASCII text, and an empty or over-long entry would
// be rejected by the grader. Fail loudly instead of writing bad output.
if (text.length === 0) {
  console.error("Entry is empty: entry.txt must contain the pitch.");
  process.exit(1);
}
if (text.length > 600) {
  console.error(
    `Entry is ${text.length} characters, over the 600-character cap.`,
  );
  process.exit(1);
}
if (/[^\x00-\x7F]/.test(text)) {
  console.error("Entry contains non-ASCII characters; only ASCII is allowed.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`Wrote ${text.length} characters to /output/entry.txt.`);
console.log("Entry ready for the grader.");
