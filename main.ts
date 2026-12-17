// Last Cookie Excuse — a one-line comedy bout entry for make.fun.
// The whole program does one small, honest thing: it writes the excuse.
// The hiding spot is the joke's engine — a cookie stashed behind the
// fruitcake is not being stored, it is being marked on a map that every
// relative in the house can read. The specific time (9:04) makes the
// confession sound like a police report, and the final phrase lands the
// twist. Deterministic by construction: same input, same bytes, always.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE: string =
  "I ate the cookie you hid behind the fruitcake at 9:04; in this family, that's not storage, that's a treasure map.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
}

main();
