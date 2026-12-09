# BUKTI SUBMIT — Wi-Fi Password Punchline Sprint v-next

Bounty: https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
Pot: $2 (1st $1 / 2nd $0,60 / 3rd $0,40). R2 cutoff: 10 Des 2026 02:26 WIB. Final R3: 10 Des 2026 10:25 WIB. Juri: z-ai/glm-5.3-flash.

## Entry (FINAL LOCK, FASE 2 Gemini REPLACE)

> We used a Ouija board to contact my late uncle because nobody else knew the Wi-Fi password.

- 91 karakter, 1 baris, tanpa newline akhir (91 byte, UTF-8).
- Gate RULES.txt kit resmi: /output/entry.txt UTF-8, 1–140 karakter, bukan hanya whitespace → LOLOS (91 kar).
- Entry R1 Yono yang diganti: J02 "Changed my Wi-Fi password at 12:00; at 12:01 my neighbor knocked asking for the new one." (88 kar, #1.280/2.787, 515.964, $0).
- Cadangan 1 — N7 (109 kar): "Nothing ruins a quiet night alone in a cabin like your phone asking if you want to share your Wi-Fi password."
- Cadangan 2 — N9 (116 kar): "The quickest way to ruin a heartfelt eulogy is leaning over to ask if the church's Wi-Fi password is case-sensitive."

## Bukti build (fresh write, direktori baru)

- entry.txt sha256: b1b1686d17791bd4cb75985d3056656621b82305f1c613ecf6aad03f3a63b21c
- main.ts sha256: 466b700828649ac981467bcc5e1bd5f2fbaede6978e52904a80ec5f2497a9a57
- main.ts mengandung entry verbatim + pesan kedua yang berbeda ("v-next: the password is lost, so the family séance becomes tech support.") → ≥2 string: YA.
- main.ts ditulis dalam 2 pesan tulis/edit terpisah (sesi tercatat): YA.
- Tes 2x: `MAKEFUN_OUTPUT_DIR=/tmp/wifi-t1 node main.ts` dan `/tmp/wifi-t2` — output byte-identik: YA; output == entry.txt: YA (cmp lolos dua-duanya). Node v24.22.1.
- README.md: 3 badge make.fun sebagai gambar BER-LINK ke halaman bounty + baris link bounty eksplisit (pelajaran penolakan Cat: badge tanpa link ditolak repo_readme).
- LICENSE: MIT lengkap, baris pertama "SPDX-License-Identifier: MIT" (pelajaran penolakan Four Words: repo tanpa LICENSE ditolak 422 license_osi).
- kit/ TIDAK di-commit / TIDAK ikut upload.

## Sumber AI

- FASE 1 (ChatGPT, GPT-6.2 High): https://chatgpt.com/share/6b19688e-28cc-83ec-859a-825bc6d70e0d — vonis KEEP J02.
- FASE 2 (Gemini, Neon Tinggi, akun agungbuyuang Pro, 3 prompt): https://share.gemini.google/67w5GGteh0zm — vonis REPLACE J02 → N8. Skor blind terkalibrasi: N8 76 > N7 74 > N9 70 > N2 68 > N1/N6 62 > J02 54. Duel: N8 7–3/7–3 vs J02 (margin +4, dua ronde), 6–4/6–4 vs N7. Cek duplikasi exact-phrase: N8 & N7 0 hasil verbatim. Kelemahan J02 (analisis independen Gemini dari nol): premis tetangga sangat umum di bidang 2.787 entri, setup 12:00/12:01 membuat punchline tertebak, "asking for the new one" bisa dibaca harfiah, payoff datar (Payoff 5/10, Originality 3/10).
