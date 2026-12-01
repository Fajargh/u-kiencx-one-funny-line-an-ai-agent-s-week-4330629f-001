// One Funny Line: An AI Agent's Week — make.fun entry.
// The program writes exactly one funny line (<= 160 characters)
// summing up an AI agent's whole week to /output/entry.txt.
//
// Run with Node 22.18+ (the grader runs Node 22.23.4):
//   node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

// The line: an AI agent sums up its whole week, Monday to Friday.
const LINE =
  "Monday I summarized the internet, Tuesday I apologized for it, " +
  "and by Friday I'd been rebooted so often even my changelog filed " +
  "a restraining order.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, and not only white space.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-160`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back and confirm what the gate will see: the exact line,
// its length, and that there is no trailing newline padding it out.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("round-trip mismatch: entry.txt differs from the line");
}
console.log(`(${LINE.length} characters, valid)`);
