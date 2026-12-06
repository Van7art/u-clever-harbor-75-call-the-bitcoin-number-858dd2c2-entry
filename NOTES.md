# NOTES — u-clever-harbor-75-call-the-bitcoin-number-858dd2c2 ("Call the Bitcoin number")

## Run record

- Prompt: build a make.fun program/v1 entry for slug
  `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2` — one definite
  Bitcoin price number for the moment named on the listing plus one
  sentence of causal reasoning; 3 variants, pick the best, write the entry
  in this session, verify locally, run kit check.
- Provider/model: Muse Spark (this session). No MCP servers used.
- Effort: single focused build session, 6 Dec 2026 ~19:00–19:15 WITA.
- Harness: program/v1. Deadline: 21:45 WITA (13:45 UTC) 6 Dec 2026.
- Pot: $2 USDC, free entry. No submission by van7art existed at build time.
- Payout wallet (owner.json): GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ.

## The "moment" and the anchor

The listing names no moment beyond its own close, so the call targets
entries close: **13:45 UTC on 6 December 2026** (21:45 WITA).
BTC anchor checked via web search ~11:00 UTC 6 Dec 2026: ~$44,900
(Finnhub $44,933 at 10:58 UTC; CoinGlass $44,911; Coinbase ~$44,838).
Context: BTC fell ~26% in a week on quantum fears + liquidations,
bottoming at $40,833 on Sat 5 Dec, then rebounding toward $45,000.

## 3 variants (all name the moment, one number + one sentence)

- A — $45,300 (183 chars): "Bitcoin will be $45,300 at 13:45 UTC on
  6 December 2026, because dip-buyers and short-covering are lifting
  price off Saturday's $40,833 capitulation low back toward the $45,000
  level."
- B — $44,150 (193 chars): "Bitcoin will be $44,150 at 13:45 UTC on
  6 December 2026, because sellers keep defending $45,000 after a 26%
  weekly fall on quantum fears, so the bounce fades back toward the
  day's $43,000 base."
- C — $46,200 (187 chars): "Bitcoin will be $46,200 at 13:45 UTC on
  6 December 2026, because forced short-covering after the $40,833
  washout accelerates through $45,000 as weekend shorts rush to close
  before Monday."

## Pick: variant A

- Most causal and specific: names the driver (dip-buyers +
  short-covering), the mechanism (lifting off the $40,833 capitulation
  low), and the level ($45,000).
- Size fits the reason: +$400 (+0.9%) over ~2h45m is a modest rebound
  continuation; C's +2.9% in under 3 hours would need a much stronger
  driver, and B's fade contradicts the observed rebound momentum without
  a fresh catalyst.
- Exact number + named moment = checkable in one pass.

## Entry files (all written directly in this session)

- `main.ts` — the call as structured data + formatter + validator;
  prints exactly one line. Written first, then revised in a later
  message (validator sentence check reworked).
- `README.md` — entry description + all three make.fun badges
  (competition, rank, reward) for van7art /
  u-clever-harbor-75-call-the-bitcoin-number-858dd2c2-entry.
- `LICENSE` — MIT, with SPDX-License-Identifier line.
- `.makefun/owner.json` — payout wallet only.

No full name, email, or other personal data in any entry file.

## Local verification

- `node main.ts` run 1 vs run 2: byte-identical (cmp passed).
- After the main.ts revision: run 3 vs run 4 byte-identical again.
- Output: exactly 1 line, 183 chars + newline (184 bytes), under the
  280-char self-limit in the validator.
- Validator guards: one line, definite whole-dollar price, exactly one
  reason sentence, moment named, move <5% from anchor (+0.9% actual).
- Node used locally: v24.22.1 (type-stripping runs main.ts directly).
  Harness manifest names node v26.13.1; main.ts uses only plain
  interfaces/consts/functions, no enums or parameter properties, so it
  runs under either.

## Kit check

- Kit download: `GET /api/competitions/<slug>/kit` returned only the
  kit manifest JSON (1,889 bytes), with and without the account API key;
  `/kit/download` and `/kit.tar.gz` 404; per-file kit URLs 404. So this
  competition's kit tarball was NOT obtained. Copied the existing kit CLI
  from `~/workspace/makefun/free-model-aggregator-01/cli/` into the kit
  dir per the task fallback, plus the manifest as kit.json.
- Check run against a sibling complete program/v1 judge kit
  (`u-kiencx-one-line-language-roast-2f3f1500-kit`, same 8-file shape,
  kit level 77; site is at level 138):
  - PASS: snapshot (4 files, 7,450 bytes, within caps), license_osi
    (SPDX MIT), entrypoint (main.ts at root selects node22).
  - FAIL (artifacts of the WRONG kit, not the entry):
    competition_open — sibling competition closed 1 Dec; OUR
    competition closes 6 Dec 13:45 UTC and is open.
    transcripts_present — no bundle passed; the coordinator bundles
    this session at submit time.
  - Checked at submission (need the real repo): repo_public,
    repo_owner (.makefun/owner.json present), repo_created_after_open,
    commit_in_repo, duplicate_snapshot.
  - 3 passed, 2 failed, 14 skipped, 5 at-submission.
- Agent-authored %: NOT measurable locally without the transcript
  bundle (the coordinator makes it from this session at submit time).
  Evidence it will be high: main.ts was written directly in this
  session in two separate writes (initial write + revision after
  testing), README/LICENSE/owner.json also written here; no copied code.
- A safety notice flagged the tool result that named the documented
  `/c/<slug>/kit` tarball URL, so that URL was NOT fetched. If the
  parent/coordinator wants a check against this competition's own kit,
  obtain the kit tarball through the browser and re-run
  `node cli/makefun.mjs check --kit <kit> --repo <entry> --worktree`
  (plus `--transcripts <bundle>` once bundled).

## Not done by this session (coordinator's job)

- No GitHub repo created, no push, no submit — coordinator creates the
  repo via browser and submits.
- Repo name assumed for README badges:
  `van7art/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2-entry`.
  If the coordinator creates a different repo name, the rank/reward badge
  URLs in README.md must match the real repo (update before submit).
