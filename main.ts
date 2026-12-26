// One Line You Say to Your Alarm Clock (make.fun entry).
// The bargain: one exact snooze (nine minutes) paid for with specific
// morning sacrifices, and the debt quietly handed to tomorrow-me.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Nine more minutes and I'll skip the shower, eat toast in the car, and let tomorrow-me wake up early for both of us.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
