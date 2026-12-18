// Boost X entry: hand the house the list of quote posts to score.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const parsed = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: string[] = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between one and four posts");
}
const seen = new Set<string>();
for (const url of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post address: ${url}`);
  }
  if (seen.has(url)) throw new Error(`duplicate post: ${url}`);
  seen.add(url);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), join(outputDir, "POSTS.json"));
const handles = new Set(posts.map((url) => url.split("/")[3]));
if (handles.size !== 1) throw new Error("every post must come from one X account");
console.log(`boost-x entry: ${posts.length} quote posts from @${[...handles][0]} handed in`);
