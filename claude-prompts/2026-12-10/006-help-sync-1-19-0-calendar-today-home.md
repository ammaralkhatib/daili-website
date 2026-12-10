# Help sync 1.19.0 (3 of 5): Calendar, Today, Home, reminders, Family, Birthdays

Standard lane, website only. Part 3 of the 1.19.0 help sync (release 1.19.0, chat 79.3; list #538 #686 #774 #792
#701). Prompts 004–005 ran before you. **Read first:** `claude-prompts/2026-12-10/HELP-SYNC-1-19-0-COMMON.md` and
**Part 006** of `claude-prompts/2026-12-10/help-impact-1-19-0.md`.

## Scope
- In: `help/<loc>/calendar/*`, `help/<loc>/start/today.md`, `help/<loc>/start/home.md` (only the Part 006 lines —
  004 already added the voice mic there), `help/<loc>/notifications/*`, `help/<loc>/family/*`,
  `help/<loc>/birthdays/*`, `help-impact-1-19-0.md` (tick Part 006).
- Out: everything another Part owns, legal pages, marketing pages, pictures, `LIVE_APP_VERSION`.

## Requirements
1. **#538 Today** (`start-today`): the gear next to the X opens Today settings (how often Today shows, weather on
   Today, temperature unit; each saved at once; "All settings"). Round 2: the new look (birthdays line on top, free
   time between plans "1 h 30 min free" from 30 min, "Free now · 50 min", how long the current thing still lasts —
   full note in Part 006; check each fact at the tag, #814 passed so round 2 ships).
2. **#686 Snooze:** calendar reminders and to-do reminders have Snooze 15 min / Snooze 1 hour (to-dos also Done); on
   Android also with the app closed; on iPhone long-press the notification; a snoozed event reminder can come after
   the start, until the end; the countdown island has no Snooze yet.
3. **#774** calendar categories: drag by the handle into your own order (same for the whole family; the order of the
   event form's picker and the filter); month view: celebrations as a chip with emoji + name in their colour; a long
   event keeps its line on a public holiday; `birthdays-add` if it says where a birthday shows.
4. **#792** Calendar settings has no "Add a calendar" sheet any more: the steps in the Google, Outlook, Apple iCloud,
   link "Only me", .ics import and phone calendar articles become "Calendar settings → scroll to Add a calendar →
   tap the row"; row names "Add from a link" (was "Subscribe with a link"), "Import from a file (.ics)". The three
   pictures → "Pictures owed" (`calendar-link-only-me`, `calendar-other-calendars`, `calendar-phone-calendars`).
5. **#701** `family-invite`: the Home card "Still only you in …?" with Invite and "I use Daili alone" (stays away for
   this family on this phone; X = away 7 days). Picture → "Pictures owed" (anchor `help.family.homeInviteCard`).
6. All other Part 006 lines (Outlook two-way and iCloud for everyone are ON in 1.19.0). Tick Part 006.

## Commit
`docs(help): 1.19 calendar, Today, snooze, family invite card (#538 #686 #774 #792 #701)`, body: help sync 1.19.0
part 3 of 5, `Prompt: claude-prompts/2026-12-10/006-help-sync-1-19-0-calendar-today-home.md`. Push.
