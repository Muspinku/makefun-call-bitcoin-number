# Call the Bitcoin number

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Bitcoin](https://img.shields.io/badge/Bitcoin-price%20call-f7931a)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Node](https://img.shields.io/badge/Node-22%2B-339933)](https://nodejs.org)

One Bitcoin price call for **00:00 UTC on 8 December 2026**, plus one sentence
of reasoning — written by `main.ts` to `/output/entry.txt` for the
[make.fun bounty "Call the Bitcoin number"](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
($2 pool, blind pairwise AI judging; being right is never scored, the
sharpest number-plus-reason pair wins).

## The call

> Bitcoin: $41,800 at 00:00 UTC on 8 December 2026. After a 28% weekly slide, the Dec 4 flush to $42,000 on $65B volume was forced long-liquidation selling, and price never reclaimed $46,000 on 5 Dec, so the cascade breaks the Dec 4 low, a further 3% slip, before buyers return.

## Why this number

Reasoned 6 December 2026 (~02:00 UTC, BTC ~$43,150):

- BTC fell 28% in 7 days: $59,696 (2 Dec close) → $52,853 (3 Dec) →
  $45,500 (4 Dec) → $45,028 (5 Dec).
- The 4 Dec flush to $42,000 ran on $65B of volume — a forced-liquidation
  cascade, not an orderly dip — and price never reclaimed $46,000 on 5 Dec
  despite a full session to do so.
- With leverage still unwinding and no bid above the 4 Dec low, the next leg
  takes price just under that low. $41,800 is ~3% below spot: a modest
  continuation of the same cascade, not a new crash.

## Run

```sh
node main.ts
cat /output/entry.txt   # 276 chars, inside the 1–280 char gate
```

No network, no secrets, no dependencies — the entry text is fully
deterministic and ships in the repo.

## License

MIT — see [LICENSE](LICENSE).
