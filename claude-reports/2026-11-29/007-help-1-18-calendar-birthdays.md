# 007 — Help sync 1.18.0 (4 of 5): Calendar and Birthdays

**Result:** done · **Commit:** `46a5af26` docs(help): 1.18 calendar and birthdays — event island, shift plan, day weather, Save to default (#257 #298 #335). It has 226 files (9 articles × 25 languages + `help-impact-1-18-0.md`) and is pushed to origin/main (`9de75998..46a5af26`). This report follows in its own `docs(report)` commit. `./deploy.sh` was NOT run. `LIVE_APP_VERSION` is still 1.17.0. No picture file was touched.
**Step 0:** `9de75998` docs(plan): sync planning docs (prompt 009), pushed. No commits were held, and `main` was equal to `origin/main`. `static/assets/img/photos/` stayed untouched and unstaged, as in earlier runs.

Facts come from the app at HEAD (`644f100f`), daili-web (`378bd02`) and the api (`f3ad7180`). Words come from `app_<arb>.arb`.

## Per article (English, short)

- **calendar-reminders** (150 words): new paragraph for the event island (#257). On iPhone (iOS 17.2+, Live Activities on), a reminder up to 1 hour before an event shows on the lock screen and Dynamic Island instead of a banner. Switch: **Next event on lock screen & Dynamic Island** in **Settings** → **Notifications**. `related:` + notifications-choose.
  - The "up to 1 hour" is new. The code only does it then: api `EventIslands::MAX_MINUTES_BEFORE = 60`, never for all-day events, and a "1 day before" stays a banner. The switch row only shows on iOS 17.2+ with Live Activities on, and it is on by default.
- **notifications-choose** (150): the same island line, after the "Someone is going shopping" paragraph. `related:` + calendar-reminders.
- **calendar-shift-plan** (149), #298:
  - Step 2: "The first time, tick ready shifts and tap the add button under them. Or tap **Make your own shift**." The add button is not quoted, because its label changes with the count ("Add 1 shift / Add N shifts").
  - New: "**New shift** offers the ready shifts you don't have yet."
  - The web has the same flow (`ShiftsFirstTime.tsx`).
- **calendar-views** (149):
  - Step 2: "**Shift plan** plans your shifts." It is the last row of the View sheet and not a view, so "seven views" stays.
  - "This phone keeps your filters per family." (#446, app 045)
  - "**Meals at their time** shows meals at their hour." (#335)
  - `related:` + calendar-shift-plan, meals-meal-times. Before this, e22b4968 linked shift plan only from calendar-add-event.
- **calendar-two-way** (150):
  - Step 3: "allow it once for that account" (app 078).
  - Step 4: "**Make default** sets the **Default** calendar." The web has the same labels (en.ts `saveToMakeDefault`).
  - The private sentence now ends "**Save to** with the calendar's name: your family sees it."
  - Keyword + "make default". Still Google only: no "Outlook" in any `two-way.md`.
- **calendar-phone-calendars** (150):
  - Step 2: **Calendars on this iPhone** (the app renamed the iPhone row in 038; this is live and not iCloud).
  - Step 3: "**Google Calendar** or **Outlook**: tap **Connect**, sign in, pick calendars. Up to 3 accounts each." This is connect to read, which is live. Nothing says Outlook events can be changed.
  - Title, summary and keywords name Outlook. The keyword "refresh" made room.
- **calendar-import** (141): step 3 "Under **For all events**, pick one **Category** and who they're **For**." This is shown only for a file with events.
- **start-weather** (149):
  - "In **Calendar**, today's or a coming day's sheet (or the tablet's day panel) shows hourly weather under the date, today from **Now**."
  - The alt text of `calendar-day-weather` is now "Today's day sheet with the weather hour by hour under the date, starting with Now. The hours row is circled."
- **birthdays-add** (132):
  - Steps 3–4: tap **Date** and turn the wheels. **Show year**, then tap **Date** again for the year.
  - New paragraph: **Share as calendar file** in a birthday's menu, and the gear on **Birthdays** → **Share all as calendar file**.
  - Keywords + share, calendar file.
- **calendar-add-event**: unchanged. "Save to" is explained in calendar-two-way, and its `related:` already has calendar-shift-plan.

## Sentences cut (word cap)

- views: "Pull down on any view to reload it." · "like school holidays" · the stripes line shortened ("Nobody picked:" → "else").
- shift-plan:
  - Intro "Save your shifts once, then tap days to plan them." The summary says it.
  - The note's "If it fails, unsaved days keep their dots." Step 4 already says unsaved days show a dot.
- reminders:
  - Intro "A reminder is a notification before the event starts."
  - **The all-day paragraph** ("**Morning of (9:00)**, **1 day before (9:00)**, **1 week before (9:00)**"). The picker shows these options.
  - "Under **Reminders**".
  - "on this phone". The fact-check showed it was wrong: **Event reminders** is an account switch, checked for every device.
- notifications-choose: "**Budget alerts**" from the step 2 examples · "where you want to hear what others do" · "until they end" · "(the gear in **Calendar**)".
- two-way: "first" (in "asks first").
- phone-calendars: two "then", one "the", one "or" · "changes arrive by themselves".
- import: "the settings button (the gear)" → "the gear" · "or your downloads" · "Some repeat rules can't be copied, so those events are added once."
- weather: the note's "More in the privacy policy on daili.app."

## Fact-check (1 Opus sub-agent, before translating, in the foreground)

It found these errors in my first English, all fixed before translating:
1. The island replaces only reminders up to 1 hour before an event, not every reminder.
2. "none arrive on this phone" is wrong, because Event reminders is per account.
3. **Now** is only today's first column.
4. **Show year** only switches the year on. You tap **Date** again to pick it.
5. "shares it in Google" sounded like sharing with Google contacts.
6. Dropping "here" from "**Hide weather on Today** here" made it read like a ⋯ on Today, so I put "here" back. That menu is on the Weather screen; this is 006's sentence.

## Translations

- 24 languages × 9 files, done by **8 foreground sub-agents (3 languages each)**. All of them, plus the fact-checker, ran on Opus: the Agent tool's `opus` model choice, which is Opus 5.5 (`claude-opus-5-5`). I waited for all 9 to finish before any check, build or commit.
- Kit in `/tmp/help118d/`: BRIEF.md, en-diff.patch, labels.mjs, check-loc.mjs.
  - check-loc checks the guard, `translatedFrom`, the size, and that every bold label is an ARB value.
  - The BRIEF names the right ARB key wherever several match, e.g. `twoWaySaveToMakeDefault`, not `familySwitcherMakeDefault`; `weatherNow`, not `todaySheetNow`.
- My own re-check on disk (`check-all.mjs`): all 24 "all clean". No `related` in any translation, no "family planner" in el/uk/bg, no missing space after a full stop. `git status`: exactly 225 help files + the help-impact file. No stray paths, and no glossary rewrite.
- Translator notes (none blocks anything):
  - **fr, it, bg:** the ARB uses one word for both **Make default** and **Default** (fr "Par défaut", it "Predefinito", bg "По подразбиране"), so step 4 reads repetitive there. Both labels are still exact.
  - **pt:** the ARB's share labels are European Portuguese ("Partilhar como ficheiro de calendário"), while the rest of the pt app is Brazilian. The help uses the ARB words. The ARB strings may need a fix (app side).
  - **"For" in import:** where the label can't take the grammar, translators named it as a field (pl/cs/uk/bg "w polu **Dla**", sk "pri **Pre**") or put it in brackets (fr/it/es/el).
  - **"Live Activities"** (not bold) is in Apple's words from the translators' memory, e.g. de Live-Aktivitäten, fr Activités en direct, es Actividades en directo, ja ライブアクティビティ, zh-Hans 实时活动. Not checked against Apple's own strings. "Dynamic Island" follows each ARB.
  - **pl/cs import** keep their existing bold screen name ("Import pliku kalendarza", "Import souboru kalendáře"). It differs slightly from the ARB, but it was already there before this run.
  - **el/uk `two-way-outlook.md`** keywords say "edit outlook event". That is the hidden Outlook article itself (by design), not touched.
- **My spot-check, 5 languages against their ARB** (I read the diffs):
  - de: reminders, views, birthdays-add — **Nächster Termin auf Sperrbildschirm & Dynamic Island**, **Dienstplan**, **Mahlzeiten zu ihrer Uhrzeit**, **Datum**, **Als Kalenderdatei teilen**.
  - fr: two-way, phone-calendars — **Calendriers sur cet iPhone**, **Connecter**, **Enregistrer dans**.
  - pl: import, shift-plan — **Dla wszystkich wydarzeń**, **Utwórz własną zmianę**, **Nowa zmiana**.
  - el: reminders, notifications-choose — label = ARB `settingsNotifyEventLiveActivity`.
  - ja: weather — **今** = `weatherNow`.

**Body size per language** (counted like the guard; caps: en 150 words, translations 210 words, ja/ko 600, zh 450, th 900 characters):

| | views | shift-plan | reminders | two-way | phone-calendars | import | weather | add | choose |
|---|---|---|---|---|---|---|---|---|---|
| en | 149w | 149w | 150w | 150w | 150w | 141w | 149w | 132w | 150w |
| de | 174w | 167w | 166w | 161w | 162w | 149w | 172w | 138w | 148w |
| nl | 179w | 187w | 170w | 166w | 167w | 149w | 163w | 145w | 158w |
| sv | 157w | 162w | 162w | 161w | 165w | 153w | 156w | 131w | 160w |
| da | 158w | 158w | 174w | 160w | 159w | 150w | 157w | 129w | 156w |
| nb | 159w | 156w | 168w | 162w | 160w | 146w | 154w | 131w | 150w |
| fi | 139w | 133w | 130w | 131w | 134w | 118w | 122w | 106w | 120w |
| fr | 186w | 170w | 165w | 176w | 190w | 164w | 182w | 138w | 184w |
| it | 185w | 163w | 163w | 162w | 174w | 150w | 172w | 125w | 181w |
| es | 191w | 171w | 168w | 165w | 172w | 152w | 189w | 136w | 179w |
| pt | 180w | 170w | 163w | 161w | 174w | 157w | 183w | 147w | 174w |
| pl | 160w | 134w | 144w | 156w | 158w | 144w | 143w | 120w | 155w |
| cs | 162w | 142w | 146w | 156w | 153w | 145w | 146w | 125w | 150w |
| sk | 160w | 140w | 146w | 153w | 151w | 143w | 152w | 124w | 154w |
| ro | 169w | 166w | 167w | 161w | 170w | 154w | 164w | 148w | 177w |
| tr | 159w | 134w | 143w | 151w | 152w | 121w | 149w | 133w | 141w |
| el | 187w | 170w | 159w | 182w | 173w | 148w | 177w | 134w | 171w |
| uk | 153w | 134w | 140w | 151w | 143w | 143w | 142w | 121w | 156w |
| bg | 156w | 139w | 154w | 158w | 154w | 138w | 149w | 128w | 163w |
| ja | 471c | 481c | 512c | 514c | 526c | 426c | 449c | 381c | 523c |
| ko | 402c | 389c | 392c | 455c | 446c | 337c | 362c | 300c | 382c |
| zh-Hans | 337c | 316c | 322c | 356c | 364c | 289c | 314c | 226c | 316c |
| zh-Hant | 346c | 312c | 323c | 364c | 377c | 296c | 319c | 233c | 318c |
| th | 627c | 530c | 632c | 626c | 623c | 530c | 603c | 417c | 647c |
| id | 153w | 141w | 146w | 150w | 145w | 135w | 151w | 124w | 144w |

## Verify (all in the foreground)

- `npm run check:help` → `help OK · 130 article(s) · 25 locale(s) · 100 app routes checked`, no warning, no "older than English".
- `npm run build` → exit 0:
  - `help: 115 of 130 article(s) on pages (live 1.17.0) · 14 topic(s) · en.json 130 articles, 16 tips, 3 checklist · PUBLIC`
  - `build OK · 3759 pages · 3728 in hreflang clusters` · `detector OK · 32 cases · 28 locale(s) built` · `help search OK · 38 cases · 2 built page(s)`
  - The run printed "54 warning(s)", the same count as run 006. They are all marketing copy length-ratio lines from check-content (e.g. `fr home.alt.p_market`), none from help.
- **Build proof** (`/tmp/help118d/verify-dist.mjs`):
  - All 25 `dist/help/<loc>.json` carry the 9 articles (130 articles each), with the island line in calendar-reminders.
  - `calendar-two-way-outlook` and `calendar-connect-icloud` are `since 99.0.0` in all 25, and no article links to them.
  - No page folder exists for shift-plan, two-way-outlook or connect-icloud: the 1.18 links stay hidden while 1.17.0 is live.
- **Grep:**
  - `grep -il "outlook\|microsoft" help/*/calendar/two-way.md` → nothing (exit 1).
  - `since: 99.0.0` is still in `help/en/calendar/two-way-outlook.md` and `connect-icloud.md`.
  - No `related:` in `help/en` points to either.
- Part 007 of `help-impact-1-18-0.md` is ticked: 41 headings, none `[ ]` left (21 `[x]` done · 8 `[=]` already true · 12 `[-]` skipped, each with its reason).
- No `CHANGELOG.md` line, because this repo has none.

## Pictures owed

- **`calendar-day-weather`** (start-weather, all languages): the picture still shows the old "16° / 7°" pill at the top right. It needs a new capture of the hours row (same key `help.calendar.dayWeather`). Until then, the new alt text describes the new screen and not the old picture.
- **`calendar-other-calendars`** (phone-calendars + import): the Add a calendar sheet now says "Calendars on this iPhone" and has an Outlook row. Please check it on the re-shoot.
- **`birthdays-reminders`** (Edit celebration screen): the form now has one "Date" row. Check whether the shot shows the old Month / Day boxes.
- Still `mediaPending`: calendar-shift-plan, calendar-two-way.

## Facts I could not confirm / left out

- **Outlook connect on production:** the code shows the Outlook tile only when the server lists it, which needs the Azure keys in prod `.env`. I can't see that file. The prompt and the 1.18 changelog say it is live. Please make sure before the store day.
- Left out because of the word cap:
  - Year view lanes (web)
  - the web "Connect Google Calendar / Connect Outlook" buttons
  - the "Add another Google account" row and per-account Refresh / Remove
  - "You signed in with …", the email in **Save to**, "Now: …" and per-account "Access expired"
  - the 10-calendars-per-account limit
  - that **Meals at their time** works only in Day / 3 days / Week, and only while Meals is on
  - the Shift plan picture lines
- The birthdays "Next up" cake: no article names that card, so nothing was written.

## Help impact

`calendar-reminders`, `notifications-choose`, `calendar-shift-plan`, `calendar-views`, `calendar-two-way`, `calendar-phone-calendars`, `calendar-import`, `start-weather`, `birthdays-add` — changed as above, in all 25 languages. They go live with the first `./deploy.sh` after the 1.18 store day. calendar-shift-plan and calendar-two-way stay hidden until `LIVE_APP_VERSION` is 1.18.0.

## Open items for the owner

- Do not deploy before 1.18 is in both stores (#496). The changed live articles (reminders, views, weather, notifications-choose, phone-calendars, import, birthdays-add) would show 1.18 facts.
- Check that the Outlook keys are set on the production api before the store day. If they are not, phone-calendars step 3 promises a tile that doesn't show.
- App side, optional: the pt ARB has European Portuguese share labels (`celebrationMenuShareIcs`, `celebrationsShareAllIcs`).

DONE
