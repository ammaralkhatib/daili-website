# 002 — Help + Terms + Privacy: Daili Plus can be bought on the web (#558, part 5)

**Result:** done · **Commit:** `55aad026` docs(help,legal): Daili Plus can be bought on the web (#558). It has 132 files and is pushed to origin/main (`453ac76b..55aad026`). This report follows in its own `docs(report)` commit. **Not deployed:** `./deploy.sh` was NOT run. Ammar deploys after his Stripe test purchase.
**Step 0:** nothing to commit. No planning docs were pending and `main` was equal to `origin/main`. `static/assets/img/photos/` (the old untracked pictures) stayed out of the commit.
**Sub-agents (all model `opus` = Opus 5.5, all finished before the commit):** 1 web reader for docs.stripe.com, and 9 translators with 3 locales each. Each translator edited its own files and ran `/tmp/webplus/check-loc.mjs` until it said OK. I then re-checked all 27 locales on disk myself: all OK.
**CHANGELOG:** this repo has no `CHANGELOG.md`, so there is no line. `changelog/` belongs to the release lane.

## 1. Files changed (132)

| Kind | Files |
|---|---|
| Help `account/plus.md`, `anywhere/web.md`, `account/delete.md` | 75 (25 languages × 3) |
| Terms (`terms.<loc>.html` × 27 + `nutzungsbedingungen.de.html`) | 28 |
| Privacy (`privacy.<loc>.html` × 27 + `datenschutz.de.html`) | 28 |
| Guard `tools/check-legal.mjs` | 1 |

- **Dates:** every legal page now says "last updated" = 3 December 2026 (`<time datetime="2026-12-03">`), in its own style.
- **Help:** `updated: 2026-12-03` in English. Every translation has `translatedFrom: 2026-12-03`, so no "older than English" warning is left.
- **The guard:** `tools/check-legal.mjs` now has `WEB_PLUS_MUST_CONTAIN`. Every Terms page must name Stripe. Every Privacy page must have `id="web-plus"` and name Stripe. This follows the pattern every earlier privacy anchor used.

## 2. The new English Terms sentences (section 6, plus section 9)

- **Who gets it:** "You buy Daili Plus either in the Daili app, through the Apple App Store or Google Play, or in the web app app.daili.app (Settings → Daili Plus). Plus belongs to the family that is open in the app or web app when you buy it, and every member of that family can use it. One subscription covers one family, and each person can have only one subscription at a time."
- **Price and renewal:** "The app and the web app show the price in your currency before you buy; it includes VAT where VAT applies. […] In the app, Apple or Google take the payment under their own terms. On the web, our payment partner Stripe acts as the seller (merchant of record) of web purchases and handles the payment and VAT under its own terms; Stripe's checkout, receipts and card statement may show the purchase as sold through "Link". We never see your payment details."
- **Cancelling and refunds** (the store sentences are unchanged): "If you bought Daili Plus on the web, you can cancel at any time in the web app under Settings → Daili Plus → Manage billing. […] Deleting the Daili app or your Daili account does **not** cancel the subscription — please cancel it in the store, or for a web subscription in Manage billing. […] For a web purchase or renewal, you get a full refund if you ask for it within 14 days by writing to support@daili.app; the refund ends Plus at once. After those 14 days, Plus runs to the end of the paid year and there is no refund, unless the law requires one or the paragraph "Changes to Daili Plus" below applies."
- **Changes to Daili Plus:** "Apple or Google (for purchases in the app), or we or Stripe on our behalf (for web purchases), will tell you before a new price applies and, where the law requires it, ask for your consent; you can cancel before then."
- **9. Ending things:** "If you have Daili Plus, please cancel it first in the App Store or Google Play or, if you bought it on the web, in Settings → Daili Plus → Manage billing — deleting your account does not cancel it."

**Privacy:** the first sentence of `<p id="plus">` now says "If you buy Daili Plus **in the app**". Directly after it comes the new `<p id="web-plus">`, **Daili Plus bought on the web (optional).** It says:
- You can buy in the web app app.daili.app.
- Stripe is the seller (merchant of record) and handles the payment and VAT.
- Stripe receives the payment details and the checkout e-mail address, processes them under its own privacy policy and keeps its own records of the purchase.
- Daili and RevenueCat never see your card number.
- As in the app, RevenueCat links the purchase to your technical user ID and the family it is for, and tells our server which family has Plus.
- Legal basis: Art. 6(1)(b) GDPR.

**Two things I added that the prompt did not word that way:**
- **The "unless the law requires one or 'Changes to Daili Plus' applies" part.** A flat "after 14 days no refund" would contradict the existing 30-day refund in "Changes to Daili Plus" and mandatory consumer law.
- **The "Link" clause.** Stripe's own docs say buyers see Link as the seller (see 3).

## 3. What I read on docs.stripe.com

All five pages were served in German. A web-reader sub-agent read them on 2026-12-03:
- docs.stripe.com/payments/managed-payments
- …/managed-payments/how-it-works
- …/managed-payments/tax-compliance
- …/managed-payments/eligibility
- …/managed-payments/set-up

`stripe.com/legal/managed-payments-customer-terms` returned **404**. None of the pages read link to buyer terms.

- **Stripe's role:** "Merchant-of-Record-Lösung von Stripe", and the comparison table gives "Eingetragener Händler: Stripe". That is where the Terms wording "acts as the seller (merchant of record)" comes from. **No Stripe company is named** in the texts, as the prompt asked.
- **What the buyer sees (how-it-works, set-up):** "Dem Kunden wird Link als eingetragener Händler angezeigt und die Käufe als *Über Link verkauft*". Receipts and invoice e-mails "werden von Link gesendet", and the card statement shows `LINK.COM* <descriptor>`. The tax-compliance page mentions "Link, LLC"; I did not use that name.
- **VAT:** in 80+ countries (all of the EU, GB, CH, US …) Stripe calculates, collects and remits the tax.
- **Refunds:** buyers can ask Link support. Stripe "kann … Rückerstattungen innerhalb von 60 Tagen" make, can approve eligible requests automatically, and can refund without your consent if you don't answer within 48 h. Stripe also applies regional cooling-off periods "bei Bedarf". The EU 14-day withdrawal right is not named, so the texts state only our own promise, as the prompt asked.
- **Whose privacy policy covers buyer data:** not stated on the pages read. The "under its own privacy policy" sentence comes from the prompt.

## 4. Help (English word counts against the 150 cap)

- **account-plus: 150 words.** It says:
  - Buy in the app or on app.daili.app ("click your name, then **Daili Plus**").
  - "it costs €9.99 a year in the euro area, shown in your currency. No trial."
  - Stripe takes the payment, and receipts come by email.
  - One subscription per person, even with several families.
  - Cancel in the App Store / Google Play, or on the web in **Manage billing** (card and invoices too).
  - Deleting your account doesn't cancel.
  - Web purchases get a full refund within 14 days via support@daili.app.
  - When Plus ends, nothing is deleted.

  **Keywords:** the six asked for (billing, stripe, web, cancel, refund, invoice) are in. To stay at 12, the old `paid, money, fee, renew, expensive` were dropped.
- **anywhere-web: 149 words.** "Click your name for **Daili Plus** (buy it here too) and **Delete account**." This replaces the delete-only line.
- **account-delete: 149 words.** New line before the note: "Deleting doesn't cancel Daili Plus: cancel it first in the App Store, Google Play or, on app.daili.app, **Manage billing**."

**Left out or shortened to fit the cap:**
- plus: "Settings shows **Active** or **Bought by a family member**, and AI actions left" and "Details: Terms of Use on daili.app" are gone. "cloud files stay readable" became "nothing is deleted; new cloud files wait until it's back".
- delete: "with a link to stop it" and "in the menu … under **Account**" on the web line are gone.
- web: "under **Account**" is gone.

**The web path:** the prompt says "Settings › Daili Plus". On the web the Plus row sits in Profile & settings › Account, which you reach by clicking your name (daili-web `AccountCard.tsx` → `PlusStatusRow`). So the help says "click your name, then Daili Plus", like the existing delete line. The legal pages keep "Settings → Daili Plus → Manage billing".

## 5. Checks

- **Self-correction:**
  - First `npm run build`: red in `test-help-search` (5 of 38). `cost`/`costs` (en) and `wie viel`/`preise`/`gebühr` (de) no longer found account-plus, because the shortened text had lost those words.
  - The fix: en step 2 says "it costs" again. In de, step 2 says "Plus kostet … den Preis siehst du …", and the keywords got `gebühr`, `wie viel` back. `stripe` and `web` came out of the de keywords; both are still in the German body, so search still finds them.
  - Second build: **green**.
- **`npm test`:** green. detector 32, test-check-help 99, help search 38, blog-i18n 48.
- **`npm run build`:** green. The chain is check-content → check-reviews → check-legal ("legal OK · 2 document(s) × 28 locale(s)") → check-help ("help OK · 130 article(s) · 25 locales · 100 app routes checked") → test-check-help → test-blog-i18n → build (4084 pages) → check-build → test-detector → test-help-search (38 OK).
- **Verify greps:**
  - `grep -c "Manage billing" help/en/account/plus.md legal/terms.en.html` → 1 and 2.
  - `grep -rli "cheaper" help/*/account/plus.md` → nothing.
- **Per-locale checker (`/tmp/webplus/check-loc.mjs`):** "all 27 locales OK". It runs:
  - The repo guards, filtered to the locale.
  - The caps, `translatedFrom`, and the required facts (app.daili.app, Stripe, support@daili.app, 14, the web-plus paragraph right after `id="plus"`, and "Link" in Terms section 6).
  - No new "word.Word" glued sentences.

## 6. For Ammar / Planning Claude

1. **Link, not Stripe, on the buyer's side.**
   - Per Stripe's docs, the checkout says "Sold through Link", the receipt e-mails come from Link and the card statement shows `LINK.COM*`.
   - The web box texts from the design say "Your receipt comes by email from Stripe" and "Secure payment by Stripe" (daili-web part 2). Please look at them after your Stripe test purchase.
   - The help says only "receipts come by email", with no sender.
2. **The texts assume Managed Payments is really on.** If RevenueCat falls back (account or product not eligible), Daili is the seller and the "Stripe is the seller" lines are wrong. In the test purchase, check that the checkout shows Stripe/Link as the seller.
3. **"Manage billing" translations chosen here.** The web app (part 3) should use the same words, or these pages need a follow-up:
   - de Abrechnung verwalten · nl Facturering beheren · sv Hantera fakturering · da/nb Administrer betaling · fi Hallitse laskutusta
   - fr Gérer la facturation · it Gestisci fatturazione · es Gestionar facturación · pt Gerenciar cobrança · ro Gestionează facturarea · pl Zarządzaj płatnościami
   - cs Spravovat fakturaci · sk Spravovať fakturáciu · tr Faturalandırmayı yönet · el Διαχείριση χρεώσεων · uk Керувати оплатою · bg Управление на плащанията
   - ru Управление оплатой · ar إدارة الفوترة · hi बिलिंग प्रबंधित करें
   - id Kelola tagihan · th จัดการการเรียกเก็บเงิน · ja 請求を管理 · ko 결제 관리 · zh-Hans 管理账单 · zh-Hant 管理帳單
4. **Not touched (out of scope).**
   - Privacy "transfers outside the EU" still names only RevenueCat in the USA, not Stripe. Where Stripe processes data was not checked.
   - The retention section still says "Apple and Google keep their own records". The web-plus paragraph says the same for Stripe.
5. **The "after 14 days" sentence.**
   - I clarified the English after translation: "After those 14 days, Plus runs to the end of the paid year and there is no refund, unless …". German (binding) was changed to match.
   - The other 26 languages kept the order "no refund, unless …; Plus then runs …". The translators read it the intended way (id/th/ja wrote it unambiguously), so the meaning is the same. A native review could still smooth it.
6. **Translator notes worth a native read.**
   - Price-change sentence: fi/pl/cs/sk/el keep a singular verb, and ar uses the passive ("your consent will be asked").
   - uk/bg Terms got quote marks (« » / „ “), which those pages didn't use before.
   - "(merchant of record)" stays in English in brackets in most languages.
   - In the German Terms, the sentence that was already there calls the withdrawal right "Rücktrittsrecht"; the usual legal term is "Widerrufsrecht". Not changed.
7. **Deploy only after the Stripe test**, as planned: `./deploy.sh`.

## Help impact

account-plus, anywhere-web, account-delete (all 25 languages): Daili Plus can be bought on app.daili.app (click your name → Daili Plus). Stripe is the seller. Cancel a web subscription in **Manage billing**. Web purchases get a full refund within 14 days via support@daili.app. One subscription per person. Deleting the account doesn't cancel a store or web subscription.
