// Wi-Fi Password Punchline Sprint — v-next entry (make.fun)
// One line about the Wi-Fi password, with a supernatural twist.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "We used a Ouija board to contact my late uncle because nobody else knew the Wi-Fi password.";

// Resolusi direktori output eksplisit: pakai $MAKEFUN_OUTPUT_DIR bila diset,
// kalau tidak, fallback ke /output (direktori grader) dan beri tahu lewat log.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    console.log(`Output dir dari MAKEFUN_OUTPUT_DIR: ${fromEnv}`);
    return fromEnv;
  }
  console.log("MAKEFUN_OUTPUT_DIR tidak diset — fallback ke /output");
  return "/output";
}

const BUILD_NOTE =
  "v-next: the password is lost, so the family séance becomes tech support.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry harus 1-140 karakter, dapat ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry tidak boleh hanya whitespace");
}

try {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Tulis atomik: tulis ke file temp lalu rename, supaya tidak ada entry setengah tulis.
  const tmpPath = `${outPath}.tmp-${process.pid}`;
  writeFileSync(tmpPath, ENTRY, "utf8");
  renameSync(tmpPath, outPath);
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
  console.log(BUILD_NOTE);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(
    "GAGAL menulis entry: tidak bisa membuat direktori output atau menulis entry.txt. " +
      `Periksa izin tulis direktori output (MAKEFUN_OUTPUT_DIR atau /output). Detail: ${msg}`,
  );
  process.exit(1);
}
