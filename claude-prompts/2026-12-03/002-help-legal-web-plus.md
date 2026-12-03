# Web subscription — Help + Terms + Privacy: Daili Plus can be bought on the web (#558, part 5)

> Part 5 of 5 of run `Family Planner/runs/2026-12-03-web-subscription.run` (sub chat 28.3 of main chat 28).
> Plan: `~/Herd/familyplanner-api/claude-prompts/WEB-SUBSCRIPTION-PLAN.md` (v1.0, approved 2026-12-03) — read
> "Decisions", "Design → Part 5" and "Facts". Design texts (the words the web app uses):
> `~/development/flutter_projects/familyplanner/design-handovers/2026-12-03-web-plus-box-RESULT.md`.

## Goal

From now on Daili Plus can be bought in two places: in the phone app (App Store / Google Play, as before) and in
the signed-in web app app.daili.app (payment by Stripe). The Help center, the Terms of Use and the Privacy Policy
must say so truthfully — who sells, the price incl. VAT, yearly renewal, how to cancel (web: Settings › Daili
Plus › Manage billing), the 14-day full refund for web purchases, one subscription per person, and that deleting
the account does not cancel a web subscription. **Pushed, NOT deployed:** Ammar deploys the website only after his
Stripe test purchase (the web part is not live before that either).

## Ammar's decisions this text must follow (2026-12-03, his words in quotes)

- "Stripe sells (Recommended)": the web purchase runs through Stripe **Managed Payments** — Stripe acts as the
  merchant of record (the seller in law, like Apple and Google in the stores) and handles VAT.
- "Same as phone (Recommended)": €9.99 a year in the euro area; fixed prices in USD, GBP and CHF; other countries
  pay in EUR. The web shows the price in the buyer's currency before buying; no trial.
- "Full refund in 14 days (Recommended)": a web buyer who writes to support within 14 days of a purchase (also a
  renewal) gets all the money back; the refund ends Plus. After 14 days no refund; Plus runs to the end of the paid
  year.
- "Only in the web app (Recommended)": buying only inside app.daili.app (Settings and the "AI actions used up"
  window); nothing is sold on daili.app.

## What is NOT checked — write carefully

- How Stripe names its role at checkout (the exact legal entity, e.g. "Stripe, Inc." or a Stripe EU company) is
  NOT checked. Do not name a Stripe company. Say "our payment partner Stripe acts as the seller (merchant of
  record) of web purchases and handles the payment and VAT under its own terms". If you can read
  `https://docs.stripe.com/payments/managed-payments` (and its pages on the customer / buyer terms), use Stripe's
  own words for its role and quote the URL in the report — but never invent a legal fact you did not read.
- How Managed Payments itself treats the EU 14-day right of withdrawal is NOT checked. Our own promise (full refund
  on request within 14 days) is at least as good — state our promise; do not claim what Stripe does.
- Card data: the web app and our server never see card details (Stripe takes them). RevenueCat is already named
  in the Privacy Policy; check what it says and add the web.

## Scope

- In: Help (every language folder under `help/`): `account/plus.md`, `anywhere/web.md`, `account/delete.md`.
  Legal: `legal/terms.*.html` + `legal/nutzungsbedingungen.de.html` (section 6 "Daili Plus" and section on
  deleting the account), `legal/privacy.*.html` + `legal/datenschutz.de.html` (the payment / RevenueCat part).
  The "last updated" line of every legal page you change. Whatever index/guard files the repo's own rules say to
  update with a help or legal change (read `CLAUDE.md` of this repo first).
- Out: other help articles, other legal sections, the media/screenshots (no new picture — `media:` stays),
  `daili-web`, the app, the api. No price comparison between web and stores, no "cheaper on the web", no link
  from a store-buying sentence to the web.

## Requirements

1. **Help `account/plus`** (all languages; keep the word cap and the front matter rules of this repo):
   - Where to buy: in the phone app (App Store / Google Play) or on the web at app.daili.app (Settings › Daili Plus
     › Get Plus). Price: €9.99 a year in the euro area; the app and the web show the price in your currency;
     no trial.
   - One subscription per person: if you already pay for one family, you cannot buy a second one; Plus stays with
     the family that was open when you bought.
   - Cancel: bought in the app → App Store / Google Play subscriptions (as today); bought on the web → on
     app.daili.app, Settings › Daili Plus › **Manage billing** (cancel, change the card, invoices). Receipts come by
     email from Stripe.
   - Refund for a web purchase: full refund on request within 14 days — write to support@daili.app.
   - Update `updated:` and add `billing, stripe, web, cancel, refund, invoice` to `keywords` (English; translated
     keywords in the other languages as the repo does).
