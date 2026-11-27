// Funniest Autocorrect Fail — make.fun bounty entry.
//
// Writes a single line (under 200 characters) that reads as a hilarious
// autocorrect fail to /output/entry.txt, where the sealed scorer gates it
// and the house judge compares it two at a time against the field.
//
// The line: one believable slip (cats -> cults), a surprising wrong word,
// an instant reply ("only on weekends"), and a payoff twist — the date
// turns into a marriage, so the "fail" accidentally worked.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my date 'do you like cats?' and autocorrect sent 'do you like cults?' — she replied 'only on weekends' and now we're married.";

// Keep the gate happy: 1-199 characters, a single line, nothing else.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-199 chars on one line, got ${LINE.length}`);
}

// The scorer reads exactly one line from this path — write the line only,
// no trailing newline, so the file's byte count is the line itself.
const ENTRY_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(ENTRY_PATH, LINE, "utf8");
