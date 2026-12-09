# iCloud is live for everyone — show the help article, drop the "rolled out step by step" lines (#449)

## Goal

Apple / iCloud calendars (connect + two-way) went LIVE FOR EVERYONE on 2026-12-09 14:15 (api switches
`calendar:icloud-connect on` + `calendar:two-way on --provider=icloud`; works in app 1.18.0, the live
version). Google two-way is live for everyone since 2026-11-18, Outlook two-way since 2026-11-30.
The website still hides the iCloud help article and the privacy pages still say these features are
"being rolled out step by step, so it may not be offered to you yet". Done = the iCloud article is
visible in all 25 help languages, the other calendar articles link to it, the four stale rollout
sentences are gone from all 28 privacy pages, the build green.

House pattern: the Outlook article `help/en/calendar/two-way-outlook.md` (`since: 1.18.0` +
`mediaPending`, pictures come later in the 1.18 pictures run #503).

## Requirements

1. **`help/<25 locales>/calendar/connect-icloud.md`** (id `calendar-connect-icloud`, written by
   report `claude-reports/2026-11-26/005-icloud-help-privacy.md`):
   - `since: 99.0.0` → `since: 1.18.0`; `updated:` → `2026-12-09`. Keep `mediaPending`.
   - `related:` add `calendar-two-way-outlook` (keep the three it has).
   - Body: one fact is missing. Change "Guest events stay view-only." to say events with guests **or
     an e-mail alert** stay view-only (the api blocks both: `ICloudEventWriteBlock`, report api
     `2026-12-07/021`). And add, only if the word limit of `tools/check-help.mjs` allows: text with a
     "mailto:" link cannot be saved to Apple. If it does not fit, leave that sentence out and say so in
     the report. Every other sentence stays.
   - Same change in all 25 languages; use the app's own words where the ARB has them.
2. **`help/<25>/calendar/phone-calendars.md`** (id `calendar-phone-calendars`):
   - Step 3 today names Google Calendar and Outlook only. Add Apple: a short clause or extra step like
     "**Apple Calendar (iCloud)**: needs an app-specific password from Apple — see *Connect your Apple
     calendar*." Bold label = the app's `icloudCalendarName` in each language. Do NOT put iCloud into
     the "Up to 3 accounts each" sentence (not checked for iCloud).
   - `title` and `summary`: add Apple (e.g. "…your phone, Google, Outlook, Apple, links and files"),
     only if the title/summary limits of `tools/check-help.mjs` allow; otherwise the summary only.
   - `related:` add `calendar-connect-icloud`. `updated:` → `2026-12-09`.
3. **`help/<25>/calendar/two-way.md`** and **`two-way-outlook.md`**: `related:` add
   `calendar-connect-icloud`. Nothing else in these two.
4. **Privacy, all 28 pages** (`legal/privacy.en.html`, `legal/datenschutz.de.html`, every other
   `legal/privacy.*.html`): delete exactly these four rollout sentences (they are false now):
   - in "Connected calendars" (the paragraph after the iCloud/Outlook/Google mentions):
     "Two-way sync is being rolled out step by step, so it may not be offered to you yet."
   - `<p id="google-two-way">`: "Two-way sync is being rolled out step by step, so it may not be offered
     to you yet."
   - `<p id="outlook-two-way">`: "Two-way sync for Outlook is being rolled out step by step, so it may not
     be offered to you yet."
   - `<p id="icloud-calendar">`: "Connecting an iCloud calendar is being rolled out step by step, so it
     may not be offered to you yet."
   - KEEP the Habits sentence (`habits-buddy-clips`) and any other rollout sentence — they are not part
     of this change.
   - Nothing else in the legal text changes. "Last updated" (text + `datetime`) = 2026-12-09 on all 28.
   - In each language find the matching translated sentence by its paragraph id; if a language has no
     such sentence in a paragraph, note it in the report.
5. Check every file yourself. Sub-agents allowed for the 23 other help languages and the 26 other
   privacy pages (model Opus 5.5, foreground); wait for all of them before the build.

## Scope

- In: the help files named above (4 articles × 25 languages), the 28 legal pages.
- Out: every other help article, `content/*.json` (homepage), blog, Terms, `site.config.mjs`
  (`LIVE_APP_VERSION` stays `1.18.0`), `help/media*.json`, `tools/*`. Do not touch
  `static/assets/img/photos/` (untracked files of another chat) and do not commit them. Do not touch
  `claude-prompts/2026-12-09/001-…` (queued for a later run) except committing it in Step 0.

## Constraints

- Write nothing beyond the facts above. No "encrypted / secure" claims beyond what the pages already say.
- Rule file (app repo, read it): `familyplanner-app/decisions/calendar.md` — the text must not contradict it.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked" unless
  the run really is blocked.

## Verify

- `npm run build` passes (help check green, legal OK for all locales, `build OK`). `npm test` passes.
- The build's help list shows `calendar-connect-icloud` as visible (no longer hidden) — paste the line.
- `grep -o "rolled out step by step" legal/privacy.en.html | wc -l` = 1 (only Habits left); paste it.
- `git diff --stat`: about 100 help files + 28 legal files, nothing else.

## Commit & push

- `docs(help,legal): iCloud calendars live — show help article, drop rollout lines (#449)`; body includes
  `Prompt: claude-prompts/2026-12-09/002-icloud-help-live-privacy-rollout-lines.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report

- `claude-reports/2026-12-09/002-icloud-help-live-privacy-rollout-lines.md` (`mkdir -p`; file-write tool;
  `wc -c` not zero). The new English text of the changed sentences word for word, languages that needed
  a non-copy wording, whether the mailto sentence fit, the build lines, SHA, pushed or not.
- Open items for Ammar: deploy the website (`cd ~/development/flutter_projects/familyplanner/daili-website
  && git pull && ./deploy.sh`); the pictures for `calendar-connect-icloud` join the 1.18 pictures run #503.
