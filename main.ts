import { mkdirSync, writeFileSync } from "node:fs";

// The cat's honest review of its human: one star, but the lease gets
// renewed anyway — the warm laptop wins the argument.
const ENTRY =
  "One star: dinner late, doors locked, 3am zoomies banned \u2014 but the laptop stays warm, so I\u2019ll renew the lease.";

// Gate guard: the entry must be 1–120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1–120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
