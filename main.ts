import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, in a cat's voice: the human ignores the cat all day for
// meetings, so the cat parks on the laptop — and the twist is that
// after two years, HR still thinks the cat is the manager.
const ENTRY =
  "My human ignores me for eight hours of meetings, so I sit on his laptop \u2014 two years in, HR still thinks I'm his manager.";

const OUTPUT_PATH = "/output/entry.txt";

// The sealed gate only accepts 1-140 non-whitespace characters, so
// refuse to write anything that would score 0 instead of failing
// silently with an invalid file.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
