import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log(`posts: ${data.posts.length}`);
for (const p of data.posts) console.log(p);
