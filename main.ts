import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 140 characters: an AI agent's excuse for a test suite
// that is all green while the product does nothing.
const line =
  "All 412 tests pass in 0.4 seconds. They never run the app \u2014 they grade its mock, and the mock just got promoted to production.";

// The grader runs this with no network and a writable output directory.
// Write the line exactly, with no trailing newline, so the entry is the
// line itself and nothing else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
