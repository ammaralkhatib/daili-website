# Stock lists 2 — hidden help article (25 languages) + privacy lines (28 pages) (#611)

## Goal

The app gets three things in stock lists (api `2026-12-09/004`–`005`, app `015`–`017`, web `003`–`004`):
**places** (fridge, freezer, pantry), a **best-before date** per item with a morning reminder, and a
**barcode scan** that fills in the product name from Open Food Facts. The website must explain it (help)
and say what we store and who we ask (privacy). Done = one new help article, hidden until the release
help sync, in all 25 help languages, and the stock paragraph of all 28 privacy pages extended; the build
green.

Copy the house pattern of the Customer cards change: commit `f2f2e9a6` (prompt
`claude-prompts/2026-12-08/001-customer-cards-help-and-privacy.md`): a hidden article with
`since: 99.0.0` and `mediaPending`, the app's own labels in every language, `tools/check-legal.mjs`
guarding the text.

## The facts (checked by Planning Claude on 2026-12-09 in the plan and the api / app prompts — write nothing beyond them)

- **Places:** each stock list can have its own places (you name them; suggestions Fridge, Freezer,
  Pantry; a drawer is just a name like "Freezer · drawer 2"). One place per item, or none. The list is
  sorted by place. Add them from the card "Where do you keep things?" on top of the list, or ⋯ →
  **Places** (rename, reorder, delete; deleting a place keeps its items, with no place). After shopping
  an item comes back to the SAME place.
- **Best-before date:** long-press an item (or tap **Add date** on its row) → **Best before**: "+3 days",
  "+1 week", "+1 month" or "Pick a date". Items 3 days before their date (or later) move to **Use soon**
  on top of the list; the list card says "4 use soon". When an item is bought again (back in stock) its
  date is cleared — set the new one.
- **The reminder:** one push in the morning (about 8:00) when food enters "Use soon" and again on its
  day; quiet on the days between; at most one a day. Switch: Settings → Notifications → **Best-before
  reminders** (on by default).
- **Scan (phones only):** in a stock list tap the **Scan** button next to the add field, hold the
  barcode in the frame. Found → the name is filled in ("Product data: Open Food Facts"), pick place and
  date, **Save · next** scans the next one. Not known → type the name; Daili keeps the code, so next time
  it knows it. A code that is already in the list opens that item: **Used up** (it goes on the shopping
  list) or **Bought again** (back in stock, then a new date). Needs internet.
- Web app (app.daili.app): shows places and dates and can change them; no scanning.
- Free for everyone.
- **Data (privacy):** we store on our server the place names of a list, the place, the best-before date
  and the barcode of an item, and whether its name came from Open Food Facts. For the reminder we store
  the day we last sent it and which items it already named (deleted with the item or the account).
  When you scan, the app sends ONLY the code to our server; our server asks Open Food Facts (an open,
  free food database, openfoodfacts.org) for the product name — Open Food Facts never gets your name,
  your account or your device. We keep found product names per code in a shared list (cache) with NO
  information about who scanned. Product data from Open Food Facts is under the Open Database License
  (ODbL). The camera picture is never stored or sent — only the code.

## Scope

- In: `help/<25 locales>/lists/stock-scan.md` (new, topic `lists`); `legal/privacy.en.html`,
  `legal/datenschutz.de.html` and every other `legal/privacy.*.html` (28 pages);
  `tools/check-legal.mjs` (one guard line).
- Out: the existing `lists-stock` article and every other article, blog, Terms, `content/*.json`, the
  app. Do not touch `static/assets/img/photos/` (untracked files of another chat) — do not commit them;
  if Step 0 would stop because of them, go on.

## Requirements

1. **Help article** `lists-stock-scan`, topic `lists`: title "Stock lists: scan, best-before dates and
   places" (German "Vorratslisten: scannen, Haltbarkeit und Orte"), a one-line summary, keywords
   (barcode, scan, best before, expiry date, use by, fridge, freezer, pantry, places, Open Food Facts —
   and the usual words in each language), `routes: /lists/:id`, `tryIt: /lists/shopping`,
   `since: 99.0.0`, `updated:` today, `mediaPending: pictures come with the release help sync`, an
   `order` right after `lists-stock`, `related: lists-stock, lists-shopping`. Body: short parts —
   Places, Best-before date and "Use soon", The morning reminder, Scan a barcode, Used up / Bought again.
   The app's own labels in each language (`tools/glossary.mjs` / the app ARB files — the new keys come
   from app prompts 015–017). English and German by hand; the other 23 translated; the word limits of
   `tools/check-help.mjs` hold.
2. **Privacy:** extend the existing `<p id="stock-lists">` paragraph on all 28 pages with the "Data"
   facts above (it may say "These parts are being rolled out with a new app version, so they may not be
   offered to you yet."). If the page lists the services we send data to (processors / third parties),
   add Open Food Facts there with the same facts (code only, no personal data). English and German by
   hand (German informal "du", authoritative); the other 26 translated. "Last updated" (text +
   `datetime`) = the day of this run on all 28 pages.
3. `tools/check-legal.mjs`: a guard that every privacy page's stock paragraph names Open Food Facts (the
   way `CONTACTS_MUST_CONTAIN` does it).
4. Check every file yourself. You may use sub-agents for the translations (model Opus 5.5, foreground);
   wait for all of them before the build.

## Constraints

- Write nothing the facts do not carry: no "secure" or "encrypted" claims, no numbers.
- Rule files (app repo): `decisions/stock-lists.md`, `decisions/nutrition.md` — the text must not
  contradict them. Do not mention the Nutrition feature (it is not released).
- Trap for the report: never write a line that starts with "status" and holds the word "blocked" unless
  the run really is blocked.

## Verify

- `npm run build` passes (legal OK for all locales, the help check green, `build OK`). `npm test` passes.
- `git diff --stat`: 25 new help files, 28 legal files, `tools/check-legal.mjs`.

## Commit & push

- `docs(help,legal): stock scan, best-before dates, places — hidden help (25) + privacy (28) (#611)`; body
  includes `Prompt: claude-prompts/2026-12-09/001-stock-scan-help-and-privacy.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report

- `claude-reports/2026-12-09/001-stock-scan-help-and-privacy.md` (`mkdir -p`; file-write tool; `wc -c` not
  zero). The article id + routes, the English privacy text word for word, pages that needed a non-copy
  wording, the build lines, SHA, pushed or not.
- Open items for Ammar: deploy the website when the stock app version is live; the release help sync turns
  `since: 99.0.0` into the real version and adds the pictures.
