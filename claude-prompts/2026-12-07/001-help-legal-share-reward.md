# Share reward — Help article "Share Daili, get Plus" + Terms + Privacy (#571)

> Website part of run `Family Planner/runs/2026-12-07-share-reward.run` (sub chat 32.3 of main chat 32).
> Plan: `~/development/flutter_projects/familyplanner/familyplanner-app/claude-prompts/SHARE-REWARD-PLAN.md`
> (v1.0, approved 2026-12-03) — read "Decisions" (D1–D13), "Prompts-chat choices" and "Wire contract" W2, W5,
> W8, W9. Words the app uses: `~/development/flutter_projects/familyplanner/design-handovers/2026-12-03-share-reward-RESULT.md`
> ("Item 1", "Item 2", "Switch off").

## Goal

Daili gets a share reward: a person shares a gift link or code; a friend who STARTS A NEW FAMILY with it and
uses Daili on 3 different days within 14 days counts; then the friend's new family gets 1 month Daili Plus and
the sharing family gets 1 month Daili Plus too — or +50 AI actions when it already has Plus. The Help center,
the Terms of Use and the Privacy Policy must say so truthfully. The help article stays hidden until the app
version with the feature is live (`since: 1.19.0`); the legal lines go live with the next website deploy.

## The rules the texts must say (Ammar's decisions)

- Who counts: a friend who creates a NEW family with your link or code (in the app when starting a family, or
  on the share page within 7 days of creating it) and uses Daili on 3 different days within 14 days. Joining
  your own family, or a second family you made yourself, never counts; a friend's account must be new.
- What: the friend's new family gets 1 month (30 days) Daili Plus; the sharing family gets 1 month Daili Plus,
  or +50 AI actions if it already has Plus (paid or Founder). The +50 stay until used. Gift months add up
  (one after the other).
- Limit: at most 12 rewards per sharing family in any 12 months; friends still get their month.
- We may offer the friend's month only at some times (a server switch — D5): say "the friend's month may not be
  offered at all times; the share page shows what you get".
- A family on a gift month can still buy Plus at any time; a purchase starts at once, the gift days are not
  moved (D12).
- No money value, not exchangeable, no cash; we may end or change the program; rewards already given stay;
  abuse (fake accounts, families made only for the reward) → no reward, we may remove it.
- Never a reward for a rating or a review.
- Privacy: we store your share code, which new family used which code, the dates, and the state (waiting /
  counted / did not count). To check "3 days in 14" we use the day-of-use records we already keep (no new
  tracking). The sharer sees the friend's FIRST name and the state; the friend sees the sharer's FIRST name on
  the reward screen. The public gift page names nobody. Deleted with the account (the family keeps a reward it
  already got). Legal basis: providing the service you asked for (Art. 6(1)(b) GDPR).

## Scope

- In: `help/<25 locales>/account/share-gift.md` (new) · `legal/terms.*.html` + `legal/nutzungsbedingungen.de.html`
  (28 locales) · `legal/privacy.*.html` + `legal/datenschutz.de.html` (28) · `tools/check-legal.mjs` (a
  `GIFT_MUST_CONTAIN` constant) · `help/routes-allowlist.json` only if `check-help` needs it.
- Out: other articles (except a `related:` link in `help/<loc>/account/plus.md` to the new id — all 25), the
  blog, the home page.

## Requirements

1. **Help article** `account-share-gift`, topic `account`, title "Share Daili, get Plus", `routes:
   /settings/share` (the app route from app 2026-12-07/037 — it exists in `../familyplanner-app` by the time this
   runs), `tryIt: /settings/share`, `since: 1.19.0`, `updated: 2026-12-07`, `mediaPending: share page shot after
   the 1.19.0 release`, `order` after the Plus article, `related: account-plus`. Body ≤ 150 words (English),
   the same blocks in every language (`tools/help-lib.mjs` limits; ja/ko/zh/th caps): what you get; steps
   (Settings → the gift card at the top → Share link; the friend starts a new family and types the code; after
   3 days of use both get the month); "Got a gift code?" (when starting a family, or on the share page in the
   first 7 days); the limit; a link to the Terms anchor. Translations: real, informal register; "Daili Plus"
   never translated; only the allowed translation keys + `translatedFrom: 2026-12-07`.
2. **Terms** — in section 6 (Daili Plus), after "Founders": a paragraph `<p id="gift">` titled "Gifts for
   sharing Daili" with the rules above, in all 28 locales (English binding; German authoritative). Update the
   pages' "last updated" date to 2026-12-07 the way the 2026-12-03 change did.
3. **Privacy** — a new `<p id="gift">` near `id="web-plus"` with the privacy points above, all 28 locales.
4. **check-legal**: `GIFT_MUST_CONTAIN = { terms: ['id="gift"'], privacy: ['id="gift"'] }` wired like
   `WEB_PLUS_MUST_CONTAIN`.
5. Plain words; no "free trial"; no "free" next to a price; never mention ratings or reviews as a way to earn.

## Constraints

- There is no CLAUDE.md in this repo: follow `README.md` (help rules §"Help center", legal) and the commit /
  report rules the 2026-12-03/002 prompt used.
- Checks: `npm run build` (runs check-content, check-legal, check-help, the help tests …) and `npm test` — both
  green. Self-correct up to 2 tries.
- Do not invent legal facts beyond the rules above.

## Verify

- `npm run build && npm test`; `npm run check:help` lists the new article (hidden by `since` on the live
  version — say so in the report).

## Commit & push

- Conventional Commit, e.g. `docs(help): Share Daili, get Plus + Terms and Privacy gift lines (#571)`; body
  includes `Prompt: claude-prompts/2026-12-07/001-help-legal-share-reward.md`.
- **Push now** (pushing does not deploy; Ammar runs `./deploy.sh`).

## Report

- `claude-reports/2026-12-07/001-help-legal-share-reward.md` (file-write tool; `wc -c` non-zero): files
  changed (count), the English Terms + Privacy paragraphs in full, the English article, check results, SHA,
  push result. End with `Help impact: account-share-gift: new article (hidden until 1.19.0)`.
- Open items for the owner: `./deploy.sh` when the app 1.19.0 release is near (the Terms/Privacy lines may go
  live earlier — they describe the program).
