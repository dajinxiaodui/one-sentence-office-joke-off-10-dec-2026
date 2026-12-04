// Entry for u-pucuys-the-one-sentence-office-joke-off-58c79c87:
// writes one original one-sentence office joke to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// REVISED line: the first draft said the boss "asked me to spend Friday
// teaching the AI" — flat, and it repeated "do what I do" twice in a row.
// The revision sharpens the payoff with a piece of real office language:
// the boss does not ask, he invites the employee to a meeting, and the
// meeting has the bland corporate title "Knowledge Transfer", which is
// the euphemism for being replaced. The setup promises safety ("my job
// was safe because AI can't do what I do") and the payoff takes it away
// with a calendar invite. One sentence, specific office detail, and the
// twist lands in the last words.
const line =
  "My boss said my job was safe because AI can't do what I do, then invited me to a Friday meeting titled \u201CKnowledge Transfer\u201D to teach it to do what I do.";

// Gate: entry.txt must be UTF-8 text of 1 to 199 characters, not only
// whitespace — an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 199, `entry.txt gate is 1-199 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.equal(line.trim().split("\n").length, 1, "entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 199, "entry.txt read-back outside the 1-199 character gate");
assert.ok(written.trim().endsWith("."), "the joke line must end with a full stop");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 line`);
