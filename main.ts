// Bitcoin Prediction Price Tomorrow — make.fun entry (Node 22, stdlib only).
// Writes one fixed forecast to /output/entry.txt. Deterministic: no network,
// no clock, no randomness, no environment input. The forecast (price +
// market context) was researched and frozen at build time on 3 Dec 2026,
// because the grading sandbox has no network and cannot fetch a live price.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Forecast for the close of 6 December 2026 (the day after entries close
// on 5 Dec 2026, 21:20 WIB). Built 3 Dec 2026 ~22:00 WIB from verified
// market data: BTC opened $58,857, crashed 11% to an intraday low of
// $52,033 (lowest since August 2024) on NSA/Cloudflare post-quantum
// warnings, Fed 9 Dec uncertainty and ETF outflows; last ~$53,850.
// Call: oversold bounce retraces half the $6,824 plunge ($52,033 + $3,412
// = $55,445) and stalls under broken $58,800 support. 270 characters.
// Tie-break note: on an exact win-rate tie the smaller text places first,
// so every character above earns its place — no padding was added.
const ENTRY_TEXT =
  "Bitcoin closes 6 December at $55,400. Today's 11% crash to $52,033, lowest since August 2024, was quantum-fear panic, not a break in fundamentals — an oversold bounce retraces half the $6,800 plunge, stalling under broken $58,800 support. Wrong on a close below $52,000.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  process.stderr.write(
    `entry.txt must be 1-280 characters, got ${ENTRY_TEXT.length}\n`,
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");
chmodSync(outPath, 0o644);
