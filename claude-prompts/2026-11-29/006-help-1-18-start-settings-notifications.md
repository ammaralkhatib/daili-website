# Help sync 1.18.0 (3 of 5): Start, Home, Today, Settings, Notifications, Widgets, Account, Family invite, first run — and a NEW article "Notifications late or missing on Android"

Standard lane, website only. Part 3 of the big 1.18.0 help sync (release pre-check § 4, list #188 #465 #492 #248,
the start/settings parts of #47 #446 #438). Every sub-agent you start MUST use model claude-opus-5-5. Write the
report and every file with the file-write tool.

**Read first:** `claude-prompts/2026-11-29/help-impact-1-18-0.md` (this folder) — "Rules for the executor" and
**Part 006** (every help line from the app, api and web reports for this area). `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`.
The rules at the top of `tools/help-lib.mjs`.

**Nothing here goes live before the 1.18 store day:** a changed live article goes live with the next `./deploy.sh`,
which Ammar runs only after the app is in the stores (#496). The NEW article gets `since: 1.18.0`. Do NOT bump
`LIVE_APP_VERSION`. Do NOT run `./deploy.sh`. Help PICTURES are not in this run: never take, add or change a picture
file; a wrong picture goes into the report under "Pictures owed" (its alt text you may fix).

## Scope

- In: `help/*/start/*.md`, `help/*/account/*.md`, `help/*/notifications/*.md`, `help/*/anywhere/widgets*.md` +
  `anywhere/tablet.md`, `help/*/family/invite.md`, `help/*/budget/add.md` (only the Home + line of #188),
  `help/*/cycle/privacy.md` + `help/*/vault/where.md` (only the #248 lines), the NEW article in
  `help/<every locale>/notifications/`, `claude-prompts/2026-11-29/help-impact-1-18-0.md` (tick Part 006).
- Out: `LIVE_APP_VERSION`, legal pages (the terms page of #248 too — only describe in the report what it would need),
  marketing pages, pictures, articles of the other parts (004, 005, 007, 008).

## Requirements

1. **Go through Part 006 line by line.** For each `#### [ ]`: check the fact in the app at HEAD
   (`../familyplanner-app`, words from `lib/l10n/app_en.arb`) — and in `../daili-web/src` for web lines — then
   change the right article, or mark it already true / skipped. App report `2026-11-27/089` has lines for other
   parts too (notes, meals → 008; Exercise → 004; habits → 005): do only the start/settings ones here.
2. **#188 Home +:** tap = new event, press and hold = quick add (Calendar, Shopping, To-dos, Meal plan, Note,
   Expense) in `start/home.md` (+ summary) and the Expense line in `budget/add.md`.
3. **#465 first run** and **#492 read aloud** (Part 006 has the words). Read aloud never says names; birthdays are
   only counted.
4. **Time wheel:** every article that shows the time wheel's "i" or "Go to setting" → it is now a small settings
   button (cog) in the corner of the wheel that changes minute steps or 12/24-hour right there. The "i" next to the
   weather on Today and in Read aloud stays. Check in code.
5. **Tips (`notifications-tips`, live since 1.15.0):** update it to the opt-in rules in Part 006 (#47 line). It
   promises LESS than today, so it is safe while tips stay off. Do not call tips new; do not say when they start.
6. **NEW article "Notifications late or missing on Android"** (`since: 1.18.0`): battery settings (say "the names
   differ per phone"; at most a few brands), and phones without Google services: Daili plans event and to-do
   reminders on the phone itself (check `lib/…/local reminders` code at HEAD: what works, what does not — for example
   family pushes need the server). `mediaPending`. `routes:` per the guard (use `/settings/notifications` if an
   article needs one). Link it with `related:` from `notifications-turn-on` or `notifications-help`.
7. **#248:** the two "on this phone" lines — check in the app what happens to the phone's own data after an account
   is deleted on the web; fix the words only if they are wrong now.
8. **Word cap:** when a line must go in, cut an older, less useful sentence; say which in the report.
9. **All 25 languages**, same rules as always (ARB words per language; zh-Hans → `app_zh.arb`, zh-Hant →
   `app_zh_Hant.arb`); bump `updated:` / `translatedFrom:`.
10. **Tick Part 006** in `help-impact-1-18-0.md` (rules at the top of that file).

## Constraints

- Short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: **free forever** (the onboarding pop-up line of #446 is a skip), Minzi, Siri on the watch,
  Outlook two-way, Vault sharing, iCloud. Exercise, never Move.
- Every fact from the code at HEAD; a fact you cannot confirm → leave it out, list it.
- `npm run check:help` and `npm run build` green, in the FOREGROUND. Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green; no "older than English" warning.
- Prove in `dist/` that the new article has no page with `LIVE_APP_VERSION` 1.17.0 and is in all 25
  `dist/help/<loc>.json` with `since: 1.18.0`.
- Grep every locale: no "free" + "forever" in a help file you touched; no "Go to setting" left next to the time wheel.
- Spot-check 5 languages against their ARB.

## Commit & push

- One commit: `docs(help): 1.18 Home, Today, settings, notifications, widgets, first run; new Android notifications article`,
  body: help sync 1.18.0 part 3 of 5, list #188 #465 #492 #248, `Prompt: claude-prompts/2026-11-29/006-help-1-18-start-settings-notifications.md`.
- **Push now.** Do NOT run `./deploy.sh`.

## Report

`claude-reports/2026-11-29/006-help-1-18-start-settings-notifications.md`: per article what changed (English,
short), the new article word for word, the tips article before → after, the sentences you cut, what the terms page
would need (#248), counts per language, the build proof, "Pictures owed", facts you could not confirm, the sha.
`## Help impact`: the ids you changed + the new one. Never put the word "status" and the word "blocked" on one line
unless you really are stuck.
