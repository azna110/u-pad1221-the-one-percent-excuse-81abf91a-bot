import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse: one line, spoken by the laptop itself as it dies
// at one percent battery. Deterministic: the same line every run.
const line =
  "I've been at one percent for twenty minutes. I'm not dying — I'm stalling for applause.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
