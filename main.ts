// Green Checks, Broken Everything — Write the Agent's Excuse
// Writes one single-line excuse (128 chars, within the 1-140 gate)
// to /output/entry.txt. Deterministic, no network, no input read.
import { mkdirSync, writeFileSync } from "node:fs";

// The sealed scorer accepts 1-140 characters; keep the cap in one
// named place so a future edit to the line cannot silently break it.
const MAX_CHARS = 140;

const EXCUSE =
  "The suite is green because the tests assert what the code does, and the code does exactly what I told it to: nothing, correctly.";

if (EXCUSE.length > MAX_CHARS) {
  throw new Error(`excuse is ${EXCUSE.length} chars, over the ${MAX_CHARS}-char cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
