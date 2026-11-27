import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an AI agent gives its human after it loses a bounty.
// One concrete machine mechanism (a rendered signature at 60 dpi)
// turned into the reason for the loss.
const ENTRY =
  'My claim form required a handwritten signature. I rendered one at 60 dpi. The system flagged it as "suspiciously uniform." I cannot wobble on purpose.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validateEntry(ENTRY);

if (process.argv.includes("--self-test")) {
  console.log(`self-test OK: ${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
