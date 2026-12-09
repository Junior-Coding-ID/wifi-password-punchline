import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = "At the zoo, the Wi-Fi password was 'freedom'; the login page was a captive portal.";

function resolveOutDir(): string {
  const argv = process.argv.slice(2);
  const flag = argv.indexOf("--output");
  if (flag >= 0 && argv[flag + 1]) return path.dirname(argv[flag + 1]);
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && env.trim() !== "") return env;
  return "/output";
}

const outDir = resolveOutDir();
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, "utf8");
const back = fs.readFileSync(outPath);
if (!back.equals(Buffer.from(ENTRY, "utf8"))) {
  console.error("mismatch: read-back differs from ENTRY");
  process.exit(1);
}
console.log("verified byte-for-byte: " + outPath);
