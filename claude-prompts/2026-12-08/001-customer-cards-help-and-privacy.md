# Customer cards — hidden help article (25 languages) + privacy part (28 pages) (#747)

## Goal

The app gets "Customer cards" in 1.19.0 (app prompts `2026-12-08/027`–`029`, api `009`): a family
saves the customer cards of its shops (scan, photo or typed number) in Shopping and shows the
drawn barcode at the till, also offline. The website must say what we store (privacy) and explain
the feature (help). Done = one new help article, hidden until the release help sync, in all 25 help
languages, and one new privacy paragraph on all 28 privacy pages, the build green.

This is the twin of the Contacts change — copy it: commit `5b9b77a0` (prompt
`claude-prompts/2026-11-26/003-contacts-help-privacy.md`): hidden articles with `since: 99.0.0` and
`mediaPending`, the app's own labels in every language, a new `<p id="…">` right after a related
paragraph, `tools/check-legal.mjs` guarding the anchor.

## The facts (checked by Planning Claude on 2026-12-08 in the plan, the api prompt and the app prompts — write nothing beyond them)

- Where: the Shopping screen shows a "Customer cards" row of small cards (tap one → the big card),
  "All" opens the cards screen; every shopping and stock list has a wallet button in its top bar
  that opens the cards screen. Not on to-do lists, not on wish lists.
- Add: "+" → "New customer card": **Scan** (camera), **Photo** (camera or library — Daili reads the
  code from the photo; the photo is KEPT with the card), or **Type number** (pick the barcode type:
  Code 128, EAN-13, EAN-8, UPC-A, Code 39, QR code, or No barcode). Then the shop name (required),
  a colour, an optional photo of the card, and "Only me". A card needs a code or a photo.
- At the till: the card opens full screen with the barcode drawn big on white and the number under
  it; the screen goes to full brightness while the card is open and back when it closes. "Photo"
  shows the photo of the card. It opens with no internet (the app keeps a copy of the cards and
  their photos on the phone). Adding, changing and deleting need internet.
- Sharing: every member of the family sees and may change or delete a card; an "Only me" card is
  seen only by the person who added it, and only that person can switch "Only me".
- Change / delete: the card's "⋯" → Change / Delete; delete asks once and cannot be undone.
- Phones and tablets only — not in the web app, not on wall screens, TRMNL, widgets, the watch, the
  daily summary or connected AI apps. No push, nothing in the activity list. Free for everyone,
  photo too.
- **Stored on our server (EU, like other family content):** the shop name, the card number and its
  barcode type, the colour, "Only me", the photo of the card if one was added (hidden information
  such as location removed first; made smaller), who added it and when. Legal basis like the other
  family content (performance of the contract, Art. 6(1)(b) GDPR — use the wording the page already
  uses for contacts).
- **On the phone:** a copy of the cards and their photos, outside the phone's backup, deleted at
  sign-out.
- **Deleted when:** someone in the family deletes the card; all cards go with the family. "Only me"
  cards go when the person who added them leaves the family, or when their account is deleted
  (section 8 grace period, as contacts say it); shared cards stay with the family.
- Data export: the cards a person added are in their data export (without the photo).
- We never contact the shop, never read points or offers, never use the number for advertising.

## Scope

- In: `help/<25 locales>/lists/customer-cards.md` (new, topic `lists`) and whatever the Contacts
  commit touched for a new hidden article (e.g. `help/*/_ui.json` only if a new article needs it —
  a new TOPIC is NOT wanted, it lives under Lists); `legal/privacy.en.html`, `legal/datenschutz.de.html`
  and every other `legal/privacy.*.html` (28 pages); `tools/check-legal.mjs` (one guard line).
- Out: every other help article (do not edit the shopping or stock articles), blog, the Terms,
  `content/*.json`, the app. Do not touch `static/assets/img/photos/` (untracked files of another
  chat) — leave them untracked, do not commit them; if Step 0 would stop because of them, go on.

## Requirements

1. **Help article** `lists-customer-cards`, topic `lists`: title "Customer cards: show them at the
   till" (German "Kundenkarten: an der Kasse zeigen"), a one-line summary, keywords (customer card,
   loyalty card, store card, membership card, barcode, QR code, scan, till, checkout, Payback, wallet
   — and the usual words in each language), `routes:` every customer-card route the app's
   `RoutePaths` holds after app prompt 029 (`/customer-cards`, `/customer-cards/:id`, and any other
   the app added — `tools/check-help.mjs` must be green), `tryIt: /customer-cards`,
   `since: 99.0.0`, `updated:` today, `mediaPending: pictures come with the release help sync`,
   an `order` after the stock article, `related: lists-shopping, lists-stock`. Body: short sections
   — Add a card (the three ways), At the till (brightness, offline, photo), Only me, Change or
   delete. Use the app's own button labels in each language (`tools/glossary.mjs` / the app ARB
   files), plain short sentences like the other list articles. English and German by hand; the
   other 23 translated.
2. **Privacy** `<p id="customer-cards"><strong>Customer cards (optional).</strong> …</p>` right
   after `id="contacts-you-save"`, built ONLY from the facts above, the same style as the contacts
   paragraph (it may start with "Customer cards is being rolled out with a new app version, so it
   may not be offered to you yet."). If the page has a list of "family content" types (contacts were
   added to one), add "customer cards" there too. English and German by hand (German informal
   "du", authoritative); the other 26 translated. "Last updated" (text + `datetime`) = the day of
   this run on all 28 pages.
3. `tools/check-legal.mjs`: a guard for `id="customer-cards"` on every privacy page, the way
   `CONTACTS_MUST_CONTAIN` does it.
4. Check every file yourself: one new paragraph per privacy page, nothing else changed in the legal
   files but the date (and the family-content list if there is one). You may use sub-agents for the
   translations (model Opus 5.5, foreground); wait for all of them before the build.

## Constraints

- Write nothing the facts do not carry: no shop names as partners, no "secure" or "encrypted"
  claims, no numbers of users.
- `decisions/loyalty-cards.md` (in the app repo) is the rule file — the text must not contradict it.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked"
  unless the run really is blocked.

## Verify

- `npm run build` passes (`legal OK · … 28 locale(s)`, the help check green, `build OK`).
- `npm test` passes.
- `git diff --stat`: 25 new help files, 28 legal files, `tools/check-legal.mjs` (+ `_ui.json`
  files only if needed).

## Commit & push

- Conventional Commit, e.g. `docs(help,legal): Customer cards — hidden help article (25) + privacy part (28) (#747)`;
  body includes `Prompt: claude-prompts/2026-12-08/001-customer-cards-help-and-privacy.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step, after 1.19.0 is live).

## Report

- `claude-reports/2026-12-08/001-customer-cards-help-and-privacy.md` (`mkdir -p`; file-write tool;
  `wc -c` not zero). Record the article id and its routes, the English privacy paragraph word for
  word, every page that needed a non-copy wording, the build lines, the commit SHA, pushed or not.
- Open item for Ammar: deploy the website after the app 1.19.0 is live; the release help sync turns
  `since: 99.0.0` into the real version.
