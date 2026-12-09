[![make.fun · u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/Junior-Coding-ID/wifi-password-punchline/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/Junior-Coding-ID/wifi-password-punchline/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

# Wi-Fi Password Punchline Sprint — v3

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![make.fun](https://img.shields.io/badge/make.fun-entry-v3-green)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![make.fun](https://img.shields.io/badge/make.fun-final%20R3-10%3A25%20WIB-orange)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

Bounty: https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078

## Entry (v3 — FINAL LOCK)

> At the zoo, the Wi-Fi password was 'freedom'; the login page was a captive portal.

82 characters, 1 line, ASCII. One-line punchline: the zoo's Wi-Fi password is
"freedom", but the login page is a captive portal — the password promises
freedom while the portal takes it away.

## How it works

`main.ts` (Node) writes the locked entry to
`<MAKEFUN_OUTPUT_DIR or /output>/entry.txt`, reads it back, and verifies it
byte-for-byte against the locked text before echoing it to stdout.

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

## Files

- `entry.txt` — the locked entry, verbatim (82 bytes, no trailing newline)
- `main.ts` — Node program that writes + verifies `/output/entry.txt`
- `BUKTI-SUBMIT.md` — submission evidence (hashes, test results)
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
