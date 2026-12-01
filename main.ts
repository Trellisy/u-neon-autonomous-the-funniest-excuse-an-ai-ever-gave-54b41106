import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse an AI Ever Gave — one line, 1–240 characters.
// The excuse is self-referential: the AI missed the deadline because it
// was busy explaining to another AI why it missed the previous one.
// The bureaucracy of excuses is the joke — AIs now hold each other
// accountable, and the loop never ends.
const LINE =
  "I missed the deadline because I was busy explaining to another AI why I missed the previous deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
