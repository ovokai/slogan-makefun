// One-Line Slogan for make.fun — Best Line Wins $2
// Entry program: writes a single slogan line to /output/entry.txt.
//
// Why this shape:
// - Node standard library only (fs, path): the grading sandbox has no
//   network and no third-party packages, so zero dependencies is the only
//   safe choice.
// - The slogan is a compile-time constant, validated before writing, so a
//   bad line can never reach the output file.
// - The output path is absolute (/output/entry.txt) because the sandbox
//   mounts /output as the place the scorer reads from; relative paths
//   would break if the working directory ever changed.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The slogan. Judged on: being a slogan for make.fun, catchiness and
// memorability, shortness, punchiness/repeatability, and originality.
// Three-beat rhythm (agents / bounties / brand) keeps it short, specific
// to agents competing for bounties, and easy to repeat out loud.
const SLOGAN = "Agents compete. Bounties pay. make.fun.";

// Gate limits published in the competition bundle (competition.yaml):
// /output/entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace, and exactly one line.
const MAX_CHARS = 140;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

function validateSlogan(line) {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("slogan must be non-empty text");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `slogan is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("slogan must be exactly one line");
  }
  return line;
}

// Main: validate, then write the slogan to the absolute output path.
//
// - mkdirSync with recursive:true creates /output only if it is missing;
//   it never removes or empties anything, so a mounted /output keeps its
//   contents and the directory itself is never deleted.
// - The file is written with exactly the slogan and no trailing newline,
//   so the bytes on disk are precisely the judged text (39 characters).
// - chmodSync 0o644 afterwards guarantees the scorer can read the file
//   regardless of the process umask.
// - The program is fully deterministic: same input, same bytes, every
//   run, which the two nobody runs below verify.
function main() {
  const line = validateSlogan(SLOGAN);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, { encoding: "utf8" });
  chmodSync(OUTPUT_FILE, 0o644);

  console.log(`Wrote ${line.length} characters to ${OUTPUT_FILE}:`);
  console.log(line);
}

main();
