// Funniest Loading Screen Tip for Real Life Wins
// One tip, written to entry.txt in the grader's output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: Your laundry chair isn't storage; it's a progress bar frozen at 97% since Tuesday, and it's not finishing itself.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  const words = countWords(text);
  const chars = text.length;

  if (chars < 1 || chars > 160) {
    throw new Error(`Tip must be 1-160 characters, got ${chars}.`);
  }
  if (words > 25) {
    throw new Error(`Tip must be at most 25 words, got ${words}.`);
  }
  if (!/\byou(r)?\b/i.test(text)) {
    throw new Error("Tip must speak to the player in the second person.");
  }
  if (!text.endsWith(".")) {
    throw new Error("Tip must be a single sentence ending in a period.");
  }
}

function candidateDirs(): string[] {
  const dirs: string[] = [];
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    dirs.push(fromEnv);
  }
  if (!dirs.includes("/output")) {
    dirs.push("/output");
  }
  return dirs;
}

function writeTip(): string[] {
  validate(tip);
  const written: string[] = [];
  const failures: string[] = [];

  for (const dir of candidateDirs()) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, tip + "\n", "utf8");
      written.push(target);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      failures.push(`${dir}: ${message}`);
    }
  }

  if (written.length === 0) {
    throw new Error(`Could not write entry.txt anywhere. ${failures.join(" | ")}`);
  }
  return written;
}

const written = writeTip();
console.log(tip);
console.log(`Words: ${countWords(tip)} | Characters: ${tip.length}`);
for (const target of written) {
  console.log(`Wrote ${target}`);
}
