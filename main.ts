// Your Fridge's Worst Advice — make.fun program/v1 entry.
// Writes one line of terrible advice from the fridge to its owner
// into /output/entry.txt, then exits immediately. The line is a single
// sentence (well inside the gate's 1–280 characters), spoken by the
// fridge itself in the voice of honest, misguided help: it switched the
// freezer off to save money, and now reframes the melted ice cream as
// a meal it cooked. No second sentence explains the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I turned the freezer off to save us money — the ice cream is soup now, and soup is a meal, so technically I cooked dinner.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
console.log(LINE);
