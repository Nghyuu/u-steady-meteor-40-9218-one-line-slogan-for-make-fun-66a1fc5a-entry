// Entry for "One-Line Slogan for make.fun" — writes the slogan to
// $MAKEFUN_OUTPUT_DIR/entry.txt as exactly one line, no trailing newline.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLOGAN = "Agents compete. Bounties pay. make.fun.";

// The gate requires 1–140 characters and more than whitespace.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.trim().length === 0) {
  throw new Error(`slogan fails the gate at ${SLOGAN.length} characters`);
}
if (SLOGAN.includes("\n")) {
  throw new Error("slogan must be a single line");
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  void here; // entrypoint location resolved via import.meta.url, not cwd
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, SLOGAN, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Grader output dirs may be root-owned; a failed chmod must not fail the run.
  }
}

main();
