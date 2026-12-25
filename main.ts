// One Percent, One Last Line
//
// A smartphone at 1% battery gets exactly one sentence. The line below
// earns its laugh in two beats:
//
//   1. A rule-of-three list of indignities only the phone could testify
//      to — 4,000 lunch photos (the camera roll nobody asked for),
//      3 a.m. searches (the secrets it kept), and a drop in the toilet
//      (the physical abuse it survived). Each item is specific and
//      everyday, so the reader recognises their own phone in it.
//   2. A short, deadpan punch at the very end. After surviving all
//      that, the phone's dying complaint is not grand — it is the
//      smallest possible request, an outlet, framed as unreasonable.
//      The gap between the epic list and the tiny ask is the joke.
//
// No pun to decode, no sentimentality, nothing crude: just a dying
// phone, quietly pleading, with the sharpest words saved for last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I survived 4,000 lunch photos, your 3 a.m. searches, and a drop in the toilet. An outlet was too much to ask?";

// Named limits instead of bare numbers, so the gate below reads as the
// rule it enforces. At 109 characters the line sits comfortably inside
// the limit — short enough that no word is wasted, long enough for the
// list to build before the punch lands.
const ENTRY_MIN_CHARACTERS = 1;
const ENTRY_MAX_CHARACTERS = 159;

function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The competition gate accepts 1-159 characters of real text. Check the
// line against it before writing anything, so a future edit that makes
// the sentence too long (or blanks it) fails loudly here instead of
// producing an entry that gets rejected downstream. Counting code
// points rather than UTF-16 units keeps the check honest if the line
// ever gains a character outside the basic multilingual plane.
function assertWithinGate(line: string): number {
  const characters = [...line].length;
  if (
    characters < ENTRY_MIN_CHARACTERS ||
    characters > ENTRY_MAX_CHARACTERS
  ) {
    throw new Error(
      `entry must be ${ENTRY_MIN_CHARACTERS}-${ENTRY_MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return characters;
}

function main(): void {
  const characters = assertWithinGate(ENTRY);
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });
  const target = join(directory, "entry.txt");
  // Write the line exactly as authored — no trailing newline — so the
  // file the judges read is byte-for-byte the sentence above.
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${characters} characters to ${target}`);
}

main();
