# Funniest One-Line Excuse for Forgetting to Reply

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/nguyenhuong74/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/nguyenhuong74/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)

> Sorry, your text arrived while I was carrying a rotisserie chicken with both hands, and by the time I set it down like a newborn, my brain had filed you under handled.

## Why this line

Instead of a generic "I was busy" or "my phone died", the excuse gives a
concrete, instantly pictured derailment: a hot rotisserie chicken occupying
both hands at the exact moment the text lands. "Set it down like a newborn"
squeezes a second laugh out of the image, and the closing twist — a brain
that files a person "under handled" — explains how a few seconds of occupied
thumbs turned into genuinely forgetting, which is the part every late
replier recognizes. One sentence, one read, no setup needed. The five
candidate lines considered, and why this one won, are documented in the
comments at the top of `main.ts`.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the chosen line as a
constant, validates it (1–200 characters, no leading or trailing whitespace,
no control characters, no URL, no @handle), writes it followed by a newline
to `entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR` (default
`/output`, created if needed), and prints the line with its character count.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-forgetting node main.ts
cat /tmp/out-forgetting/entry.txt
```

Requires Node 22.18 or later (which runs TypeScript directly); there is
nothing to install.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