2. **Help `anywhere/web`**: one line that Daili Plus can be bought on the web too (Settings › Daili Plus).
3. **Help `account/delete`**: one line: deleting the account does not cancel a Plus subscription — bought in the
   app: cancel in the store; bought on the web: cancel first in Settings › Daili Plus › Manage billing.
4. **Terms, section 6** (every language + `nutzungsbedingungen.de.html`; same meaning in each):
   - "Who gets it": buy in the app through the App Store / Google Play, OR in the web app app.daili.app. Keep the
     "family that is open" rule and add "one subscription per person".
   - "Price and renewal": add the web — price in your currency shown before you buy, incl. VAT where VAT applies;
     on the web, Stripe acts as the seller (merchant of record) and takes the payment under its own terms; we never
     see your payment details.
   - "Cancelling and refunds": web — cancel at any time in Settings › Daili Plus › Manage billing; Plus stays until
     the end of the paid period; **full refund on request within 14 days of a web purchase or renewal (write to
     support@daili.app); the refund ends Plus at once**; after 14 days no refund, Plus runs to the end of the paid
     year. Keep the store sentences as they are. Deleting the account does not cancel a web subscription either.
   - "Changes to Daili Plus": the price-change sentence names Apple or Google — make it cover the web (we, or
     Stripe on our behalf, tell you before a new price applies).
   - The account-deletion section: "please cancel it in the App Store or Google Play first" → add "or, if you
     bought it on the web, in Settings › Daili Plus › Manage billing".
5. **Privacy** (every language + `datenschutz.de.html`): in the part that names RevenueCat / purchases, add web
   purchases: on app.daili.app the payment runs through Stripe (Stripe acts as the seller of web purchases); Stripe
   receives the payment details and the email address you type at checkout and processes them under its own
   privacy policy; Daili and RevenueCat never see card numbers; RevenueCat links the purchase to your Daili user ID
   (as in the app) and tells our server which family has Plus. Legal basis: performance of the contract (Art.
   6(1)(b) GDPR). Keep the page's style; one short paragraph with an `id="web-plus"`.
6. Every changed legal page: "last updated" = 3 December 2026 in that page's style.

## Constraints

- Read `decisions/monetization.md` in `~/Herd/familyplanner-api/decisions/` (Plus per family, €9.99/yr, no trial,
  quiet paywall, web selling via Stripe Managed Payments since 2026-12-03) and this repo's `CLAUDE.md` (help + legal
  rules, word caps, languages). German texts: formal "Sie" ONLY where the existing German legal page uses it —
  follow the page.
- The meaning must be the same in every language; translate from your final English, not from the old text.
- The repo's checks (build / help guards / link checks as `CLAUDE.md` names them) green. Self-correct up to 2 tries.
- Every sub-agent you start MUST use model claude-opus-5-5.

## Verify

- The repo's build + help/legal guard checks green (name them in the report).
- `grep -c "Manage billing" help/en/account/plus.md legal/terms.en.html` → at least 1 each.
- `grep -rli "cheaper" help/*/account/plus.md` → nothing new.

## Commit & push

- One commit `docs(help,legal): Daili Plus can be bought on the web (#558)`, body
  `Prompt: claude-prompts/2026-12-03/002-help-legal-web-plus.md`.
- **Push now.** On failure stop and report — never force. **Do NOT deploy** (Ammar deploys after his Stripe test).

## Report

`claude-reports/2026-12-03/002-help-legal-web-plus.md` from `claude-reports/TEMPLATE.md`, written with the
file-write tool, `wc -c` > 0: the files changed (counts per kind), the final English of the new Terms sentences
(so Ammar can read them in one place), what you read on docs.stripe.com (URLs) or "not read", the checks, commit
SHA, push result, "not deployed".
Never write the words "status" and "blocked" on one line unless you really stopped (the runner reads it).
`## Help impact`: account-plus, anywhere-web, account-delete (all languages).
