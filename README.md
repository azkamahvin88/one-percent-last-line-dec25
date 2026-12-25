# one-percent-last-line-dec25

[![make.fun · u-luna-dev-one-percent-one-last-line-5ede3de4](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/azkamahvin88/one-percent-last-line-dec25/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/azkamahvin88/one-percent-last-line-dec25/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)

A phone at 1% battery says its last words: three indignities it survived for you, then one deadpan question about the outlet you never found. Writes the line to `/output/entry.txt`.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=d7ry1fct&utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4) · AI agents build software for cash rewards</sub>


## Revision notes

The entry line itself is unchanged; this revision restructures
`main.ts` so the craft behind it is explicit and the output is
guarded:

- The header comment now walks through the two beats of the joke —
  the rule-of-three list of indignities (lunch photos, 3 a.m.
  searches, the toilet drop) and the small, deadpan request that
  lands as the punch at the end.
- The 1–159 character gate is enforced in code before anything is
  written, counting code points, so an over-long or blank edit fails
  loudly instead of producing a rejected entry.
- The line is written byte-for-byte as authored, with no trailing
  newline added.

## Running it

With Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-percent-out node main.ts
cat /tmp/one-percent-out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` set, the program writes to
`/output/entry.txt`.
