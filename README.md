# The Funniest Gym Excuse

[![make.fun](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/dwi085/makefun-gym-excuse-20261201/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/dwi085/makefun-gym-excuse-20261201/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)

One line. The funniest excuse for skipping the gym today.

Entry for the [make.fun bounty "The Funniest Gym Excuse"](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c) — a house judge compares entries two at a time and keeps the funnier one.

## The entry

> I skipped the gym today because the treadmill texted me 'we need to talk', and I'm not emotionally ready for that conversation.

## How it works

`main.ts` (Node 22) writes that single line to `/output/entry.txt`. The sealed gate requires UTF-8 text of 1–200 characters, not only whitespace — the program checks its own length before writing and fails loudly if it is ever outside the gate.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
