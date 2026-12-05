// The Pettiest Line a Program Ever Delivered — make.fun entry
// Writes one single petty line to /output/entry.txt.
// The gate requires 1-140 UTF-8 characters, not only whitespace.
// The line must name a real small betrayal by a program: concrete,
// absurdly specific, funny on first read, economical, surprising.
import { mkdirSync, writeFileSync } from "node:fs";

// A smart lock's overnight update betraying its owner to the previous
// tenant: the software did its one job for the wrong person, and the
// victim is locked out of their own home by their own lock.
const ENTRY = "My smart lock updated overnight and now only opens for the previous tenant.";

// Fail loudly instead of silently writing an invalid entry: the gate
// requires 1-140 characters, so reject an empty or over-long line here.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`ENTRY must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
