// Bitcoin Prediction Price Tomorrow
// Entry program (program/v1): writes one forecast to /output/entry.txt.
// The text must be UTF-8, 1-280 chars, naming one specific Bitcoin price
// in USD for the close of Sunday 6 December 2026 (the day after entries
// close) plus a sentence or two of reasoning.
//
// The call: Bitcoin closes Sunday 6 December 2026 at $54,850.
// Context as of 3 Dec 2026 ~15:20 UTC: BTC crashed ~11% in a day to an
// intraday low near $52,900 (from ~$59,400), its lowest since August 2024,
// on panic over US quantum-cryptography warnings hitting a market already
// in extreme fear, with the Fed's 9 December rate decision unresolved.
// A fear-driven flush, not a fundamentals break: sellers exhaust into the
// weekend, dip buyers step in at the two-year low, and the bounce stalls
// under $56,000 with the Fed decision ahead.
import { writeFileSync, mkdirSync } from "node:fs";

// Revision: the first draft said sellers "exhaust" and buyers "step in"
// without tying either claim to the $54,850 number. Revised so the
// reasoning leads to the number: $54,850 is a 3.7% recovery from the
// $52,900 flush low — a partial retracement of the panic drop, capped
// under $56,000 by the unresolved Fed decision. Same price, tighter case.
const ENTRY =
  "Bitcoin closes Sunday 6 December 2026 at $54,850. The 3 December flush to $52,900 was panic over quantum-security headlines, not fundamentals — a 3.7% recovery from the low as dip buyers step in, stalling under $56,000 with the Fed decision ahead.";

if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-280 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
