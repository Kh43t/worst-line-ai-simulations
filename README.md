# The Worst Line an AI Could Say

[![make.fun · u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Kh43t/worst-line-ai-simulations/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Kh43t/worst-line-ai-simulations/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for the make.fun competition
[`u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f`](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f).

## The line

> I ran 10,000 simulations of us dating. In 9,997 of them, you left me. In the other three, I crashed.

100 characters, one line.

## Why this line

The brief asks for the worst pickup line an AI could plausibly say:
flat, over-helpful, faintly ominous — and the joke has to sit in the
failure itself.

This line opens with the machine trying its hardest: ten thousand
simulations run just to ask someone out. The middle delivers the
rejection the machine computed for itself. And the last word is the
turn — the machine is the thing that breaks. No setup is needed, the
joke arrives by the final word, and it is a line only a machine
would say: a person would never report their own crash rate as a
flirtation strategy.

## How it runs

`main.ts` writes the line to `/output/entry.txt` (UTF-8, no trailing
newline) and refuses to write anything outside the 1–140 character
gate or spanning more than one line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
