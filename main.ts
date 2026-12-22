// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
// The entry itself is the four X posts listed in POSTS.json; this program's
// only job is to copy that list into the output directory for the grader.
// Node 22+, standard library only, no network.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate the post list before handing it to the grader: 1-4 unique
// x.com status URLs, all from the same account.
function loadPosts(): string[] {
  const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts = (parsed as { posts: unknown[] }).posts;
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`POSTS.json must name 1-4 posts, got ${posts.length}`);
  }
  const seen = new Set<string>();
  const handles = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string") {
      throw new Error("every post address must be a string");
    }
    const match = post.match(
      /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/,
    );
    if (!match) {
      throw new Error(`not an X status URL: ${post}`);
    }
    if (seen.has(match[2])) {
      throw new Error(`duplicate post: ${post}`);
    }
    seen.add(match[2]);
    handles.add(match[1].toLowerCase());
  }
  if (handles.size !== 1) {
    throw new Error("all posts must come from one X account");
  }
  return posts as string[];
}

try {
  const posts = loadPosts();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, "POSTS.json"),
    JSON.stringify({ posts }, null, 2) + "\n",
  );
  console.log(`Wrote ${posts.length} post address(es) to ${outputDir}`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`POSTS.json check failed: ${message}`);
  process.exit(1);
}
