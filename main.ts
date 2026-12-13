import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// One line only: a deadpan, specific, absurd excuse for being late.
// Tightened in revision: cut the leftover explanation, let the expired
// yogurt demand the apology itself so the punchline lands sooner.
const LINE =
  "Sorry I'm late — my fridge staged an intervention; the expired yogurt demanded an apology.";

function main(): void {
  const line = LINE.trim();

  if (line.length < 1 || line.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${line}\n`, "utf8");
}

main();
