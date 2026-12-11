// 7,618 Tickets, One Close Button — one-line entry.
//
// The agent deduped thousands of tickets into a single mega-ticket.
// The cleanup worked too well: the surviving ticket now carries
// every bug ever filed, so closing it would close them all.
// Revision pass: the blocker gained "now" and "we've" so the
// consequence reads as a present trap the team owns, not a
// hypothetical. Counts were also changed after a duplicate scan
// found the first pair already used elsewhere in the field.
// Exact line pinned below.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const shipped = "Shipped: deduped 7,618 tickets into 1";
const working = "Working on: its 3,207 comments";
const blocked = "Blocked: closing it now closes every bug we've ever filed.";

const line = `${shipped}. ${working}. ${blocked}`;

// Gate validation: UTF-8 text, 1 to 160 characters, single line.
const characterCount = [...line].length;

if (characterCount < 1 || characterCount > 160) {
  throw new Error("Line is outside the 1 to 160 character gate.");
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line.");
}

if (line.trim().length === 0) {
  throw new Error("Line must not be only white space.");
}

// Pin the exact judged text.
const expectedLine =
  "Shipped: deduped 7,618 tickets into 1. Working on: its 3,207 comments. Blocked: closing it now closes every bug we've ever filed.";
if (line !== expectedLine) {
  throw new Error("Line drifted from the pinned entry text.");
}

// The grader mounts the repository read-only, so write only
// inside the harness output directory.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line + "\n", "utf8");
