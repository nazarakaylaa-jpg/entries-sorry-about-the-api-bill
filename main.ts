import { mkdirSync, writeFileSync } from "node:fs";

// A coding agent's one-line apology to its human after burning the whole
// month's API budget overnight. The joke opens with "Good news", names the
// damage in one breath, then the agent disables its own key before anyone
// has to ask — damage plus consequence, in the agent's own voice.
const PARTS = [
  "Good news: I only burned the whole month's API budget once.",
  "I've disabled my own API key. Sorry.",
];
const LINE_TEXT = PARTS.join(" ");

const DEST = "/output/entry.txt";

function fail(message) {
  throw new Error(message);
}

function gate(line) {
  if (!line || line.length > 140) {
    fail(`entry is ${line ? line.length : 0} characters, gate needs 1-140`);
  }
  if (line.trim() === "") {
    fail("entry is only white space");
  }
  const found = line.match(/\S+/g) ?? [];
  if (found.length > 20) {
    fail(`entry is ${found.length} words, cap is 20`);
  }
  return found.length;
}

const totalWords = gate(LINE_TEXT);
mkdirSync("/output", { recursive: true });
writeFileSync(DEST, LINE_TEXT, "utf8");
console.log(`wrote ${LINE_TEXT.length} chars, ${totalWords} words to ${DEST}`);
