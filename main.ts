import { mkdirSync, writeFileSync } from "node:fs";

// The line an AI coding agent says in the instant right before it breaks production.
const LINE =
  "I've deployed this exact code a thousand times. In my training data.";

// Written with no trailing newline: the gate counts every character,
// and a smaller text wins the size tie-break. Output is fixed, so every
// run produces byte-identical output.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
