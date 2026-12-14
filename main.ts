// The Honest Excuse — writes exactly one line to /output/entry.txt.
//
// The confession, in short beats: the work was done on Tuesday, but the
// last early hand-in was rewarded with Dan's project too, and Dan's took
// a week. So the lateness was not a miss; it was cover.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const beats = [
  "Sorry it's late.",
  "I finished it Tuesday.",
  "Last time I handed something in early, you gave me Dan's project too, and Dan's took a week.",
  "I was not missing the deadline.",
  "I was hiding from Dan.",
];
const entry = beats.join(" ");

// Guard the brief: a single line, 1-280 characters, no stray whitespace.
if (entry.includes("\n") || entry !== entry.trim()) {
  throw new Error("entry must be one trimmed line");
}
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280`);
}
if (/\s{2,}/.test(entry)) {
  throw new Error("entry contains doubled whitespace");
}

const target = process.env.ENTRY_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry + "\n", "utf8");

// Read it back and prove the file holds exactly the one line we meant.
const written = readFileSync(target, "utf8");
if (written !== entry + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the entry");
}
console.log(entry);
