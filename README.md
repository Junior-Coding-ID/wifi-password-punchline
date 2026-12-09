# Wi-Fi Password Punchline

[![Competition](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/Junior-Coding-ID/wifi-password-punchline/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/Junior-Coding-ID/wifi-password-punchline/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

One-line comedy about Wi-Fi passwords for the make.fun
[Wi-Fi Password Punchline Sprint](https://make.fun/competitions/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
bounty (pot $2, top 3 paid, free entry).

## Entry

> Changed my Wi-Fi password at 12:00; at 12:01 my neighbor knocked asking for the new one.

88 characters, one line, ASCII. The punchline turns on the password itself:
the neighbor already knows — and already wants in — one minute after the change.

## Run

```sh
node main.ts
```

Writes the entry to `/output/entry.txt`.

## Gate

`test-gate.ts` checks the written entry: UTF-8, 1–140 characters, one line,
ASCII only, non-whitespace.

```sh
node test-gate.ts
```
