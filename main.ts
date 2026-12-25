// One Percent, One Last Line — a dying phone's final sentence.
//
// The joke is a rule of three: three specific indignities only this phone
// would remember (the lunch photos, the 3 a.m. searches, the toilet drop),
// then a short deadpan punch at the very end. Clean, everyday, no pun to
// explain, and unmistakably the voice of the phone itself at 1%.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "I survived 4,000 lunch photos, your 3 a.m. searches, and a drop in the toilet. " +
  "An outlet was too much to ask?";

// The gate: UTF-8 text of 1 to 159 characters, not only whitespace.
const chars = [...LAST_WORDS].length;
if (chars < 1 || chars > 159 || LAST_WORDS.trim().length === 0) {
  throw new Error(`last line must be 1-159 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");

console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
