// Loading-screen tip for real life: a small nudge about the laundry chair.
// Writes the one-line tip to entry.txt in the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIP =
  "Tip: Your laundry chair isn't storage; it's a progress bar frozen at 97% since Tuesday, and it's not finishing itself.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

/**
 * Guards the tip's shape so a future edit can't quietly break the format:
 * short enough to read at a glance, addressed to the reader, and properly
 * terminated like a real loading-screen line.
 */
function validateTip(tip: string): void {
  if (!tip.trim()) {
    throw new Error("Tip must not be empty.");
  }

  if (tip.length > MAX_CHARS) {
    throw new Error(
      `Tip is ${tip.length} characters; the limit is ${MAX_CHARS}.`,
    );
  }

  const words = tip.trim().split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`Tip is ${words.length} words; the limit is ${MAX_WORDS}.`);
  }

  if (!/\byou(r|rs|self)?\b/i.test(tip)) {
    throw new Error("Tip must speak to the reader directly (you/your).");
  }

  if (!tip.endsWith(".")) {
    throw new Error("Tip must end with a period.");
  }
}

/** Where the entry file belongs: the runner's output dir, else /output. */
function outputDirs(): string[] {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const dirs = ["/output"];
  if (fromEnv) {
    dirs.unshift(fromEnv);
  }
  return [...new Set(dirs)];
}

function main(): void {
  validateTip(TIP);

  for (const dir of outputDirs()) {
    mkdirSync(dir, { recursive: true });
    const target = join(dir, "entry.txt");
    writeFileSync(target, `${TIP}\n`, "utf8");
    console.log(`Wrote tip to ${target}`);
  }

  console.log(TIP);
}

main();
