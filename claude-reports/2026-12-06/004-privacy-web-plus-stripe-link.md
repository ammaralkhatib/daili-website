# 004 — Privacy policy: Daili Plus bought on the web, through Stripe (Link), and what we can see (#595)

**Result:** done · **Commit:** `34067db5` docs(legal): privacy — web Plus runs through Stripe (Link), what we can see (#595). 28 files, 3 changed lines each.
**Extra commit:** `b5beab8e` docs(help): pending routes /chat and /chat/:id. It is outside this prompt's file list; see "Build" below for why.
**Pushed:** both commits went to origin/main (`f4bfaace..34067db5`). `./deploy.sh` was NOT run: deploying is Ammar's step.
**Step 0:** `f4bfaace` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched.

## What changed — English (`legal/privacy.en.html`)

1. **Paragraph `id="web-plus"`.** The first sentences and the last part ("Daili and RevenueCat never see your card number. As in the app, RevenueCat links… Legal basis…") are unchanged. Only the old middle sentence was replaced.
   - Old: "Stripe receives your payment details and the e-mail address you type at checkout, processes them under its own privacy policy and keeps its own records of the purchase."
   - New: "Stripe does this under its brand Link, so the checkout page, the receipt e-mail and your card statement show "Link". Stripe receives your payment details and what you type at checkout (your e-mail address, name and country). It is itself responsible for this data (controller) and processes it under its own privacy policy (link.com/privacy). We can see the e-mail address and name you typed, your country, the card type and its last four digits, the amount, the dates, and whether the purchase was paid, refunded or cancelled — to answer your questions, to give refunds and for our bookkeeping."
   - "link.com/privacy" is a link to `https://link.com/privacy`.
   - I added "the dates" to the prompt's starting wording, because fact 5 lists them.
   - The old words "keeps its own records of the purchase" moved to the paragraph about how long data stays (change 3).
2. **Outside the EU** (added right after the RevenueCat sentence): "For Daili Plus bought on the web, Stripe processes the purchase as its own controller and may process this data in the USA and in other countries outside the EU under its own privacy policy."
3. **How long data stays:** "Apple and Google keep their own records of your purchases under their privacy policies." → "Apple, Google and, for web purchases, Stripe keep their own records of your purchases under their privacy policies."
4. **List of recipients:** none added. The only list on the page (the Google-user-data section) names no purchase partner, so the prompt's step 4 did not apply.

## What changed — German (`legal/datenschutz.de.html`, binding)

1. **`id="web-plus"`.**
   - Old: "Stripe erhält deine Zahlungsdaten und die E-Mail-Adresse, die du beim Checkout eingibst, verarbeitet sie nach seiner eigenen Datenschutzerklärung und führt eigene Aufzeichnungen über den Kauf."
   - New: "Stripe tut das unter seiner Marke Link; deshalb zeigen die Checkout-Seite, die Beleg-E-Mail und deine Kartenabrechnung „Link“. Stripe erhält deine Zahlungsdaten und das, was du beim Checkout eingibst (deine E-Mail-Adresse, deinen Namen und dein Land). Stripe ist für diese Daten selbst verantwortlich (Verantwortlicher) und verarbeitet sie nach seiner eigenen Datenschutzerklärung (link.com/privacy). Wir sehen die E-Mail-Adresse und den Namen, die du eingegeben hast, dein Land, die Kartenart und ihre letzten vier Ziffern, den Betrag, die Datumsangaben und ob der Kauf bezahlt, erstattet oder gekündigt wurde — um deine Fragen zu beantworten, Erstattungen vorzunehmen und für unsere Buchhaltung."
2. **Outside the EU** (added after "RevenueCat verarbeitet Kaufdaten auf Servern in den USA auf Grundlage der EU-Standardvertragsklauseln."): "Für Daili Plus, das im Web gekauft wird, verarbeitet Stripe den Kauf als eigener Verantwortlicher und kann diese Daten nach seiner eigenen Datenschutzerklärung in den USA und in anderen Ländern außerhalb der EU verarbeiten."
3. **How long data stays:** "Apple und Google bewahren eigene Aufzeichnungen über deine Käufe nach ihren Datenschutzbestimmungen auf." → "Apple, Google und, für Web-Käufe, Stripe bewahren eigene Aufzeichnungen über deine Käufe nach ihren Datenschutzbestimmungen auf."

"Datumsangaben" is on purpose: "die Daten" would also read as "the data".

## The other 26 locales

Five sub-agents (Opus 5.5) translated from the English. I waited for all five before committing. Then I checked every file on disk with a script:
- **3 changed lines:** all 28 files show exactly 3 changed lines.
- **One complete paragraph:** each has exactly one `<p id="web-plus">…</p>`, the `link.com/privacy` link once, and the RevenueCat sentences and the legal-basis sentence still in place.
- **Stripe sentence:** each outside-EU paragraph has the new Stripe sentence.
- **Retention:** each retention sentence names Stripe.
- **Date:** `datetime="2026-12-06"` everywhere. All 28 already had today's date (earlier prompts today), so the date line did not change.

**What my check fixed:** in 11 locales the new outside-EU sentence was glued to the next one with no space: nl, ar, da, el, fi, id, nb, sv, tr, hi, th. I added the space. A second check of all changed spots then showed no more glued sentences.

Choices the translators reported, worth a glance:
- **"Controller":** each locale uses its official GDPR term, for example fr "responsable du traitement", pl "administrator", ja 管理者.
  - nb uses "behandlingsansvarlig" (the Norwegian legal term), not "dataansvarlig".
  - ko uses 개인정보처리자, because 관리자 already means "admin" in that page.
  - zh-Hant uses 控管者, to match the page's own heading.
- **"Its own controller"** in the outside-EU sentence became "independent controller" in several languages, which is the usual GDPR wording.
- **Romanian "the dates"** is "datele calendaristice", because "datele" alone also means "the data".
- **Arabic:** one small grammar change inside the retention sentence ("بهما" → "بها"), because there are now three companies, not two.
- **Quotes:** "Link" uses each page's own quotation marks (« », „ “, 「」 …). "Stripe" and "Link" are never translated.

## Facts 1–7

I re-read the current pages with a fetch agent (Opus 5.5). link.com served the Austrian German versions, dated 20 November 2026.
- **1. Sandbox checkout shows Link** — I can't see the sandbox, so I took this from the prompt. The Stripe docs say the same: buyers see "sold through Link", and the card statement shows `LINK.COM* …`.
- **2. Link shown as merchant; receipts, invoices and refund notices are sent by Link** — confirmed word for word in the Stripe docs (Managed Payments, "how it works").
- **3. Stripe is the controller for these purchases (also support, refunds, disputes)** — confirmed word for word in link.com/privacy, part "Stripe als Merchant of Record".
- **4. Transfer to other countries, including the USA** — confirmed word for word in link.com/terms, section 2. No transfer tool is named for Stripe, as the prompt says.
- **5. What Daili sees** — I can't see the Stripe dashboard, so I took this from the prompt.
- **6. What we use it for** — from the prompt.
- **7. No fixed storage period** — none found. I wrote none.

## Facts I could not confirm

- **Facts 1 and 5:** I couldn't check them myself. They come from the sandbox and the dashboard, which a run can't see. I wrote them exactly as the prompt gives them.
- **Section 7 of link.com/privacy (transfers):** the fetch agent got only a summary of it. That summary names safeguards (standard contractual clauses, the Data Privacy Framework). As the prompt says, I wrote none of them.

## Things for Ammar to decide (not changed)

- **Legal basis.** The paragraph still ends "Legal basis: performance of the contract (Art. 6(1)(b) GDPR)". It now also says we use purchase data "for our bookkeeping". Keeping records for tax is usually a legal duty, which is Art. 6(1)(c) GDPR. The prompt said to keep the last sentence, so I did not touch it. A possible addition: "…and, for our bookkeeping, our legal duty to keep records (Art. 6(1)(c) GDPR)".

## Build

- **First run: red.** It was red before my change too, and not because of it. The app's family chat routes `/chat` and `/chat/:id` are committed in the app (HEAD), so the help route check failed: "app route "/chat" has no article". They are not in the live tag `v1.18.0+26`, so chat is unreleased.
- **The fix.** I put both routes under `"pending"` in `help/routes-allowlist.json`, in their own commit `b5beab8e`, so it can be reverted alone. This is the same fix as earlier runs (e.g. `/habits/archived`). The release help sync must write the chat article and remove these two lines.
- **Second run:** `npm run build` passed. It printed `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 4109 pages`, the detector and help search tests OK, and exit code 0.

## Open items for the owner

- **Deploy.** Run `./deploy.sh` so the new privacy text is live before web buying is switched on (checklist part D).
- **Help article `account-plus`.** It says "Stripe takes the payment; receipts come by email." That is still true, but it doesn't say the receipt and card statement show "Link". A buyer might not recognise the charge. This is a candidate line for the next help sync; I did not change help, as the prompt says.

## Help impact

`account-plus`: still true, but it does not say that the checkout, receipt e-mail and card statement show "Link". Worth one line in the next help sync. Otherwise none.
