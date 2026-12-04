import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SCENE = "At dawn the gamelan is still tuning while a warung cook hands you kopi through frangipani smoke; ";
const TURN = "by noon you are snorkelling over a reef — and no flight home ever feels long enough.";
const ENTRY = SCENE + TURN;

function validate(entry: string): void {
  const codePointCount = Array.from(entry).length;
  if (codePointCount === 0) throw new Error("Entry must not be empty.");
  if (codePointCount < 1 || codePointCount > 280) {
    throw new Error("Entry must contain 1–280 code points.");
  }
  if (/[\r\n\u2028\u2029]/u.test(entry)) {
    throw new Error("Entry must be a single line.");
  }
}

validate(ENTRY);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
