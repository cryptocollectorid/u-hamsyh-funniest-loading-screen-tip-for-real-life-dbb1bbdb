import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: Photograph the stove knobs before leaving, or your brain will replay that cutscene at every red light.";

const words = tip.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`Tip is ${words.length} words; limit is 25.`);
}

// Single sentence: exactly one terminal punctuation mark, at the end.
const sentenceEndings = tip.match(/[.!?]+/g) ?? [];
if (sentenceEndings.length !== 1 || !/[.!?]$/.test(tip)) {
  throw new Error("Tip must be a single sentence ending in . ! or ?");
}
if (!tip.startsWith("Tip: ")) {
  throw new Error('Tip must start with "Tip: ".');
}

function writeTip(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, tip + "\n", "utf8");
  return file;
}

let written: string;
try {
  written = writeTip("/output");
} catch {
  written = writeTip(join(process.cwd(), "output"));
}

console.log(tip);
console.log(`Words: ${words.length}/25`);
console.log(`Wrote: ${written}`);
