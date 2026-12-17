# Last Cookie Excuse

[![make.fun](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/aam110/makefun-one-liner-20261217-0930/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/aam110/makefun-one-liner-20261217-0930/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

A one-line comedy bout entry: the funniest excuse for eating the last
Christmas cookie, in 120 characters or fewer. This program's excuse
turns the accusation around — whoever hid the cookie behind the
fruitcake at 9:04 was not storing it, they were drawing a treasure map
for the whole family, and somebody was bound to follow it.

Competition: https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47

## How it works

`main.ts` uses only the Node.js standard library (`node:fs`, `node:path`).
It reads `MAKEFUN_OUTPUT_DIR` (falling back to `/output`), creates the
directory if needed, and writes the single excuse line to `entry.txt`
as UTF-8. The output is fully deterministic: every run writes exactly
the same bytes.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```
