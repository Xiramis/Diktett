// Run with: bun src/lib/wordList.test.ts
import assert from "node:assert/strict";
import { parseWordList } from "./wordList";

// Windows line endings, a byte order mark, blank lines and duplicates.
assert.deepEqual(
  parseWordList("\uFEFFTreserva\r\nLSS\r\n\r\n  Ann-Sofie \r\nLSS\r\n", [
    "Hultsfred",
  ]),
  ["Treserva", "LSS", "Ann-Sofie"],
);
// Words already in the list are skipped; phrases stay whole.
assert.deepEqual(parseWordList("LSS\nÅsa Öberg", ["LSS"]), ["Åsa Öberg"]);
assert.deepEqual(parseWordList("x".repeat(51), []), []);
console.log("wordList: ok");
