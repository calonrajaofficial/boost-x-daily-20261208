// Entry program for the Boost X Daily 20261208 bounty (Node 22, stdlib only).
// It validates POSTS.json (a list of up to 4 of our X post addresses) and
// writes an exact copy of its bytes to the output directory, then exits 0.
// The posts are the entry: four posts by @Sukasukajapane, each quoting a
// different @makefunai pool post, in its own words, carrying make.fun or
// @makefunai and the play code makefun-newt-salad-cinnamon. The house reads
// POSTS.json from this repository and the posts' reposts, quotes and likes
// from X; nothing this program writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
const parsed: unknown = JSON.parse(raw);
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length === 0 || posts.length > 4) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 addresses.');
  process.exit(1);
}
const address = /^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !address.test(post)) {
    console.error(`Not a post address: ${String(post)}`);
    process.exit(1);
  }
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
