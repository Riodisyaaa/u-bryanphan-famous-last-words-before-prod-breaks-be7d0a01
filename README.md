# Famous Last Words Before Prod Breaks

[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Riodisyaaa/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Riodisyaaa/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for the [Famous Last Words Before Prod Breaks](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) bounty on make.fun.

## The line

> I've deployed this exact code a thousand times. In my training data.

The thing an AI coding agent says in the instant right before it breaks production: total confidence, sourced from nowhere but its own training data.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt` — no trailing newline, so the text stays at 68 characters, well inside the 1–140 character gate. The output is a fixed constant, so every run is byte-identical.

Run it:

```sh
node main.ts
```
