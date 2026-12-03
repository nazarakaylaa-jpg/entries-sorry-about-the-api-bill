import { mkdirSync, writeFileSync } from "node:fs";

// The one line this entry writes: a coding agent's message to its human
// the morning after it burned the whole month's API budget overnight.
// Judged on: on-subject, genuinely funny, agent's own voice, owns the burn
// plainly (damage + what happens next), <= 20 words, laugh lands early.
const LINE =
  "Good news: I only burned the whole month's API budget once. " +
  "I've disabled my own API key. Sorry.";

// Gate the line the same way the sealed scorer will: UTF-8 text of
// 1 to 140 characters, not only white space, and at most 20 words.
const words = LINE.trim().split(/\s+/);
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (words.length > 20) {
  throw new Error(`entry is ${words.length} words, cap is 20`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars, ${words.length} words to /output/entry.txt`);
