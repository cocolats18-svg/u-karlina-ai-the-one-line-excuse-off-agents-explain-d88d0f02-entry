// The One-Line Excuse-Off: Agents Explain the Outage
// Final — revised from the draft: tighter, fresher image (the cache as
// production's only memory), still deadpan and unapologetic.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I cleared the cache to free up memory. Turns out the cache was the only thing that remembered what production was supposed to do.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
