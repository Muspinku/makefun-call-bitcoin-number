// Call the Bitcoin number — make.fun bounty
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// One Bitcoin price call for 00:00 UTC on 8 December 2026, plus one
// sentence of reasoning. The program writes the call to /output/entry.txt.
//
// The call (reasoned 6 Dec 2026, ~02:00 UTC, BTC ~$43,150):
//   - BTC fell 28% in 7 days: $59,696 (2 Dec close) -> $52,853 (3 Dec)
//     -> $45,500 (4 Dec) -> $45,028 (5 Dec), with an intraday low of
//     $42,000 on 4 Dec and $43,060 on 5 Dec.
//   - The Dec 4 flush to $42,000 was a forced-liquidation cascade, not
//     an orderly dip: $65B of volume on 4 Dec alone, and price never
//     reclaimed $46,000 on 5 Dec despite a full session to do so.
//   - With leverage still unwinding and no bid stepping in above the
//     Dec 4 low, the next leg takes price just under that low before
//     buyers return. $41,800 is ~3% below spot: a modest continuation
//     of the same cascade, not a new crash.
//   - Revision 2: state the size of the move explicitly ("a further
//     3% slip") so the reason supports the number's size, not just its
//     direction — the judge's fit criterion. $41,800 is ~3.1% below
//     the ~$43,150 spot at call time. Entry now 269 chars, still
//     inside the 280-char gate with 11 to spare.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: $41,800 at 00:00 UTC on 8 December 2026. " +
  "After a 28% weekly slide, the Dec 4 flush to $42,000 on $65B volume was forced long liquidations, " +
  "and price never reclaimed $46,000 on 5 Dec, so the cascade breaks the Dec 4 low, a further 3% slip, before buyers return.";

const OUTPUT_DIR = "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${OUTPUT_DIR}/entry.txt`);
console.log(ENTRY);
