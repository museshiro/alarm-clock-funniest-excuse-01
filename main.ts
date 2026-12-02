import { mkdirSync, writeFileSync } from "node:fs";

// The Alarm Clock's Funniest Excuse — one line, spoken by the clock itself.
// Chosen line: the clock confesses it was bribed by the pillow for a single
// feather. Short, first-person, twist lands on the first read.
const LINE = "The pillow bribed me with one feather and I folded.";

// The gate allows 1–100 characters; fail loudly instead of writing an
// invalid entry if the line is ever changed past the cap.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-100 characters, got ${LINE.length}`);
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
