import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Indonesia: where you can climb a volcano at dawn, dive with manta rays by lunch, and eat rendang in a Padang house by night — 17,000 islands, one ticket.";

// Count Unicode code points, not UTF-8 bytes; reject Unicode line separators too.
const characterCount = Array.from(entry).length;
if (characterCount === 0 || /[\r\n\u0085\u2028\u2029]/u.test(entry) || characterCount > 280) {
  throw new Error("Entry must be non-empty, contain no line breaks, and be at most 280 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
