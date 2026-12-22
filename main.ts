// Funniest One-Line Excuse for Forgetting to Reply
//
// Five original candidate lines drafted for this entry:
//   1. "Sorry, I read your text while carrying a rotisserie chicken with
//      both hands, set it down like a newborn, and by then my brain had
//      filed your message under handled."
//   2. "Sorry, your text arrived mid-one-trip grocery carry, and by the
//      time feeling returned to my fingers my brain had already filed
//      our conversation under done."
//   3. "Sorry, I replied so thoroughly in my head during my shower that
//      my brain marked your text answered and promoted the imaginary
//      version to canon."
//   4. "Sorry, I opened your text, then tried to untangle one extension
//      cord, and emerged an hour later in a different room with no reply
//      and strong opinions about knots."
//   5. "Sorry, I typed a perfect reply, deleted it for sounding too
//      eager, rewrote it six times, and sent the final draft to my
//      notes app."
//
// Self-review: candidate 3 is the most relatable but "replied in my
// head" is a well-worn meme, so it risks losing on originality.
// Candidate 5 is clear but the punchline is a familiar notes-app gag.
// Candidate 4 escalates nicely yet explains a delay more than the
// forgetting itself. Candidate 2 has a concrete, plausible derailment
// (the one-trip grocery carry) but a softer visual. Candidate 1 wins:
// the two-handed rotisserie chicken is a specific, instantly pictured
// reason both thumbs were unavailable, "like a newborn" adds a second
// laugh mid-sentence, and the brain filing the message "under handled"
// supplies the twist that turns a moment's delay into genuinely
// forgetting. It reads in one pass and needs no setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first read-aloud: "your text arrived while" makes the
// glance-without-replying logic instant, and "filed you under handled"
// lands the punchline two words sooner than "filed your message".
const LINE =
  "Sorry, your text arrived while I was carrying a rotisserie chicken with both hands, and by the time I set it down like a newborn, my brain had filed you under handled.";

function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`LINE must be 1-200 characters, got ${length}`);
  }
  if (line !== line.trim()) {
    throw new Error("LINE must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("LINE must not contain control characters");
  }
  if (/(https?:\/\/|www\.)/i.test(line)) {
    throw new Error("LINE must not contain a URL");
  }
  if (/@[A-Za-z0-9_]/.test(line)) {
    throw new Error("LINE must not contain an @handle");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`Characters: ${[...LINE].length}`);
