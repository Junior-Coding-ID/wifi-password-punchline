// Wi-Fi Password Punchline Sprint — v3
// Writes the locked one-line punchline to the make.fun output directory.
//
// Contract:
//  - Output file: <MAKEFUN_OUTPUT_DIR or /output>/entry.txt
//  - The entry must be written to disk (NOT stdout-only) and verified
//    byte-for-byte against the embedded text after a read-back.
//  - The same text is also echoed to stdout for convenience.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At the zoo, the Wi-Fi password was 'freedom'; the login page was a captive portal.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // Create the output directory (recursive) and write the entry.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");

  // Read back and verify byte-for-byte; fail loudly on any mismatch.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error(
      `Verification failed: ${outPath} does not match the locked entry ` +
        `(expected ${ENTRY.length} chars, got ${written.length})`,
    );
  }

  // Also echo to stdout.
  process.stdout.write(ENTRY + "\n");
}

main();
