import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "17,000 islands, 700 languages, one table: rendang next to sate, sambal within reach, and strangers still arguing it needs more rice. This is Indonesia.";

function validateEntry(text: string): void {
  // Count Unicode code points, not UTF-8 bytes; reject Unicode line separators too.
  const characterCount = Array.from(text).length;
  if (characterCount === 0 || /[\r\n\u0085\u2028\u2029]/u.test(text) || characterCount > 280) {
    throw new Error("Entry must be non-empty, contain no line breaks, and be at most 280 characters.");
  }
}

validateEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// Write only the entry bytes: no trailing newline or byte-order mark.
const expectedBytes = Buffer.from(entry, "utf8");
writeFileSync(outputPath, expectedBytes);
if (!readFileSync(outputPath).equals(expectedBytes)) {
  throw new Error("Written entry does not match the expected UTF-8 bytes.");
}
