# 005 — Help sync 1.19.0 (2 of 5): open Stock scan and Customer cards; Share gift, Delete account, App colour, Rating sheet (#813 #656 #777 #843)

**Result:** done · **Commit:** `e9e6cde4` docs(help): 1.19 open stock scan and customer cards; share gift, delete account, app colour, rating sheet (#813 #656 #777 #843). Pushed to origin/main. 129 files: 8 English, 120 translations (5 per language), and the ticked `help-impact-1-19-0.md`. `./deploy.sh` was NOT run. `LIVE_APP_VERSION` stays 1.18.0.
**Step 0:** no planning docs were pending, nothing was held, so there was no docs commit. `static/assets/img/photos/` stayed untracked and untouched.

Truth used: app tag `v1.19.0+27` (`lib/` at HEAD = tag; ARB read with `git show` at the tag), daili-web main, api main (gift rules in `Referral.php` / `ReferralCounter.php` / `ShareAnswer.php`). One fresh Opus sub-agent fact-checked the English before translating. It found 3 wrong or misleading sentences and 2 optional points. The 3 are fixed; see "Fact-check".

## New articles
None. Two hidden articles were opened (below).

## Hidden articles opened (`since: 99.0.0` → `1.19.0`)
`lists-stock-scan`, `lists-customer-cards`. `since` is an English-only key, so the change is in the 2 English files. Every `dist/help/<loc>.json` now carries both with `since: 1.19.0`.
**Routes removed from "pending":** none were left. `help/routes-allowlist.json` already has `"pending": {}`, because a hidden article already covers its routes (`/customer-cards`, `/customer-cards/:id`, `/lists/:id`).

## Changed articles (English + all 24 translations, `updated` / `translatedFrom: 2026-12-10`)
- `account-delete` (#656): the new steps. Step 3 is "Tap why you're leaving, or **Skip this question**." Step 4 is "Tell us more on the next screen if you like, then tap **Continue**." Step 5 is "Type **DELETE** and tap **Delete my account**." The old "daili signs you out and emails…" step is gone. A new paragraph says the goodbye screen shows the dates, and restoring works within 30 days. The owner line is now "Own a family with other members? First tap **Choose the new owner**, or delete the family." It sits before the web line, because the web has no such button, only "Go to {family}". The web line and the "Email me once" line are shorter.
- `account-share-gift` (#813): new body.
  - The message holds your link and your code.
  - 3 steps instead of 4.
  - "Got a code?": you type it when you create your family, or in the first week in **Settings** → **Got a gift code?**. A sheet shows who it's from. A card at the end of Home and that row count the days. "Didn't count? You see that once."
  - "You get at most 12 gifts in 12 months." The cap is on the sharer's gifts only.
  - The note is shorter.
- `account-preferences` (#777): step 3 now reads "**App color**: **daili green**, **My color** or **Pick a color** (one of the 15 family colours, on app.daili.app too). Your member colour stays." I made room by cutting "The cog on the time wheel changes these too." and "; a saved 10:07 stays", and step 4 now says "a buzz when done or saved".
- `account-feedback` (#843): a new paragraph: "After an update, daili may show a sheet with **Rate Daili**, **Send feedback** and **Not now**, at most once every 120 days." The translations use the `ratingSheetRate` key. In zh-Hans that word differs from the Settings row.
- `lists-stock-scan`: besides opening it, the fact-check fix "Scanning is on phones and tablets and needs internet." (it said "phones only"). "daili keeps the code" is now lowercase.
- `related:` only, English alone: `lists-stock` now starts with `lists-stock-scan`, and `lists-shopping` gained `lists-customer-cards` (second place). That is one link from an older article to each opened one.
- Unchanged text: `lists-customer-cards` (opened only; the fact-check found every sentence true).

## Fact-check (Opus sub-agent, before translating)
- Fixed: stock-scan said "phones only", but the scan is on every Android or iOS device (`stock_scan_screen.dart:86-96`).
- Fixed: share-gift said "At most 12 gifts in 12 months". The cap is on your own gifts, and friends still get their month (api `ShareAnswer.php`, ARB `shareCapBody`).
- Fixed: the delete owner line came right after the app.daili.app line, but the web has no **Choose the new owner** (`DeleteAccountDialog.tsx`). The paragraph now comes before the web line.
- Not changed (optional): stock-scan "Tap **Scan**". The button is an icon whose tooltip is "Scan" (the ARB word).
- Not changed (optional): `lists-stock` step 4 "It's **In stock** again". A list with places shows place cards instead of an "In stock" heading. It is still true for lists without places, and `lists-stock` is at 150 words.

## Counts per language (files in the commit)
en 8 · de 5 · nl 5 · sv 5 · da 5 · nb 5 · fi 5 · fr 5 · it 5 · es 5 · pt 5 · pl 5 · cs 5 · sk 5 · ro 5 · tr 5 · el 5 · uk 5 · bg 5 · ja 5 · ko 5 · zh-Hans 5 · zh-Hant 5 · th 5 · id 5.
English words (cap 150): account-delete 149 · account-share-gift 150 · account-preferences 149 · account-feedback 133 · lists-stock-scan 148 · lists-customer-cards 150.

## Translation
Eight foreground Opus sub-agents (model opus = claude-opus-5-5), 3 locales each, used `/tmp/hs005/`: `BRIEF.md`, `labels.mjs` (the ARB at the tag), and `check-loc.mjs` (guard + labels + translatedFrom + bold count + brand + glued sentences). I waited for all of them before committing, and all 24 locales printed `OK`.
- My brand check also counted image alt text. To pass it, translators in de, nl, sv, da, nb and ko had reworded the `account-feedback` alt text, which quotes the app's About-section name ("Über Daili", "Daili 정보" …). I put those alt lines back to HEAD. "Daili" there is the app's own label, and the guard does not check alt text.
- Kept as before: many locales have "(or type delete)" after **DELETE** in step 5. English doesn't say it, but the app accepts the English word (`profileDeleteConfirmOrEnglish`).
- **ARB spot-check by hand:** de (**Frage überspringen**, **Weiter**, **Neuen Eigentümer wählen**, **Geschenkcode bekommen?**), fr (**Choisir une couleur**, **Couleur de l'app**), ja (**Daili を評価する**, **ご意見を送る**, **今はしない**), pl (**Masz kod prezentowy?**, **Udostępnij link**), el (**Παράλειψη ερώτησης**, **Συνέχεια**, **Διάλεξε τον νέο ιδιοκτήτη**). `check-loc` also checked every bold label against the ARB in all 24 locales.

## Build proof
- `npm run check:help` green: 147 articles, 25 locales, 115 app routes checked.
- `npm test` green (detector, check-help 99 cases, help search, blog i18n).
- `npm run build` exit 0: "build OK · 4157 pages"; "help: 130 of 147 article(s) on pages (live 1.18.0)". The 54 length-ratio warnings are old marketing strings, not help.
- `/tmp/hs005/proof.mjs` checked 25 locales × 2 articles. Pages found: 0, and neither article is in `sitemap.xml`. Every json carries `since: 1.19.0`, and `liveAppVersion` is 1.18.0. Control: the live `lists/stock` page exists (en, de), so the path test is real.

## Part 005 ticks
`[x]` 15 · `[=]` 3 · `[-]` 2 · `[P]` 0 · `[>]` 0. No `[ ]` is left in Part 005.
- `[=]` app 2026-12-03/003 (55aad026), api 2026-12-07/020 (f5a8c6d0), web 2026-12-06/002 (91ca7343).
- `[-]` app 2026-12-07/038: the "Love Daili?" sheet and the "Great!" reward screen are left out, because share-gift is at 150 words. `[-]` web 2026-12-07/006: its report has no Help impact part.
- For prompt 006: Part 006 has lines that this prompt already covered. They can be `[=] e9e6cde4`:
  - app 2026-12-07/035 (owner first + goodbye) and app 2026-12-08/011 (hand over inside) → `account-delete`
  - app 2026-12-08/026 and web 2026-12-08/002 (Pick a colour) → `account-preferences`
  - web 2026-12-07/017 (web delete in 3 steps) → `account-delete` web line
  - app 2026-12-09/015 (stock places switch) → `lists-stock-scan`

## Pictures owed
Format: article id · picture id · what it must show · route.
- account-preferences · account-app-colour · the Appearance sheet with **App color**: daili green · My color · Pick a color (the 15 swatches open). The alt text "with daili green and My color" must name the third choice when re-shot. · /settings
- account-delete · new (optional) · step 1 "Why are you leaving?" with the 6 answers and **Skip this question**. The current `account-delete` shot (Profile, Delete account row) is still true. · /settings/profile
- account-share-gift · new (mediaPending already) · the share page, plus the gift sheet "A gift from …" with Day 1 ✓ · Day 2 · Day 3 · Gift · /settings/share
- lists-stock-scan · new (mediaPending) · a stock list sorted by place with **Use soon** on top and dates on rows; the scan screen with **Save · next** · /lists/:id
- lists-customer-cards · new (mediaPending) · the Shopping screen's **Customer cards** row, the cards grid, and the big card at the till · /lists/shopping, /customer-cards, /customer-cards/:id
- account-feedback · new (optional) · the Rating sheet "Made by a family" with Rate Daili / Send feedback / Not now · (after What's new)

## Facts left out or not confirmed
- Left out for the 150-word cap:
  - share-gift: the "Love Daili?" ask sheet (at most once in 30 days); the full-screen reward screen ("Great!"); the share page's own "Got a gift code?" card still works; with the switch off the Settings row talks about the sharer's gift and there is no Home card; "friends still get their month".
  - delete: the 6 answer names; the start-over answer's "Create a new family" button; a plain member becomes admin first, then owner; the "Go to {family}" text button; **Download my data** on step 3 (the first line still says "Download it first").
  - preferences: the cog on the time wheel; a saved 10:07 stays.
- Not confirmed: nothing. Every sentence that was changed or opened was checked against the code.
- **For Ammar (again from 004):** `account-plus` still says "€9.99 a year", but the COMMON rules say "never prices". It was put in on purpose in `93b37e7f` (2026-10-22, "pricing finds Daili Plus"), so I left it. Your call.
- **Deploy timing:** the live articles `account-delete`, `account-share-gift`, `account-preferences` and `account-feedback` now describe 1.19.0. Deploy only on store day.

## English issues the translators raised
- share-gift: "Until it comes…": "it" means the gift and "that row" means the **Got a gift code?** row. The translators named the gift.
- share-gift: "Didn't count? You see that once." is terse. Most translators wrote "The gift didn't count?", the app's own note title. The English could say the same, but it is at the cap.
- share-gift: "Joining your family or starting another of your own never counts." Every translator read it as meant: someone joining your family, or you starting a second family yourself.
- share-gift: English has "?." after the bold **Got a gift code?**; translations drop the ".".
- delete: "shows the dates": de uses "Fristen", because "Daten" also means data.
- preferences: "App color" (label, US) next to "colours" (text). That is the help's usual mix.

## Help impact
`lists-stock-scan`, `lists-customer-cards` (opened, since 1.19.0; stock-scan note: phones and tablets); `account-delete` (new 3 steps, goodbye, Choose the new owner); `account-share-gift` (code in the message, where to type it, gift sheet, Home card + Settings row); `account-preferences` (Pick a color); `account-feedback` (Rating sheet); `lists-stock`, `lists-shopping` (related only).

DONE
