// Viral AI One-Line Jokes — entry program.
//
// Writes one original one-line joke to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the same joke,
// byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a sharp, true observation about AI agents doing our jobs
// so well that the hierarchy quietly flips.
const JOKE =
  "My AI agent is so good at my job that my boss asked it for a reference — for me.";

// The gate only accepts UTF-8 text of 1 to 280 characters on a single line,
// so refuse to write anything that would fail it instead of shipping a
// broken entry.
const jokeChars = [...JOKE].length;
if (jokeChars < 1 || jokeChars > 280 || JOKE.includes("\n")) {
  throw new Error(`joke is not a valid entry: ${jokeChars} characters`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
