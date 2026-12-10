# 007 — Help sync 1.19.0 (4 of 5): Widgets (Month, lock screen), Apple Watch, document scan, glass folders (#709 #682 #533)

**Result:** done · **Commit:** `9ed53727` docs(help): 1.19 widgets (Month, lock screen), Apple Watch, document scan, glass folders (#709 #682 #533). Pushed to origin/main. 251 files: 10 English (2 new), 240 translations (10 per language, 2 of them new), and the ticked `help-impact-1-19-0.md`. `./deploy.sh` was NOT run. `LIVE_APP_VERSION` stays 1.18.0.
**Step 0:** no planning docs were pending, nothing was held, so there was no docs commit. `static/assets/img/photos/` stayed untracked and untouched.

**Truth used:** app tag `v1.19.0+27`, read with `git show`:
- ARB files; the iPhone widget strings `ios/FamCanvasWidgets/Localizable.xcstrings` (all 24 languages have the widget names); Android `res/values*/strings.xml`.
- Widget code (iOS + Android), the Watch app, and the documents / photos / vault code.

Four Opus 5.5 sub-agents read the code: one each for widgets, Watch + vault, and welcome + weather, plus one fact-check of the finished English. The fact-check found 8 problems; I fixed 7 before translating (see "Facts" below). Eight Opus 5.5 translators then did 3 languages each, and all 24 passed my per-language check on the first round.

## New articles (since 1.19.0, `mediaPending`, routes `/`)

`anywhere-widgets-month` — **The Month widget**
> The **Month** widget shows a whole month of your calendar.
>
> 1. Add it like any daili widget. On iPhone, pick the large size (on iPad also extra large). On Android, it takes 4×4; you can make it smaller, down to 3×3.
> 2. Tap the arrows at the top to switch the month, from last month to 3 months ahead.
> 3. Tap **Today** or the month name to go back to this month.
> 4. Tap a day to open it in the calendar. **+** adds an event.
>
> On Android, the widget's settings (when you add it, or long-press and Reconfigure) have **Background** to make it see-through (100, 75, 50, 25 or 0 %). On a narrow widget, days show dots and there is no **+**.
>
> Note: On iPhone, the arrows need iOS 17 or later. Each night, the widget goes back to this month.

`anywhere-widgets-lock-screen` — **Widgets on your iPhone lock screen**
> On iPhone, daili widgets can sit on your lock screen.
>
> 1. Press and hold the lock screen, then customize it.
> 2. Tap the widget area under the time and find daili.
> 3. Pick the widgets you want.
>
> Circles: **To-dos** and **Shopping** with how many are open, **Habits** as a ring (like 4/9), and a **New note** button.
>
> Boxes: **Next up**, **Today** (the next three events of today), **To-dos** (how many are due and the first two), **Shopping** (the list and its things), **Dinner** (tonight's dinner) and **Birthday countdown** (the next birthday, in how many days).
>
> **Next up** also fits the line by the date.
>
> Names can stay hidden until you unlock. Signed out, they show a dash (not **New note**).
>
> Note: Lock-screen widgets always show your active family. Android has no lock-screen widgets.

**Why two new articles:** `anywhere-widgets` was already at 150 of 150 words, so the Month widget and the 8 lock-screen widgets could not fit in it.

**`related:` links:** `anywhere-widgets` now starts with `anywhere-widgets-month, anywhere-widgets-lock-screen`. That is one link from an older article to each new one. `anywhere-widgets` also has the pointer line "See **Widgets on your iPhone lock screen**."

No hidden article opened. No route was removed from "pending" (none needed).

## Changed articles (English + all 24 translations, `updated` / `translatedFrom: 2026-12-10`)
- `anywhere-widgets` (#709):
  - **Month** is in the widget list.
  - New: "On Android, bigger Calendar, Next up, Shopping, To-dos and Habits widgets scroll."
  - The Calendar widget "hides events that are over".
  - The lock-screen paragraph is now a pointer to the new article.
  - Cut for room: "(4 buttons you choose)" and the offline-ticks sentence.
- `anywhere-widgets-settings` (#709, #429): new **Calendar** line: **Show** is **Everyone**, **Mine + no one assigned** or **Only mine**, plus **Show the week** on a big one. The intro line is gone, the other lines are shorter, and the summary is new.
- `anywhere-watch` (#682):
  - The pages are **Up next**, **Shopping**, **To-dos**, **Habits**.
  - New: "**Shopping** shows all your lists; a dot marks the last one opened. **To-dos** shows yours and nobody's, dated or not."
  - **Add item** is "in a list".
  - Step 1 is shorter, and the note is one sentence.
- `vault-documents` (scan, #533):
  - Step 3 adds **Scan document**.
  - New: "Scan in one tap: the small button above **+**, or above the folder button, then pick a folder. It finds the edges, straightens each page and saves one PDF."
  - The alt text says "glass folders". The intro line is gone, and steps 4–5, the Send line and the note are shorter.
- `vault-photos` (#533): step 5 is now "**All photos**, the first folder, shows every album's photos together." The alt text says "glass folders, All photos first".
- `vault-sharing`:
  - Step 1: ⋮ "(or inside it)".
  - New: "Pull down inside to check. A loading sign: this phone is getting the file. A clock: it waits for a family phone or Wi-Fi."
  - The intro line, the quoted "Waiting for…" line and "A new phone waits too." are gone.
- `start-sign-in` (welcome screen): step 1 is now "Open daili. The first time, tap **Get started** or **I already have an account**."
- `start-create-family`: only the alt text changed, to "The Welcome screen after you sign in. …". The first-start screen has no Create button any more.

**Older gaps the translators fixed on the way** (needed for the bold count to match English):
- `vault-sharing` step 1 lacked a bold **Edit** in most languages.
- "Birthday countdown" and "Tonight's dinner" were plain text in `anywhere-widgets` in nl, da, nb, fi, fr, it, es, cs, tr, el, uk, ko, zh-Hans and zh-Hant.
- **Edit Widget** was plain text in pl, cs, sk, ro and id.
- th: the widget **Next up** now uses the widget's own word (ถัดไป).

## Counts per language
Each of the 24 languages: 8 changed + 2 new = 10 files. English: 8 changed + 2 new.
English word counts (cap 150): widgets 150, widgets-settings 150, watch 149, documents 148, photos 150, sharing 150, sign-in 148, create-family 150, widgets-month 138, widgets-lock-screen 129.

## Build proof
- `/tmp/hs007/check-loc.mjs` printed OK for all 24 languages. It checks the guard, the app labels, `translatedFrom`, the bold count, the brand, the lock-screen pointer, forbidden words and glued sentences. A script also confirmed that image lines changed only in documents, photos and create-family, and that sign-in and create-family changed only their one line plus the date.
- `npm run check:help` is green: "help OK · 149 article(s) · 25 locales · 115 app routes checked". There are no "older than English" warnings.
- `npm test` is green: detector 32, check-help 99, help search 48, blog i18n 53.
- `npm run build` exit 0:
  - "build OK · 4157 pages"
  - "help: 130 of 149 article(s) on pages (live 1.18.0)"
- The built pages have the new words: "Mine + no one assigned" in `dist/help/anywhere/widgets-settings/`, "Scan document" in `vault/documents/`, and "I already have an account" in `start/sign-in/`.
- The two new articles are in `dist/help/en.json`; they get no pages until `LIVE_APP_VERSION` is 1.19.0. `de.json` has "Dokument scannen" and "Widgets auf deinem iPhone-Sperrbildschirm".
- **Spot check against the app words** (de, fr, pl, el, ja): **Get started**, **I already have an account**, **Today**, **Up next**, **Scan document**. All match, e.g. de **Los geht’s** / **Ich habe schon ein Konto** / **Dokument scannen**; pl **Zaczynamy** / **Mam już konto** / **Zeskanuj dokument**; ja **はじめる** / **書類をスキャン**.

## Part 007 ticks
`[x]` 26 · `[=]` 9 · `[-]` 9 · `[P]` 3 · `[>]` 0. No `[ ]` is left in Part 007.
- `[-]`:
  - The 7 Nutrition lines: not on in 1.19.0; the articles stay `since: 99.0.0`.
  - app 050 and 058: the optional "Family" group line for a large To-dos widget on **Mine** — widgets-settings is at the cap.
- `[=]`:
  - welcome 010 and 012, widgets 048, 049, 051, 052, 053: no article describes those looks.
  - weather 090: every sentence of `start-weather` was checked at the tag and is still true, including ⋯ → **Hide weather on Today**.
  - api 040: `calendar-shift-plan` never says start and end must differ.
- `[P]`: glass folders 006 and 009, widgets 059.

## Pictures owed
Format: article id · picture id · what it must show · route.
- anywhere-widgets · (mediaPending) · **widget (manual)**: a home screen with daili widgets in the new look · `/`
- anywhere-widgets-month · (mediaPending, new) · **widget (manual)**: the Month widget on a home screen (iPhone large; optionally Android see-through) · `/`
- anywhere-widgets-lock-screen · (mediaPending, new) · **widget (manual)**: an iPhone lock screen with daili circles and boxes · `/`
- anywhere-widgets-settings · (mediaPending) · **widget (manual)**: the Edit Widget sheet, best of the Calendar widget with **Show** · `/`
- anywhere-watch · watch-shopping · the shopping page as the list of lists (re-run `tool/watch-shots.sh`). Its alt text "The Groceries list on the watch, with Add item at the top." describes level 2: if the new shot shows level 1, the alt text must change too (all languages) · watch
- anywhere-watch · watch-todos (check) · the To-dos page with mine + nobody's to-dos; the alt text "two open tasks, due today and tomorrow" stays true if the shot does · watch
- vault-documents · vault-documents · glass folders, the tag inside a folder, a document picture, and the small scan button above the folder button; the ⋮ on the first folder circled (the alt text already says "glass folders") · `/documents`
- vault-photos · vault-photos · glass folders with **All photos** first and the thin line on the front photo; the ⋮ on the first album circled · `/photos`
- start-create-family · start-create-family (check) · must be the "Welcome, {name}!" screen after sign-in with **Create a family or group** circled — not the new first-start tile screen · `/onboarding`
- start-sign-in · start-sign-in / start-register (check) · if either shot shows the old first-start slides, re-shoot · `/login`, `/register`

## Facts: what the fact-check changed, what I left out
**The fact-check fixed:**
- "medium and tall widgets scroll" was too wide. Dinner, Quick add, Quick note, Birthday and Month don't scroll, so the sentence now names the five that do.
- The welcome screen shows only once per phone, so sign-in step 1 says "The first time".
- On Android 8–11, Month **Background** is set only when you add the widget.
- **New note** shows no dash when signed out.
- The documents folder button has no text, so the article says "the folder button (**New folder**)".
- The clock also means "Waiting for Wi-Fi".
- Lock-screen names "can" stay hidden: it depends on iOS privacy, and the code alone can't prove it is always.

**Left out for the 150-word cap:**
- Widgets: the large To-dos widget on **Mine** also lists the family's to-dos under **Family**; offline ticks are sent later; iPhone widgets show "+N more".
- Watch: up to 50 to-dos then "+N"; at most 20 lists; "‹ Shopping" goes back; Siri was never written.
- Documents: the 2 % edge trim; **Save scan in which folder?** by name; scans of up to 30 pages.
- Welcome: "tap a tile to see what a feature does".

**Not confirmed:** "the server deletes files after 30 days at most" (an unchanged sentence) is not visible in app code.

**Translators' English notes:**
- "It finds the edges…" has an unclear subject. de/nl/sv/id wrote "daili", pl/cs "the scanner", the rest "it". All are fine.
- "Signed out, they show a dash" was read as the widgets.
- "how many are due" was read as due / to do.
- The brief wrongly said documents step 2 lost a word (it was step 1 of photos). The translators saw that and left step 2 as it was.
- A da translator used `sed -i` once on two `translatedFrom` lines (the brief said not to). The result is correct and the check passed.

## Deploy timing
`anywhere-widgets` now points to the lock-screen article, which has no page until `LIVE_APP_VERSION` is 1.19.0. The changed live articles also describe 1.19.0: Month, scan, the welcome screen. So deploy only on store day, with the version bump.

## Help impact
`anywhere-widgets-month` (new), `anywhere-widgets-lock-screen` (new), `anywhere-widgets`, `anywhere-widgets-settings`, `anywhere-watch`, `vault-documents`, `vault-photos`, `vault-sharing`, `start-sign-in`, `start-create-family` (all changed in English and the 24 translations, as listed above).

DONE
