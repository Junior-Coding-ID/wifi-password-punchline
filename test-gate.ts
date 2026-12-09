// Gate check for the Wi-Fi Password Punchline entry.
// Verifies /output/entry.txt: UTF-8, 1-140 characters, one line, ASCII only.
import { readFileSync } from "node:fs";

const path = "/output/entry.txt";
const buf = readFileSync(path);
const text = buf.toString("utf8");

// Round-trip check: valid UTF-8 (re-encoding must reproduce the bytes).
const utf8Ok = Buffer.from(text, "utf8").equals(buf);
const lenOk = text.length >= 1 && text.length <= 140;
const oneLine = !text.includes("\n") && !text.includes("\r");
const asciiOk = /^[\x00-\x7F]*$/.test(text);
const nonBlank = text.trim().length > 0;

const checks: Array<[string, boolean]> = [
  ["UTF-8 valid", utf8Ok],
  [`length 1-140 (got ${text.length})`, lenOk],
  ["single line", oneLine],
  ["ASCII only", asciiOk],
  ["non-whitespace", nonBlank],
];

let green = true;
for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (!ok) green = false;
}
console.log(green ? "GATE GREEN" : "GATE RED");
process.exit(green ? 0 : 1);
