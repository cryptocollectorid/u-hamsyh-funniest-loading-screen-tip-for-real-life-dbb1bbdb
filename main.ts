import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: Photograph the stove knobs before leaving, or your brain will replay that cutscene at every red light.";

function validateTip(value: string): string[] {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error("Tip must be a non-empty string.");
  }
  if (value !== value.trim() || /[\r\n]/.test(value) || / {2,}/.test(value)) {
    throw new Error(
      "Tip must be a single line with no leading, trailing, or repeated spaces.",
    );
  }
  if (!value.startsWith("Tip: ")) {
    throw new Error('Tip must start with "Tip: ".');
  }

  const body = value.slice("Tip: ".length);
  if (body.trim().length === 0) {
    throw new Error('Tip body after "Tip: " must be non-empty.');
  }

  const words = value.split(/\s+/).filter(Boolean);
  if (words.length === 0 || words.length > 25) {
    throw new Error(`Tip is ${words.length} words; limit is 1-25.`);
  }

  // Single sentence: exactly one terminal punctuation mark, at the very end,
  // so abbreviations or extra clauses cannot smuggle in a second sentence.
  const sentenceEndings = value.match(/[.!?]+/g) ?? [];
  if (sentenceEndings.length !== 1 || !/[.!?]$/.test(value)) {
    throw new Error("Tip must be a single sentence ending in . ! or ?");
  }

  return words;
}

const words = validateTip(tip);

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
