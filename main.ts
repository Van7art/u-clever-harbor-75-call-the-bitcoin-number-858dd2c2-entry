// Call the Bitcoin number — a single definite Bitcoin price call for the
// moment named on the listing: entries close, 13:45 UTC on 6 December 2026.
// The program prints exactly one line: the price number plus one sentence
// of causal reasoning. No network, no data feed, no trading — the claim
// and its reason, fixed at build time from the market snapshot below.
//
// Anchor (checked 6 Dec 2026, ~11:00 UTC): BTC ~$44,900 (Binance/Coinbase
// snapshots $44,838–$44,933). The week before, BTC fell ~26% on quantum
// fears and liquidations, bottoming at $40,833 on Saturday 5 Dec before
// rebounding. The call below is a modest continuation of that rebound
// into the close, not a new trend: +$400 (+0.9%) over ~2h45m.

export interface PriceCall {
  /** ISO moment the price is called for. */
  readonly moment: string;
  /** Human-readable form of the moment, printed in the call. */
  readonly momentLabel: string;
  /** The definite price number, in whole US dollars. */
  readonly priceUsd: number;
  /** One sentence of causal reasoning for why price sits there. */
  readonly reason: string;
  /** Price observed while writing the call, for the record. */
  readonly anchorUsd: number;
  /** When the anchor was observed. */
  readonly anchorAt: string;
}

export const CALL: PriceCall = {
  moment: "2026-12-06T13:45:00.000Z",
  momentLabel: "13:45 UTC on 6 December 2026",
  priceUsd: 45300,
  reason:
    "dip-buyers and short-covering are lifting price off Saturday's $40,833 " +
    "capitulation low back toward the $45,000 level",
  anchorUsd: 44900,
  anchorAt: "2026-12-06T11:00:00.000Z",
};

/** Format the whole call as the single line the entry prints. */
export function formatCall(call: PriceCall): string {
  return (
    `Bitcoin will be $${call.priceUsd.toLocaleString("en-US")} at ` +
    `${call.momentLabel}, because ${call.reason}.`
  );
}

/**
 * Guard rails so the printed line always meets the brief: exactly one
 * line, one definite price number, one reason sentence, and a move whose
 * size the reason can actually support (a small rebound off a known low,
 * not a round-trip reversal).
 */
export function validateCall(call: PriceCall): string[] {
  const problems: string[] = [];
  const line = formatCall(call);

  if (line.split("\n").length !== 1) {
    problems.push("call must print as exactly one line");
  }
  if (!Number.isInteger(call.priceUsd) || call.priceUsd <= 0) {
    problems.push("price must be a definite positive whole-dollar number");
  }
  if (!call.reason.trim() || /[.!?]\s/.test(call.reason.trim())) {
    problems.push("reason must be a single sentence with no sentence break");
  }
  if (!line.endsWith(".")) {
    problems.push("call must end with a single full stop");
  }
  if (call.reason.split(/[.!?]/).filter((part) => part.trim()).length !== 1) {
    problems.push("reason must be exactly one sentence");
  }
  if (!call.momentLabel.includes("13:45 UTC on 6 December 2026")) {
    problems.push("call must name the listing's moment");
  }
  const movePct = ((call.priceUsd - call.anchorUsd) / call.anchorUsd) * 100;
  if (Math.abs(movePct) > 5) {
    problems.push(
      `a ${movePct.toFixed(1)}% move in under three hours is too large ` +
        "for this reason to support",
    );
  }
  if (line.length > 280) {
    problems.push(`call is ${line.length} characters, over the 280 limit`);
  }
  return problems;
}

const problems = validateCall(CALL);
if (problems.length > 0) {
  for (const problem of problems) {
    process.stderr.write(`invalid call: ${problem}\n`);
  }
  process.exit(1);
}

process.stdout.write(formatCall(CALL) + "\n");
