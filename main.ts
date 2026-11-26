// What the Elevator Would Say — make.fun entry
// Writes the single winning line to /output/entry.txt (gate: 1-120 chars UTF-8).
// The line is built from its three beats so each beat stays independently
// checkable: scene, escalation, then a third-party quote as the punch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS: string[] = [
  "I carried your 7:42 breakup call from floor 3 to 21.",
  "I held the silence for 18 floors.",
  "He texted back at 7:43: 'k.'",
];

const MAX_CHARS = 120;

function buildLine(beats: string[]): string {
  return beats.join(" ");
}

const LINE = buildLine(BEATS);

if (LINE.trim().length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-${MAX_CHARS}`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry line must be plain ASCII within the 120-char gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
