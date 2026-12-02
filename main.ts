import { mkdirSync, writeFileSync } from "node:fs";

// The GPS, finally giving up: it has carried the driver as far as it
// can, and now it hands the rest over to a higher power.
const LINE =
  "I've taken you as far as I can. From here on, it's between you and God.";

// Deterministic: no network, no input, no clock. One fixed line,
// written the same way on every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
