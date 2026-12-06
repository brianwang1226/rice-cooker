import { mkdirSync, writeFileSync } from "node:fs";

// What Your Rice Cooker Has Been Waiting to Say —
// the machine's own voice after six years on the counter: the human
// lifts the lid mid-cook, lets the steam out, then blames the cooker
// for the crunch. Two beats (blame -> six years of it) + short turn.
const line =
  "You lift my lid mid-cook, blame me for the crunch. Six years. The steam worked — you didn't.";

// The gate is 1-140 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
