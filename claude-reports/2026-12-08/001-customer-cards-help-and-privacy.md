# Report 001 — Customer cards: hidden help article (25 languages) + privacy part (28 pages) (#747)

Prompt: `claude-prompts/2026-12-08/001-customer-cards-help-and-privacy.md`
Commit: `f2f2e9a6`, pushed to origin/main together with this report. Not deployed.

Step 0: the planning docs (`claude-prompts/WEBSITE-TEXTS-2026-12-07-PLAN.md` and the new `claude-prompts/2026-12-08/`) were committed as `92647283 docs(plan): sync planning docs` and pushed. No commits were being held. The untracked `static/assets/img/photos/` was left alone and not committed, as the prompt said.

Sub-agents (all Opus 5.5, all finished before the commit): 1 read-only fact-check of the English article against the app code, then 7 translators run in the foreground (fr/es/it/pt · nl/da/nb/sv · pl/cs/sk/uk · bg/ro/el/ru · fi/tr/id/hi · ja/ko/th/ar · zh-Hans/zh-Hant). I checked every locale on disk myself afterwards.

## Help article

- id `lists-customer-cards`, topic `lists`, `order: 13` (after `lists-stock` = 12), `related: lists-shopping, lists-stock`.
- routes: `/customer-cards, /customer-cards/:id`. These are the only customer-card `static const` paths in the app's `RoutePaths` at app HEAD `c2e97cb39` (after prompt 029). The photo view is a function (`/customer-cards/$id/photo`), so the guard does not read it as a route. `tryIt: /customer-cards`.
- `since: 99.0.0`, `updated: 2026-12-09`, `mediaPending: pictures come with the release help sync`. No new topic and no `_ui.json` change.
- Body: intro, 3 steps (On Home → Shopping → All next to Customer cards → +; or "Add a customer card" when there are no cards yet; Scan / Photo / Type number, where the photo is kept; Shop name → Save), then the wallet button in shopping and stock lists, At the till (big barcode and number, bright screen, works without internet, adding/changing/deleting need a connection), Only me (only the person who added the card can switch it), Change or delete via ⋯ (cannot be undone), and a Note: phones and tablets only.
- English is at the 150-word cap. Facts that did not fit, so they are not in the article: the barcode type list, "a card needs a code or a photo", the Photo button on the big card, the photo-only card, and the colour. The fact-check found no errors. It also confirmed that picking a barcode type is optional (Code 128 is the default), so the article does not say to pick one.
- German title: "Kundenkarten: an der Kasse zeigen".

## Privacy paragraph (English, word for word)

> `<p id="customer-cards"><strong>Customer cards (optional).</strong> Customer cards is being rolled out with a new app version, so it may not be offered to you yet. In the Daili app on phones and tablets, your family can save the customer cards of its shops and show a card's barcode at the till. For each card we store what you enter: the shop name, the card number and its barcode type, a colour, whether it is marked "Only me", and the photo of the card if you add one or read the code from a photo; also who added it and when. Every member of your family can see, change and delete a card; a card marked "Only me" is seen only by the person who added it, and only that person can switch "Only me". Customer cards are stored on the Daili server in the EU (section 7) like the rest of your family's content; a photo has its hidden information, such as the location, removed first and is made smaller. So that a card also opens at the till without internet, the app keeps a copy of the cards and their photos on your phone, outside your phone's backup; it is deleted when you sign out. The cards you added are part of your data export (without the photo). Daili never contacts the shop, never reads points or offers and never uses the card number for advertising. Customer cards are not shown in the web app, on wall screens, on a TRMNL display, in widgets, on the watch, in the daily summary or in connected AI apps; adding or changing a card sends no push notification and adds nothing to the activity list. A card is deleted when someone in the family deletes it, and all cards are deleted with the family. "Only me" cards are deleted when the person who added them leaves the family, or at the end of the 30-day grace period when their account is deleted (section 8); shared cards stay with the family. Legal basis: performance of the contract with you (Art. 6(1)(b) GDPR).</p>`

- It is placed right after `id="contacts-you-save"` on all 28 pages.
- "customer cards" was added after "contacts" in the Family content list on all 28 pages.
- "Last updated" is 9 December 2026 (`datetime="2026-12-09"`) on all 28 pages. That is the day of this run, not the prompt's folder date.
- The contacts paragraph has no legal-basis sentence. So the last sentence copies the page's standard wording from `<p id="rewards">`, on every page.
- `tools/check-legal.mjs`: `CUSTOMER_CARDS_MUST_CONTAIN` / `CUSTOMER_CARDS_WHY` plus one loop. This is the same pattern as Contacts.
- My per-page diff check passed on all 28 pages: exactly one new line after the contacts line, the date line, and one insertion into the family-content line, with nothing else changed.

Pages that needed wording I could not copy from the page:
- **ru, ar, hi**: these have no app translation, so the translators chose the feature name: ru "Карты покупателя", ar "بطاقات العملاء" (the agent notes that "بطاقات الولاء", loyalty cards, is more common), hi "ग्राहक कार्ड". Worth a look from a native speaker. hi "till" = "बिलिंग काउंटर", ar "till" = "صندوق الدفع" (both new on those pages).
- **it**: the page has no "activity list" term, so it uses "sezione Novità", as its rewards paragraph does.
- **uk**: "photo" = "світлина", the page's own word.
- **zh-Hant**: "Photo" = 相片, to match the app label (the page uses 圖片 for "picture").
- **fr**: "sans internet" rather than the page's "hors connexion", to follow the English.
- Help labels: pl/cs/sk/uk/fi/tr reworded around labels that would otherwise be inflected (e.g. "next to the heading **X**", "fill in the field **X**").
- Every other wording point was reused from the page's own contacts or rewards paragraphs.

## Verify

- `npm run build`: passed, exit 0.
  - `legal OK · 2 document(s) × 28 locale(s)`
  - `help OK · 140 article(s) · locale(s) en, de, nl, sv, da, nb, fi, fr, it, es, pt, pl, cs, sk, ro, tr, el, uk, bg, ja, ko, zh-Hans, zh-Hant, th, id · 115 app routes checked`
  - `build OK · 4132 pages · 4102 in hreflang clusters`
  - The first build run failed once because the English was 151 words by the guard's count. I changed "sees a card and can change it" to "can see and change a card", and the next run was green.
- `npm test`: passed, exit 0 (detector OK 32 cases, test-check-help OK 99 cases, help search OK 48 cases, blog-i18n OK 48 cases).
- `git show --stat f2f2e9a6`: 54 files = 25 new help files + 28 legal files + `tools/check-legal.mjs`.
- The built site has no customer-cards help page; the article is only in `dist/help/*.json`, the same as the hidden Contacts articles. The privacy anchor is on all 28 built privacy pages.

## Open items for the owner

- Deploy the website (`./deploy.sh`) after app 1.19.0 is live. I did not deploy.
- The release help sync turns `since: 99.0.0` into the real version and adds the pictures (`mediaPending`).
- Optional: have a native speaker check the ru/ar/hi feature names above.

## Help impact

`lists-customer-cards`: new article (hidden until the release help sync), covering adding a card, showing it at the till, Only me, and changing or deleting a card. Routes: `/customer-cards`, `/customer-cards/:id`.

DONE
