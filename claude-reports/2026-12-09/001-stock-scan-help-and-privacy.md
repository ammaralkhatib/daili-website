# Report 001 — Stock lists 2: hidden help article (25 languages) + privacy lines (28 pages) (#611)

Prompt: `claude-prompts/2026-12-09/001-stock-scan-help-and-privacy.md`
Commit: `ced80aad`, pushed to origin/main together with this report. Not deployed.

Step 0: the only pending planning doc was `claude-prompts/2026-12-09/003-homepage-calendars-two-way.md`. I committed it as `84c65738 docs(plan): sync planning docs` and pushed it, because no commits were being held. I left the untracked `static/assets/img/photos/` alone and did not commit it.

Sub-agents: 7 translators, all Opus 5.5, all run in the foreground and all finished before the build and the commit. The language groups were fr/es/it/pt · nl/da/nb/sv · pl/cs/sk/uk · bg/ro/el/ru · fi/tr/id/hi · ja/ko/th/ar · zh-Hans/zh-Hant. For the privacy pages the translators only wrote text files in /tmp. I applied that text to the pages with one script myself. Then I read every help file and every privacy text, and checked them by script:
- every bold label is the app's own ARB label (all 25 locales match);
- every body has the same blocks as English (p,p,p,steps3,p,note);
- every page changed in exactly two places (the stock paragraph and section 7), with nothing else touched;
- no translation adds a number.

## Help article

- id `lists-stock-scan`, topic `lists`, file `help/<locale>/lists/stock-scan.md`.
- routes: `/lists/:id`. tryIt: `/lists/shopping`. `since: 99.0.0`, `updated: 2026-12-09`, `mediaPending: pictures come with the release help sync`. `related: lists-stock, lists-shopping`.
- **`order: 13`, which is not exactly "right after lists-stock".** `order` must be a whole number, `lists-stock` is 12 and `lists-customer-cards` is already 13. Ties sort by title. With 12 the new article would come BEFORE Stock ("scan" < "what"). With 13 it comes right after Customer cards, as the second article after Stock. Putting it directly after Stock would need Customer cards moved to 14, and that article was out of scope. Planning Claude can do that in the release help sync if it matters.
- Titles: EN "Stock lists: scan, best-before dates and places", DE "Vorratslisten: scannen, Haltbarkeit und Orte".
- The body has five parts, in this order:
  - places (the card **Where do you keep things?** or ⋯ → **Places**; the list is sorted by place);
  - the date (long-press or **Add date** → +3 days / +1 week / +1 month / Pick a date; from 3 days before, the item moves to **Use soon**; bought again = the date is cleared);
  - the morning push when food moves to **Use soon**, and on its day; the switch **Best-before reminders** in Settings → Notifications;
  - 3 scan steps (**Scan**; found = the name is filled in, then place, date and **Save · next**; not known = type the name and Daili keeps the code);
  - already in the list → **Used up** (goes on the shopping list) or **Bought again**.
  - A Note at the end: scanning is on phones only and needs internet; app.daili.app can change places and dates.
- English is 147 words (the limit is 150). Facts that did not fit, so they are not in the article:
  - one place per item, or none;
  - Places menu actions (rename, reorder, delete; deleting keeps the items);
  - the item goes back to the SAME place after shopping;
  - "4 use soon" on the list card;
  - "at most one a day";
  - "Product data: Open Food Facts";
  - "Bought again" then asks for a new date;
  - "free for everyone".
- Labels are from the app at HEAD `ccf748139` (after prompts 015–017). In German, "Add date" is just **Datum**; zh/ja/ko/nl and the others use their own short ARB labels too.

## Privacy (English, word for word)

Stock paragraph (the first three sentences were already there):

> `<p id="stock-lists"><strong>Stock lists (optional).</strong> A stock list keeps track of things you have at home. When someone marks an item as running low or out, we store when and by whom, and everyone who can see the list sees it. If the stock list has a shopping list chosen in its settings, the item is then added to that shopping list. Places, best-before dates and barcode scanning are being rolled out with a new app version, so they may not be offered to you yet. For these we store on the Daili server the place names of a stock list and, for each item, its place, its best-before date, its barcode and whether its name came from Open Food Facts. For the morning best-before reminder (Settings → Notifications → "Best-before reminders") we store the day we last sent it and which items it already named; this is deleted with the item or with your account. When you scan a barcode with the app on your phone, the camera picture is never stored or sent: the app sends only the code to our server, and our server asks Open Food Facts (openfoodfacts.org), an open, free food database, for the product name. Open Food Facts never gets your name, your account or your device. We keep the product names found for each code in a shared list (a cache) that holds no information about who scanned. Product data from Open Food Facts is under the Open Database License (ODbL).</p>`

