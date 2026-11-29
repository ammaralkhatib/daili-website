# Help sync 1.18.0 (4 of 5): Calendar and Birthdays

Standard lane, website only. Part 4 of the big 1.18.0 help sync (release pre-check § 4, list #257 #298, the calendar
parts of #335 #47 #446). Every sub-agent you start MUST use model claude-opus-5-5. Write the report and every file
with the file-write tool.

**Read first:** `claude-prompts/2026-11-29/help-impact-1-18-0.md` (this folder) — "Rules for the executor" and
**Part 007**. `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`. The rules at the top of `tools/help-lib.mjs`.
`../familyplanner-app/decisions/calendar.md`. The reports of the website runs that already opened the 1.18 calendar
articles: `claude-reports/2026-11-26/001-…` (`e22b4968`), `2026-11-23/004-…` (shift plan), `2026-11-24/003-…`
(meal times, section "Release sync").

**Nothing here goes live before the 1.18 store day:** a changed live article goes live with the next `./deploy.sh`,
which Ammar runs only after the app is in the stores (#496). Do NOT bump `LIVE_APP_VERSION`. Do NOT run
`./deploy.sh`. Help PICTURES are not in this run: never take, add or change a picture file; a wrong picture goes into
the report under "Pictures owed" (its alt text you may fix).

## Scope

- In: `help/*/calendar/*.md`, `help/*/birthdays/*.md`, `help/*/start/weather.md` (only the day-sheet weather line),
  `help/*/notifications/*.md` (only the event island line of #257), `claude-prompts/2026-11-29/help-impact-1-18-0.md`
  (tick Part 007).
- Out: `LIVE_APP_VERSION`, legal pages, marketing pages, pictures, other parts' articles.
  **Stay hidden, do not touch, do not link:** `calendar/two-way-outlook.md`, `calendar/connect-icloud.md` (both
  `since: 99.0.0`). `calendar/two-way.md` stays Google only.

## Requirements

1. **Go through Part 007 line by line.** For each `#### [ ]`: check the fact in the app at HEAD
   (`../familyplanner-app`, words from `lib/l10n/app_en.arb`) — and in `../daili-web/src` for web lines — then
   change the right article, or mark it already true / skipped. Outlook two-way and iCloud lines → `[-] skipped:
   hidden feature` (connecting an Outlook calendar to READ it is live — that may be written).
2. **#257 event island** in calendar-reminders + the notifications article (words in Part 007; the switch name from
   the ARB).
3. **#298 shift plan:** fix step 2 of `calendar/shift-plan.md` (tick ready shifts and tap Add, or Make your own
   shift; New shift offers the ready shifts you do not have yet) + the calendar-views line / `related:` (check what
   `e22b4968` already linked).
4. **#335 meal times, calendar part:** the calendar-views line from the meal-times report's "Release sync".
5. **Day sheet weather:** the weather is now the hour-by-hour row under the date (phone day sheet + tablet side
   panel), with a "Now" chip. Fix `start/weather.md` and any calendar line, and the alt text of picture
   `calendar-day-weather` (words only).
6. **Save to:** "Default" pill + "Make default" on a new event (check that `calendar/two-way.md` or `add-event.md`
   says it, after `e22b4968`); filters remembered on this phone; .ics import: one category and people for all its
   events; up to 3 Google and 3 Outlook accounts.
7. **Birthdays:** one "Date" row with wheels; share one or all as a calendar file; "Next up" cake only if the help
   names that card.
8. **Word cap:** when a line must go in, cut an older, less useful sentence; say which in the report.
9. **All 25 languages**, same rules as always (ARB words per language; zh-Hans → `app_zh.arb`, zh-Hant →
   `app_zh_Hant.arb`); bump `updated:` / `translatedFrom:`.
10. **Tick Part 007** in `help-impact-1-18-0.md`.

## Constraints

- Short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch, **Outlook two-way**, Vault sharing, **iCloud /
  Apple Calendar connect**. Exercise, never Move.
- Every fact from the code at HEAD; a fact you cannot confirm → leave it out, list it.
- `npm run check:help` and `npm run build` green, in the FOREGROUND. Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green; no "older than English" warning.
- Grep: no "Outlook" in any `calendar/two-way.md`; `two-way-outlook` and `connect-icloud` still `since: 99.0.0`
  (English) and no `related:` anywhere points to them.
- Spot-check 5 languages against their ARB.

## Commit & push

- One commit: `docs(help): 1.18 calendar and birthdays — event island, shift plan, day weather, Save to default (#257 #298 #335)`,
  body: help sync 1.18.0 part 4 of 5, `Prompt: claude-prompts/2026-11-29/007-help-1-18-calendar-birthdays.md`.
- **Push now.** Do NOT run `./deploy.sh`.

## Report

`claude-reports/2026-11-29/007-help-1-18-calendar-birthdays.md`: per article what changed (English, short), the
sentences you cut, counts per language, the build proof, "Pictures owed", facts you could not confirm, the sha.
`## Help impact`: the ids you changed. Never put the word "status" and the word "blocked" on one line unless you
really are stuck.
