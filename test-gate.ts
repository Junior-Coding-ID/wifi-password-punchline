import { execSync } from "node:child_process";
import * as fs from "node:fs";
import * as crypto from "node:crypto";

const EXPECTED = "e5499bef82ec354fcfede9c0b5933ccc486a56385fec9262ebe162508f6891f5";
const dirs = ["/tmp/wifi-rw1", "/tmp/wifi-rw2"];
const shas: string[] = [];

for (const d of dirs) {
  execSync(`MAKEFUN_OUTPUT_DIR=${d} npx tsx main.ts`, { stdio: "inherit" });
  const buf = fs.readFileSync(`${d}/entry.txt`);
  if (buf.length !== 82) throw new Error(`length ${buf.length} !== 82`);
  const text = buf.toString("utf8");
  if (text.includes("\n")) throw new Error("line break found in entry");
  if (!/^[\x00-\x7F]*$/.test(text)) throw new Error("non-ASCII found in entry");
  shas.push(crypto.createHash("sha256").update(buf).digest("hex"));
}

if (shas[0] !== EXPECTED || shas[1] !== EXPECTED) {
  throw new Error(`sha mismatch: ${shas.join(", ")}`);
}
if (shas[0] !== shas[1]) throw new Error("runs differ");
console.log("GATE PASS");
