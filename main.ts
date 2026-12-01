// The Funniest Gym Excuse — make.fun entry
// u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes a single one-line excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I skipped the gym today because the treadmill texted me 'we need to talk', and I'm not emotionally ready for that conversation.";

// Self-check the sealed gate: 1-200 characters, not only whitespace.
// Fail loudly instead of emitting an entry the scorer would reject.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
