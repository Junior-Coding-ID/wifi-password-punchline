# BUKTI SUBMIT — Wi-Fi Password Punchline Sprint v3

- **Bounty:** https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
- **Final R3:** 10:25 WIB, 10 Des 2026
- **Hadiah top 3:** $1 / $0,60 / $0,40
- **Juri:** z-ai/glm-5.3-flash
- **Repo tujuan:** https://github.com/Junior-Coding-ID/wifi-password-punchline (sudah ada — reuse; push oleh parent via browser)

## FINAL LOCK v3 (verbatim)

> At the zoo, the Wi-Fi password was 'freedom'; the login page was a captive portal.

- **Jumlah karakter (dihitung sendiri, Python):** 82 karakter, 82 byte, 1 baris, 0 newline, tanpa BOM, ASCII murni.
- **Cadangan (referensi saja, JANGAN dipakai sebagai entry):**
  - C8 (72 kar): "I reset the Wi-Fi password; my smart fridge demanded proof I lived here."
  - C9-R (101 kar): "The baby monitor's Wi-Fi password was 'sleepingthroughthenight'; its sleep log flagged it as fiction."

## Hash (sha256)

- `entry.txt`: `e5499bef82ec354fcfede9c0b5933ccc486a56385fec9262ebe162508f6891f5`
- `main.ts`: `855131340402c44fa91761bc4178f29b61e294a89778887328bbd726e67e9a40`

## Hasil tes (2x run, Node v24.22.1)

| Run | MAKEFUN_OUTPUT_DIR | sha256 output | vs entry.txt |
|-----|--------------------|---------------|--------------|
| 1 | /tmp/wifi-v3-out1 | e5499bef82ec354fcfede9c0b5933ccc486a56385fec9262ebe162508f6891f5 | IDENTIK (cmp) |
| 2 | /tmp/wifi-v3-out2 | e5499bef82ec354fcfede9c0b5933ccc486a56385fec9262ebe162508f6891f5 | IDENTIK (cmp) |

- Output run 1 vs run 2: **IDENTIK (cmp)**.
- Kedua output 82 byte, sama persis dengan `entry.txt`.
- `main.ts` menulis ke file (mkdirSync rekursif + writeFileSync), baca-balik dan
  verifikasi byte-for-byte di dalam program, lalu echo ke stdout — BUKAN stdout-only.
- Gerbang kritis terpenuhi: program menulis `/output/entry.txt` (atau
  `$MAKEFUN_OUTPUT_DIR/entry.txt` bila env diset).

## Build

- Dir baru: `~/workspace/bounty-03h30-10des/wifi-v3-build/` (fresh write, ≥2 pesan tulis/edit; tidak menyalin dari build lama).
- Git: init + commit lokal (pesan commit jelas). Belum push — push oleh parent via browser.
