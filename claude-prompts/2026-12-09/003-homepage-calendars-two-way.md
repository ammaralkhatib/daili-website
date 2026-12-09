# Homepage: Google, Outlook and Apple calendars sync both ways (#789)

## Goal

Since 2026-12-09 all three big calendars are live for everyone: **Google** (two-way since 2026-11-18),
**Outlook** (two-way since 2026-11-30) and **Apple / iCloud** (connect + two-way since 2026-12-09), all in
app 1.18.0, the live version. The homepage and the calendar feature page still describe only the old
read-only phone view ("on your device only", "Connected via your iPhone"). Done = the homepage, the FAQ and
the calendar feature page say what is true now, in all 28 languages; the build green.

## The facts (checked by Planning Claude 2026-12-09 — write nothing beyond them)

- In the app: **Calendar → gear → Add a calendar**. Three kinds of "other calendars":
  1. **Calendars on this phone** (iPhone / Android): shown next to the family plan, on that device only,
     read-only. Unchanged.
  2. **Google Calendar, Outlook, Apple Calendar (iCloud)**: connected to your Daili account. Then they
     show on all your devices and on the web app (app.daili.app), and you choose who in the family sees
     each one (or **Only me**).
  3. Calendar links (.ics, e.g. a school calendar) and file import: read-only.
- **Two-way** (per Google, Outlook or Apple calendar, switch **Sync → Two-way**): what you add, change or
  delete in Daili is saved in that calendar too, and the other way round. Events with guests stay
  view-only. Only the person who connected the calendar can change its events.
- Apple is connected with an app-specific password from Apple (not the normal Apple password); this is
  done in the phone app (iPhone or Android), not on the web. Detail stays in Help
  (`calendar-connect-icloud`) — the homepage does not explain it.
- Public holidays for your country: unchanged.
- Do NOT write: "free", "secure", "encrypted", "instant" / "real time" (Apple changes come in about 15
  minutes), any number of accounts, "all calendars", "every calendar app".

## Requirements (`content/<28 locales>.json`)

1. `home.calendars.p` — today "See the calendars already on your phone — Google, Outlook, iCloud — next
   to the family plan…". New meaning: connect Google, Outlook or Apple (iCloud) and change their events
   right in Daili — both ways; phone calendars and public holidays still show next to the family plan.
   Keep about the same length (the card is small).
2. `home.calendars.apple.s` — today "Connected via your iPhone" (false now). New: a short line meaning
   "Two-way sync" (≤ the length of the old line). `home.calendars.apple.t` stays Apple's name for its
   calendar app. Look at the Google card next to it (same block) and keep the two cards parallel; if the
   Google card line also says something false now, fix it the same way and name it in the report.
3. `faq.items[10].a` ("Can I bring my existing calendar?") — rewrite with the facts above: phone
   calendars on your device only; Google, Outlook and Apple (iCloud) connected and two-way, also on the
   web, you choose who sees them; public holidays. End with a Help link in the house style
   `<a {help:calendar-phone-calendars}>More in Help</a>` (as other FAQ answers do). Keep the question.
4. `features.pages.calendar.lead` and `features.pages.calendar.benefits[2].t/.p` — today "your Google or
   phone calendar". Name Google, Outlook and Apple and the two-way change, in the same short style.
5. `home.works.items` (the "works with" strip): if the strip's guard and layout allow one more item, add
   `iCloud` after `Outlook` (product name, Latin letters, every language). If adding an item needs a
   change outside `content/*.json` (e.g. `site.config.mjs`), skip it and say so.
6. English by hand, German by hand (informal "du", the app's words: "Beidseitig", "Apple Kalender
   (iCloud)" — take the exact words from the app ARB `familyplanner-app/lib/l10n/app_de.arb`), the
   other 26 translated with each language's app words where the app has them (`icloudCalendarName`,
   `twoWayModeTwoWay`, `calendarSettingsAddCalendar`). Respect every `@…description` note (length,
   product names). `tools/check-content.mjs` must pass; avoid NEW length-ratio warnings on the keys you
   touch.
7. Check every file yourself. Sub-agents allowed for the 26 other languages (model Opus 5.5, foreground);
   wait for all of them before the build.

## Scope

- In: `content/*.json` (28), only the keys above.
- Out: help articles, legal pages, blog, `site.config.mjs` (unless rule 5 needs a pure list entry
  there — then skip instead), meta titles/descriptions, pictures. Do not touch
  `static/assets/img/photos/` and do not commit it. Do not touch `claude-prompts/2026-12-09/001-…`.

## Constraints

- Rule file (app repo, read it): `familyplanner-app/decisions/calendar.md` — the text must not contradict
  it.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked" unless
  the run really is blocked.

## Verify

- `npm run build` passes (`content OK`, `build OK`); `npm test` passes.
- `grep -c "on your device only" content/en.json` — show what is left and why it is still true (phone
  calendars only).
- `git diff --stat`: 28 content files (+ nothing else).

## Commit & push

- `docs(content): homepage + calendar page — Google, Outlook and Apple sync both ways (#789)`; body
  includes `Prompt: claude-prompts/2026-12-09/003-homepage-calendars-two-way.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report

- `claude-reports/2026-12-09/003-homepage-calendars-two-way.md` (`mkdir -p`; file-write tool; `wc -c` not
  zero). Every changed English and German string word for word (old → new), whether `iCloud` joined the
  strip, languages that needed a non-copy wording, new warnings of `check-content` (if any), the build
  lines, SHA, pushed or not.
- Open item for Ammar: deploy the website.
