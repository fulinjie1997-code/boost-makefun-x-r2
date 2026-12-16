import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: string[] = data.posts;
for (const p of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) throw new Error(`bad post url: ${p}`);
}
console.log(`posts: ${posts.length}`);
for (const p of posts) console.log(p);
