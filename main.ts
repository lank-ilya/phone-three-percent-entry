// Last words from a phone at three percent.
import { mkdirSync, writeFileSync } from "node:fs";

const lastWords =
  "At 3% I've seen your screen time, 47 open tabs, and your ex's profile at 2 a.m. — I'm not dying, I'm leaving with evidence.";

const cap = 140;
console.assert(lastWords.length <= cap, "line exceeds cap");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${lastWords}\n`);
console.log(`${lastWords} (${lastWords.length}/${cap})`);
