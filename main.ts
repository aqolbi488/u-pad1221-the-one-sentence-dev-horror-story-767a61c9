import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "At 02:13 on Friday night, Dimas ran the cleanup script on the live customer database, then opened the backup folder he had trusted for two years and found one file, dated today, named test.";

if (story.length < 1 || story.length > 200 || !story.endsWith(".")) {
  throw new Error(`entry gate failed: ${story.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
console.log(story);
console.log(`chars=${story.length}`);
