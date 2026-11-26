import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I know the floor you actually wanted. You pressed 9, then 8, then sighed. We both heard the sigh.";

const maxChars = 120;

if (line.length < 1 || line.length > maxChars || line.trim().length === 0) {
  throw new Error("entry line must be 1 to 120 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
