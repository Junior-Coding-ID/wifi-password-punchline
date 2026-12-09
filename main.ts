// Wi-Fi Password Punchline Sprint — entry writer (Node, no dependencies).
// Writes the single-line entry to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Changed my Wi-Fi password at 12:00; at 12:01 my neighbor knocked asking for the new one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify the write landed byte-for-byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt mismatch after write");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