Section 7 ("Where your data lives") lists the outside services. This sentence was added right after the Apple Weather / MET Norway sentence:

> When you scan a barcode in a stock list, our server asks Open Food Facts (openfoodfacts.org) for the product name; Open Food Facts receives only the code, never your name, your account or your device.

- "Last updated" was already 9 December 2026 (`datetime="2026-12-09"`) on all 28 pages from today's run 002. That is the day of this run, so the date line did not change.
- No legal-basis sentence was added, because the stock paragraph never had one and the facts do not carry one.
- `tools/check-legal.mjs`: `STOCK_SCAN_MUST_CONTAIN` / `STOCK_SCAN_WHY`, plus a loop that reads ONLY the `<p id="stock-lists">` paragraph and fails if it does not contain "Open Food Facts". I proved it can fail: I removed the name from the sv stock paragraph, check-legal went red, and I restored the page byte-identical.

Pages that needed wording I could not copy from the page:
- **ru, ar, hi** have no app translation, so the translators chose the switch name: ru «Напоминания о сроке годности», ar «تذكيرات انتهاء الصلاحية», hi “बेस्ट-बिफ़ोर रिमाइंडर”. ru says "сведения о вашем устройстве" ("information about your device") because a literal "your device" reads oddly. A native speaker should check these.
- **Best before vs expiry:** in several languages the app's own labels mix the two words (ko 소비기한 vs 유통기한 알림, th, tr, zh-Hant 有效日期 vs 保存期限提醒, id, ro, el). The help text uses the exact labels. The privacy text follows the label it names. The app strings may be worth aligning; that is a question for an app prompt, not this run.
- **nl:** "Used up" is the app label **Op**. It is exact, but it reads short in a sentence.
- **fr:** the privacy page uses "vous" while the fr help uses "tu", as each already does. tr and id mix the same way, each following its page.
- **fi:** Finnish case endings would change the name, so it says "Open Food Facts -tietokannasta" / "palvelulta Open Food Facts". **tr:** uses apostrophe endings ("Open Food Facts'ten"), like the page's "Apple Weather'dan".
- The rollout sentence on every page reuses that page's own Customer cards / Contacts rollout wording, made plural.

## Verify

- `npm run build`: passed, exit 0.
  - `legal OK · 2 document(s) × 28 locale(s)`
  - `help OK · 141 article(s) · locale(s) en, de, nl, sv, da, nb, fi, fr, it, es, pt, pl, cs, sk, ro, tr, el, uk, bg, ja, ko, zh-Hans, zh-Hant, th, id · 115 app routes checked`
  - `help: … lists-stock-scan — pictures come with the release help sync`
  - `build OK · 4157 pages · 4127 in hreflang clusters`
- `npm test`: passed, exit 0 (detector OK 32 cases, test-check-help OK 99 cases, help search OK 48 cases, test-blog-i18n OK 48 cases).
- `git show --stat ced80aad`: 54 files = 25 new help files + 28 legal files + `tools/check-legal.mjs`.
- The built site has no stock-scan help page; the article is only in the 25 `dist/help/*.json`. All 28 built privacy pages contain openfoodfacts.org.

## Open items for Ammar

- Deploy the website (`./deploy.sh`) when the stock app version is live. I did not deploy.
- The release help sync turns `since: 99.0.0` into the real version and adds the pictures (`mediaPending`). It can also move Customer cards to order 14, so this article sits directly after Stock lists.
- Optional: have a native speaker check the ru/ar/hi switch names, and decide whether the app's mixed best-before/expiry labels (ko, th, tr, zh-Hant, id, ro, el) should match.

## Help impact

`lists-stock-scan`: new article (hidden until the release help sync) on places, best-before dates and "Use soon", the morning reminder, scanning a barcode, and Used up / Bought again. Routes: `/lists/:id`.

DONE
