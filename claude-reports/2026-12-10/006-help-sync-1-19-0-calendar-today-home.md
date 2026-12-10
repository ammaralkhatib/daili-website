# 006 — Help sync 1.19.0 (3 of 5): Calendar, Today, snooze, family invite card (#538 #686 #774 #792 #701)

**Result:** done · **Commit:** `3e32eab0` docs(help): 1.19 calendar, Today, snooze, family invite card (#538 #686 #774 #792 #701). Pushed to origin/main. 276 files: 11 English, 264 translations (11 per language), and the ticked `help-impact-1-19-0.md`. `./deploy.sh` was NOT run. `LIVE_APP_VERSION` stays 1.18.0.
**Step 0:** no planning docs were pending, nothing was held, so there was no docs commit. `static/assets/img/photos/` stayed untracked and untouched.

Truth used: app tag `v1.19.0+27` (ARB and code read with `git show` at the tag), daili-web report 2026-12-07/005, api report 2026-12-07/002 (snoozed reminder until the end). I checked each fact in the code myself:
- Today sheet: `today_sheet.dart`, `today_sheet_parts.dart`, `today_sheet_free_time.dart`.
- Snooze: `todoReminderAction*` keys. `ios/` at the tag has no snooze in `EventLiveActivity.swift`, so the countdown has no Snooze.
- Categories: `event_categories_screen.dart`, which has a drag handle and keeps the ⋮ menu.
- Calendar settings: `other_calendars_section.dart` and `calendar_provider_copy.dart`, for the row titles. The Google and Outlook rows still open a screen with **Connect** (`providerConnectCta`).
- Invite card: `homeInviteCard*`. Birthday import: `celebrationsImportPick*`. Whose birthday: `celebrationWhoseBirthday`.

No separate fact-check sub-agent ran.

## New articles
None. No hidden article opened. No route was removed from "pending" (none were needed).

## Changed articles (English + all 24 translations, `updated` / `translatedFrom: 2026-12-10`)
- `start-today` (#538): five steps now.
  - Birthdays come first, then events, timed to-dos and meals.
  - Free time of 30 min or more shows between them, and what's on now shows the time left.
  - To-dos without a time are chips (circle = tick, words = open), then **Habits** and **Shopping**.
  - New paragraph: "The gear next to the X opens **Today settings**: **Show Today when I open Daili**, **Weather on Today** and **Temperature unit**, each saved at once, and **All settings**."
  - Gone: **Any time today**, "Empty groups stay hidden.", and the old "Settings → Show Today…" paragraph.
  - Keywords: "any time today" became "free time", and I added "today settings".
- `calendar-reminders` (#686): new paragraph "A reminder has **Snooze 15 min** and **Snooze 1 hour** (on iPhone, press and hold it; on Android, also with daili closed). Snoozed, it can come after the start, until the end."
  - The iPhone countdown paragraph now says "It has no Snooze yet. Turn it off in **Settings** → **Notifications**."
  - Shorter steps 2–3 and "only yours" paragraph.
- `lists-due-reminders` (#686, to-do reminders article; it sits in lists/ but the requirement names it): step 4 is now **Done**, **Snooze 15 min** or **Snooze 1 hour** (iPhone: press and hold; Android: also with daili closed). The intro, step 2 and the note are shorter.
- `calendar-categories` (#774): new step 5 "To sort them, drag a category by the handle at the end of its row.", plus "Both list them in your order, the same for the whole family." (the event's **Category** and **Filter**).
- `calendar-views` (#774): "In **Month**, celebrations like birthdays are coloured chips with emoji and name. A long event keeps its line on a holiday." To make room, the intro line, the "keys P and Y" sentence and a few words went.
- `calendar-phone-calendars` (#792): step 1 is now "Open **Calendar**, tap the gear, scroll to **Add a calendar** and tap a row:". The rows are **Connect Google Calendar** / **Connect Outlook**, **Connect Apple Calendar (iCloud)**, **Add from a link** and **Import from a file (.ics)**.
- `calendar-connect-icloud` (#792): step 1 is now "scroll to **Add a calendar**, tap **Connect Apple Calendar (iCloud)**". The intro line is gone.
- `calendar-import` (#792): step 2 is now "Scroll to **Add a calendar**, tap **Import from a file (.ics)** and pick the file."
- `family-invite` (#701 + web 2026-12-07/005):
  - New paragraph: "Still only you in the family? From day 2, a Home card offers **Invite**. **I use Daili alone** hides it on this phone, X for 7 days."
  - Step 4 adds "New? After installing, they tap the link again."
  - The intro line is gone, and the email paragraph and the note are shorter.
- `birthdays-add` (moved from 004): "On a birthday, pick someone under **Whose birthday?**, and it shows their wishes. See **Wish lists and gift ideas**." It does not say where a birthday shows in the calendar, so I added no month-chip line there.
- `birthdays-import` (moved from 004, app 071): "On Android 17 or newer, there is no access to allow: tap **Pick people** and pick them in your phone's list. **Pick more people** adds more."

**`related:` links:** `birthdays-add` now starts with `lists-wish-lists`. That is one link from an older article to the 004 article, and it goes with the pointer line.

## Counts per language (files in the commit)
en 11 · de 11 · nl 11 · sv 11 · da 11 · nb 11 · fi 11 · fr 11 · it 11 · es 11 · pt 11 · pl 11 · cs 11 · sk 11 · ro 11 · tr 11 · el 11 · uk 11 · bg 11 · ja 11 · ko 11 · zh-Hans 11 · zh-Hant 11 · th 11 · id 11, plus `help-impact-1-19-0.md`.
English words (cap 150): start-today 150 · calendar-reminders 150 · lists-due-reminders 146 · calendar-categories 128 · calendar-views 150 · birthdays-add 146 · birthdays-import 120 · calendar-phone-calendars 150 · calendar-connect-icloud 148 · calendar-import 140 · family-invite 150.

## Translation
Eight foreground Opus sub-agents (model opus = claude-opus-5-5), 3 locales each, used `/tmp/hs006/`. The tools were `BRIEF.md`, `labels-data.mjs` / `labels.mjs` (the ARB at the tag) and `check-loc.mjs`. `check-loc` runs the guard, checks labels, translatedFrom, bold count, brand, glued sentences, and that the wish-list pointer is the locale's own title. I waited for all 8 to finish before committing.
- **My check was wrong at first.** The brand test also read image alt text and the quoted iCloud password name "Daili". In both places English writes "Daili", and neither line changed.
  - Some translators lowercased those two unchanged lines to pass. I put the `calendar-linked-event` alt line and connect-icloud step 4 back to HEAD in every locale (a script restored them only where the case was the only change).
  - I fixed the check to skip alt text and quoted names. Then all 24 locales printed `OK`.
- Keyword cap 12: adding the new keywords pushed some files to 13. The translators dropped one old keyword that repeats another: de/nl/da/fr/es/pt/pl/zh-Hans/zh-Hant `calendar-views`; pt/pl/cs/ro/tr/th `family-invite`.
- tr `start-today` and ko `start-today`: the old bold "Weather on Today" was not the app word; it now uses the ARB label.
- **ARB spot-check by hand:**
  - de: **Einstellungen für Heute**, **Temperatureinheit**, **15 Min. später** / **1 Std. später**, **Kalender hinzufügen**, **Per Link hinzufügen**, **Aus Datei importieren (.ics)**
  - fr: **Paramètres d'Aujourd'hui**, **Reporter de 15 min**, **Ajouter avec un lien**
  - pl: **Zaproś**, **Korzystam z Daili solo**, **Czyje urodziny?**, **Odłóż o 1 godz.**
  - el: **Πρόσκληση**, **Το Daili μόνο για μένα**, **Σε 1 ώρα**
  - ja: **招待**, **ひとりで使う**, **1時間後に再通知**
  - All match the ARB at the tag. `check-loc` also checked every new bold label against the ARB in all 24 locales.

## Build proof
- `npm run check:help` green: 147 articles, 25 locales, 115 app routes checked.
- `npm test` green (detector 32, check-help 99 cases, help search 48, blog i18n 53).
- `npm run build` exit 0: "build OK · 4157 pages"; "help: 130 of 147 article(s) on pages (live 1.18.0)".
- `dist/help/start/today/index.html` has "Today settings", `dist/help/en.json` has "Snooze 1 hour" and "Add from a link", and the old "Subscribe with a link" is not there (0). `dist/help/de.json` has "Wessen Geburtstag?".

## Part 006 ticks
`[x]` 18 · `[=]` 7 · `[-]` 4 · `[P]` 0 · `[>]` 0. No `[ ]` is left in Part 006.
- `[=]` e9e6cde4: app 035, app 2026-12-08/011, app 026, app 2026-12-09/015, web 017, web 2026-12-08/002. `[=]` 4a71c022: api 2026-12-09/006.
- `[-]`:
  - app 060: optional, and start-home is at 149 words.
  - app 070, app 091, web 015: their Help impact is "none", and the articles stay true.

## Pictures owed
Format: article id · picture id · what it must show · route.
- start-today · start-today · the round 2 sheet: birthday line on top, a "… free" row, "Now · … left", a meal picture, to-do chips, Habits group, Shopping row; the gear next to the X. The alt text "The weather card at the top is circled." must change with it. · /today
- calendar-phone-calendars · calendar-link-only-me · the link sheet opened from the **Add from a link** row, Only me switch circled · /calendar/settings
- calendar-phone-calendars + calendar-import · calendar-other-calendars · Calendar settings with the two cards, scrolled to **ADD A CALENDAR** with its rows and tiles · /calendar/settings
- calendar-phone-calendars · calendar-phone-calendars · the phone calendars row/picker in the new layout · /calendar/settings
- family-invite · new (anchor `help.family.homeInviteCard`) · Home with the "Still only you in …?" card, **Invite** circled (needs the help-shots state "admin alone in a family older than 24 h") · /
- calendar-reminders · new (optional) · an event reminder notification with Snooze 15 min / Snooze 1 hour · (notification)
- calendar-categories · calendar-categories (check) · the current shot has no drag handles; re-shoot so the ⋮⋮ handles show · /family/event-categories
- calendar-views · calendar-views (check) · if the Month shot shows a birthday, it shows the old cake; re-shoot with a birthday chip · /calendar
- birthdays-import · new (optional) · the Android 17+ intro with **Pick people** · /celebrations/import

## Facts left out or not confirmed
- Left out for the 150-word cap:
  - today: the meal picture on meal rows, "Free now · 50 min" by name, and "Empty groups stay hidden".
  - reminders: "(also on app.daili.app)" for your own reminder, "tick up to 5" defaults, and the long switch name **Next event on lock screen & Dynamic Island** (notifications-choose still has it).
  - views: "keys P and Y open People and Year".
  - phone-calendars: "Up to 3 accounts each" (not re-checked, so dropped).
  - invite: "email invites stay" after **Get a new code**, and "6-digit" (the summary still says it).
- Not confirmed: nothing that I wrote. The tablet line in `start-today` was not changed and not re-checked.
- Scope note: `lists-due-reminders` sits under `lists/`, but requirement 2 names "to-do reminders", so I updated it here. Part 005 did not touch it.
- **Deploy timing:** these are live articles. After a deploy they describe 1.19.0 (Snooze, Add from a link, Today gear), so deploy only on store day.

## English issues the translators raised
- invite: "**I use Daili alone** hides it on this phone, X for 7 days." is terse. Translators wrote "tapping X hides it for 7 days".
- reminders: "It has no Snooze yet" has Snooze as a plain word, so it was translated as "can't be snoozed there yet". "Snoozed, it can come after the start, until the end." was read as meant.
- views: "keeps its line on a holiday" means on a public-holiday day. el/uk/bg used the word for public holiday, not for celebration.
- birthdays-add: "On a birthday" means in a birthday entry, not on the day itself. Translators wrote it that way.
- categories: "Both list them in your order" means the Category list and Filter, and "your" is the family's (de "eurer").

## Help impact
`start-today`, `calendar-reminders`, `lists-due-reminders`, `calendar-categories`, `calendar-views`, `calendar-phone-calendars`, `calendar-connect-icloud`, `calendar-import`, `family-invite`, `birthdays-add`, `birthdays-import` (all changed, English + 24 translations, as listed above).

DONE
