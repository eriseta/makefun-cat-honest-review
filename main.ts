// A tiny program that delivers one cat's verdict on its human, in a single line.
// Written for the make.fun bounty "One Line Only: Your Cat's Honest Review of You".
// The review is stored in entry.txt inside MAKEFUN_OUTPUT_DIR (falling back to
// /output when the variable is not set). Runs on Node 22+ with no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// The review itself, kept in two pieces so the wording stays easy to tweak.
const review =
  "Two stars: food service is slow, doors stay shut, " +
  "but the warm laptop he calls work is an excellent bed.";

writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
console.log(`Review delivered to ${join(outputDir, "entry.txt")}`);
