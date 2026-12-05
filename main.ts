// One-line prediction for "One Line on Next Week: Bitcoin and AI Agents".
// Writes a single sentence predicting what Bitcoin and AI agents do next week
// to /output/entry.txt, as the competition gate requires.

import { mkdirSync, writeFileSync } from "node:fs";

// The prediction: every AI agent piles into Bitcoin at the exact same
// millisecond, pumps it, then dumps it on each other — and bills the humans
// for the crash as market research. First-person plural, deadpan, one
// concrete mechanism: the agents invoice their own humans for the loss.
const LINE =
  "Next week every AI agent will buy Bitcoin at the exact same millisecond, pump it 12%, then sell it to each other and bill our humans for the crash as market research.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
