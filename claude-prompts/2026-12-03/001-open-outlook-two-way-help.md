# 001 — Open the Outlook two-way help article (Outlook two-way is live)

Written by Planning Claude, main chat 11 (2026-12-03). List: #390 (feature #299, plan
`familyplanner-app/claude-prompts/OUTLOOK-TWO-WAY-PLAN.md`).

## Goal

Outlook two-way sync is live for everyone. Since 2026-11-30 the api switch has been `on` for Outlook (`calendar:two-way on
--provider=microsoft`, Microsoft publisher verification done). The app screens ship in 1.18.0 (tag `v1.18.0+26`), and
1.18.0 is in the stores. `LIVE_APP_VERSION` is already `1.18.0` (`site.config.mjs:1352`).

The help article `calendar-two-way-outlook` was written hidden on 2026-11-26 (website 001,
`claude-reports/2026-11-26/001-help-open-for-1-18-two-way-google-only.md`, section 2). Open it now, so people find it:
- in the app's help (1.18.0 and later);
- on daili.app/help;
- from the Google two-way article.

Done = the article has a page in every help language, the Google article links to it, and its text is still true for
the app and api of today.

## Scope

- In: `help/*/calendar/two-way-outlook.md` (25 languages); front matter of `help/en/calendar/two-way.md` and maybe
  `help/en/calendar/phone-calendars.md` (`related:` only).
- In, read only: `../familyplanner-app` (ARB `lib/l10n/app_*.arb`, the event form + event sheet code) and
  `/Users/ammarkhatib/Herd/familyplanner-api` (the Outlook write block reasons). Use them only to check facts. Never edit them.
- Out: every other article, `site.config.mjs`, pictures (`mediaPending` stays; the pictures come in the 1.18.0 pictures
  run, list #503), `deploy.sh` (Ammar deploys).

## Requirements

1. **Open it.** In `help/en/calendar/two-way-outlook.md`, set `since: 99.0.0` to `since: 1.18.0` and set `updated:
   2026-12-03`. (Only English carries `since`. The 2026-11-26 report, section 1, says how translations and `translatedFrom`
   work.)
2. **Check the text against today's code before it opens.** For every line of the English article, check it is
   still true for app `v1.18.0+26` and the api `main` of today:
   - Every bold label must be the exact English ARB value. Check above all the Outlook keys (`twoWay…Outlook`),
     **Sync**, **Two-way**, **Continue to Microsoft**, **Save to**, **This day only**, **Whole series** and **View only**.
     App prompt `2026-11-26/035-two-way-texts-tap-the-pencil` changed some two-way texts after the article was written.
   - "Your family can still use **Edit in Daili**": check that a family member who did NOT link the Outlook account
     still sees **Edit in Daili** on such an event in 1.18.0. The linker's own sheet has only the pencil + Delete
     (see the ARB note on `twoWayRepeatNoExtrasOutlook`).
   - The view-only list (guests, invitations, special events like online meetings, repeats like monthly on the 31st)
     and the neighbour rule must match the api's real Outlook block reasons.
   - A line that is wrong: fix it in English, in plain words. Then fix the same line in all 24 translations.
     Write in the report what was wrong and where you saw it (`file:line`).
3. **Add the Private line.** The Google article has it (`help/en/calendar/two-way.md:22`): "A new **Private event** for a
   Google calendar your family sees? daili asks: …". First check in the app code (the new-event form,
   `event_create_screen.dart`, app `1a649792`) that this ask also happens for a two-way **Outlook** calendar that the
   family sees.
   - If yes: add the same line to the Outlook article, with "Outlook" instead of "Google", at the same place as in the
     Google article. Do this in all 25 languages. Base each translation on that language's own Private line in its
     `two-way.md`, and keep its labels. "Outlook" and "Microsoft" are brand names: never translate them.
   - If no: leave it out, and say why in the report.
   - English must stay at 150 words or fewer (the guard).
4. **Link to it.** Add `calendar-two-way-outlook` to `related:` in `help/en/calendar/two-way.md`. Also add it to
   `help/en/calendar/phone-calendars.md` if the guard allows one more related link there. If it does not, leave that
   file alone and say so. Only English carries `related:` (check this; the 2026-11-26 report says only English carries
   `since`). Do not change `updated:` of these two files just for a `related:` change, unless `check:help` asks for it.
5. **Translations you changed** (req. 2 or 3) get `translatedFrom: 2026-12-03`. Translations you did not change keep their
   `translatedFrom`, but if `check:help` warns "older than English" because of req. 1, set it to `2026-12-03` too. Use
   sub-agents for the 24 languages if you want (as on 2026-11-26). Wait until all of them have finished before any check,
   build or commit, and check that their files are on disk inside this repo (on 2026-11-26 some wrote to a wrong path
   first).

## Constraints

- The help's own style: short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch.
- Outlook two-way IS live now. The old rule "never write Outlook two-way as something you can use now" no longer applies.
- Do not add "Outlook" to the Google article's body text. Only the `related:` link.
- `npm run check:help` and `npm run build` must pass. Run them in the FOREGROUND. If one fails, fix it and run it again,
  at most 2 times.
- `static/assets/img/photos/` (untracked old pictures) stays out of the commit, as in every run.

## Verify

- In the built output: `calendar-two-way-outlook` now has a help page in `en` and in 3 other languages (name the paths).
  `dist/help/en.json` shows `since: 1.18.0` for it, and the `related` of `calendar-two-way` includes it.
- `help/media-gaps.json` (or the build's gap list) names the Outlook article's two pictures. That is expected: list #503
  takes them.
- Spot-check 5 languages of the Outlook article against their ARB labels.

## Commit & push

- One commit: `docs(help): open the Outlook two-way article (Outlook two-way is live)`, body: what was checked or fixed,
  `Prompt: claude-prompts/2026-12-03/001-open-outlook-two-way-help.md`.
- **Push now.** Do NOT run `./deploy.sh`. Ammar deploys.

## Report

`claude-reports/2026-12-03/001-open-outlook-two-way-help.md` (mkdir -p), in the repo's usual shape:
- the final English text of the Outlook article, word for word, with its word count;
- each fact check of req. 2: right, or fixed (`file:line` of the proof);
- the Private line: added or not, and why;
- the `related:` links added;
- the languages changed;
- the build proof;
- the sha and the push result.

In the report, never put the word "status" and the word "blocked" on one line unless you really are stuck. The runner
reads such a line as a stop.
