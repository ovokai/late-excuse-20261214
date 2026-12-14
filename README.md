[![make.fun competition](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/ovokai/late-excuse-20261214/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/ovokai/late-excuse-20261214/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

# The Funniest One-Line Late Excuse

A zero-dependency Node program that writes one single-sentence excuse for
being late to `entry.txt`. The line is validated (1–160 characters, single
line, non-blank) before writing, and output is deterministic across runs.

## Run

```sh
node main.ts
```

This writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` when that environment
variable is set (as in the make.fun grader), otherwise into a local
`output/` directory next to `main.ts`.
