import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells sunscreen to a vampire: immortality means endless
// summers, and a single bottle takes the sun off the vampire's deadline list.
const line =
  "You've got forever — that's a lot of summers. One bottle of SPF 50, and the sun stops being your deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
