# Privacy policy: Daili Plus bought on the web — say what Stripe / Link does and what we can see (#595)

## Why
Daili Plus can soon be bought in the web app (#558). The payment runs through **Stripe Managed Payments**.
The policy already has a paragraph for it (`id="web-plus"`, website `2026-12-03/002`), but three things are
missing or not exact. Found in the local sandbox test on 2026-12-06 (chat 28.4) and in Stripe's own pages:

- The checkout, the receipt mail and the card statement show the name **Link** (a Stripe service), not "Stripe".
- The section about servers **outside the EU** names RevenueCat but not Stripe.
- The section about **how long data stays** says "Apple and Google keep their own records of your purchases" —
  Stripe is missing.
- The paragraph says what Stripe receives, but not what **we** can see about a web purchase.

This must be live before web buying is switched on (checklist `Family Planner/web-subscription-setup-checklist.md`,
part D).

## The facts (checked on 2026-12-06 — write nothing beyond them)
1. Seen in the sandbox checkout: the Link logo; "Sold through Link"; "By subscribing, you agree to Link's Terms
   and Privacy Policy and authorize Link to charge you …  This subscription is provided by [Daili] …"; the card
   statement name starts with `LINK.COM*`.
2. Stripe's docs (Managed Payments, "how it works"): the customer is shown Link as the merchant; receipts,
   invoices and refund notices are e-mails **sent by Link**.
3. Link's privacy policy (link.com/privacy, part "Stripe as merchant of record"): for these purchases **Stripe is
   the controller** of the personal data it processes to carry out the purchase (also support, refunds, disputes).
4. Link's terms: Stripe may transfer personal data to countries other than the buyer's own, **including the USA**.
   Do NOT name a transfer tool for Stripe (no "Data Privacy Framework", no "standard contractual clauses" for
   Stripe): we could not read that sentence word for word, and Stripe is its own controller here.
5. What Daili can see about a web purchase, in Stripe's dashboard and from Stripe (seen in the sandbox): the
   e-mail address and the name typed at checkout, the country, the card type and its last four digits, the
   amount, the dates, and whether it was paid, refunded or cancelled. Never the full card number.
6. What we use it for: to answer support questions, to give a refund, and for our bookkeeping.
7. No fixed period for how long Stripe keeps purchase data is stated in the pages we read — do not write one.
A fact you cannot stand behind after reading the current pages → do NOT write it; list it in the report under
"Facts I could not confirm".

## What to change (English shown; German is authoritative, informal "du")
1. **Paragraph `id="web-plus"`** — keep it one paragraph, keep its first and last sentences. Change the middle so
   it says, in plain words:
   - the payment runs through Stripe, which acts as the seller (merchant of record) and handles the payment and
     VAT; Stripe does this under its brand **Link**: the checkout page, the receipt e-mail and your card
     statement show "Link";
   - Stripe receives your payment details and what you type at checkout (e-mail address, name, country) and is
     itself responsible for this data (controller) under its own privacy policy — link to
     `https://link.com/privacy`;
   - what Daili can see (fact 5) and what for (fact 6); "Daili and RevenueCat never see your card number" stays.
   A wording to start from:
   "…There the payment runs through Stripe: our payment partner Stripe acts as the seller (merchant of record)
   of web purchases and handles the payment and VAT. Stripe does this under its brand Link, so the checkout
   page, the receipt e-mail and your card statement show "Link". Stripe receives your payment details and what
   you type at checkout (your e-mail address, name and country). It is itself responsible for this data and
   processes it under its own privacy policy (link.com/privacy). We can see the e-mail address and name you
   typed, your country, the card type and its last four digits, the amount, and whether the purchase was paid,
   refunded or cancelled — to answer your questions, to give refunds and for our bookkeeping. Daili and
   RevenueCat never see your card number. …"
2. **The paragraph about servers outside the EU** (the one with "RevenueCat processes purchase data on servers in
   the USA under the EU standard contractual clauses"): add ONE sentence right after the RevenueCat sentence:
   "For Daili Plus bought on the web, Stripe processes the purchase as its own controller and may process this
   data in the USA and in other countries outside the EU under its own privacy policy."
3. **The paragraph about how long data stays**: "Apple and Google keep their own records of your purchases under
   their privacy policies." → "Apple, Google and, for web purchases, Stripe keep their own records of your
   purchases under their privacy policies."
4. If the page has a list of recipients / service providers that names RevenueCat, Apple or Google for
   purchases, add Stripe there in the same style (one line). If there is no such list, add nothing.
5. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same change in every other `legal/privacy.*.html`
   (28 locales in all). "Last updated" (text and `datetime`) = the day of this run, in every locale.
6. You write English and German yourself. The other locales: translate from the English (sub-agents allowed;
   wait for all of them before the commit). "Stripe" and "Link" are names — never translated; keep "Link" in
   quotes where the English has quotes. Check every file on disk: the same three changes, the date, a complete
   `<p id="web-plus">…</p>`.
7. Nothing else on the page changes. No change to the Terms (they already say that Stripe is the seller and
   that the checkout may show "Link"), `content/*.json`, help or blog.
8. Guard `tools/check-legal.mjs` stays green (`id="web-plus"` is already a must-contain). Do not add a guard.

## Constraints
- Write nothing the facts above do not carry. No promise about Stripe's storage time, no transfer tool for Stripe.
- No name of a user, no number of users.
- Do not touch `static/assets/img/photos/` (untracked files of another chat) — leave them untracked, do not
  commit them. If Step 0 would stop because of them, they are not source code of this change: go on.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked" unless the
  run really is blocked.

## Build
`npm run build` passes (`legal OK · … 28 locale(s)`).

## Commit & push
- Conventional Commit, e.g. `docs(legal): privacy — web Plus runs through Stripe (Link), what we can see`; body
  includes `Prompt: claude-prompts/2026-12-06/004-privacy-web-plus-stripe-link.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report
- `claude-reports/2026-12-06/004-privacy-web-plus-stripe-link.md` (`mkdir -p`; file-write tool; `wc -c` not 0):
  the final English and German wording of the three changes in full, "Facts I could not confirm", the build
  result, the commit SHA, pushed or held, and the deploy as an open item for the owner.
- `## Help impact`: `none` — or name the help article if one explains the web purchase and now differs.
