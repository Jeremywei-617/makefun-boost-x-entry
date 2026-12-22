// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
// The entry itself is the four X posts listed in POSTS.json; this program's
// only job is to copy that list into the output directory for the grader.
// Node 22+, standard library only, no network.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy POSTS.json from ${botDir}: ${message}`);
  process.exit(1);
}
