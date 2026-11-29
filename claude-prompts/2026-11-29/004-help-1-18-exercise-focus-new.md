# Help sync 1.18.0 (1 of 5): NEW articles "Exercise" and "Focus timer"

Standard lane, website only. Part 1 of the big 1.18.0 help sync (release pre-check § 4, list #156 #143 #497,
Focus part of #446). Every sub-agent you start MUST use model claude-opus-5-5. Write the report and every file with
the file-write tool.

**Read first:** `claude-prompts/2026-11-29/help-impact-1-18-0.md` (this folder) — the top part "Rules for the
executor" and **Part 004**. It holds every help line from the app reports for these two articles, and the switch
states. `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md` for the 24 translations. The rules and the key table at
the top of `tools/help-lib.mjs`.

**Nothing here goes live before the 1.18 store day.** New articles get `since: 1.18.0` (pages hide them until
`LIVE_APP_VERSION` is 1.18.0; the app hides them below app 1.18). Do NOT bump `LIVE_APP_VERSION`. Do NOT run
`./deploy.sh` (Ammar deploys after the app is live, #496). Help PICTURES are not in this run: new articles use
`mediaPending: <reason>`, and you never take, add or change a picture file.

## Scope

- In: two NEW articles in `help/en/…` + all 24 translations (`help/<code>/…`), `help/routes-allowlist.json`
  (remove the "pending" routes these articles now cover), `related:` lines of at most two older articles,
  `claude-prompts/2026-11-29/help-impact-1-18-0.md` (tick Part 004).
- Out: `LIVE_APP_VERSION`, legal pages, marketing pages, pictures and `help/media*.json`, every article not named
  here (the other parts belong to prompts 005–008 of this run).

## Requirements

1. **Exercise** (list #156). The feature is called **Exercise** in every language (the app renamed Move →
   Exercise, app 2026-11-26/070); the routes stay `/move`, `/move/routine/:key`, `/move/session`,
   `/move/statistics`. Pick the topic in `HELP_TOPICS` that fits best and say why. Cover, as far as the word cap
   allows (most important first): pick a routine and a level; the session buttons (take the real ones from the
   code); "Show me how" (three short steps and a demo video of a person — every exercise has one now); sounds:
   beeps, voice, and background **Music** with the moods Happy / Calm / Drive (`moveSounds…`, `moveMood…` in
   `app_en.arb`); the next-exercise sheet in Get ready and rests ("Got it"); confetti + cheer; stop early → "Good
   start!" end screen; a routine counts when at least half was done; week goal and statistics; videos and music
   load from the internet (mobile data: check what the app asks); offline the sloth pictures still work; the
   safety note (copy its meaning from the app, never write medical advice). Read
   `../familyplanner-app/decisions/move-workout.md` and the app reports named in Part 004.
2. **Focus timer** (list #143 + #497). Route `/focus`, Home tile Focus. Cover: start, pause, breaks, minutes and
   rounds (the Timer sheet), the switch "Start breaks and rounds by itself" (what OFF and ON do — Part 004), the
   sound, keep the screen on, the buddy (change it right in the timer settings) and its video, offline. **NEW in
   1.18:** on iPhone (iOS 16.1+) the timer shows on the Dynamic Island and the lock screen — buddy head, time left,
   round circle, one button on iOS 17 (Pause / Resume / Start break / Next round); turn it off with "Lock screen &
   Dynamic Island" in the timer settings. Check each fact in `../familyplanner-app` at HEAD
   (`kFocusLiveActivityReady` is `true` since app `f2bf8901`).
3. **Routes:** remove `/move`, `/move/routine/:key`, `/move/session`, `/move/statistics` and `/focus` from
   "pending" in `help/routes-allowlist.json` in the SAME commit (else the build goes red). Give each article the
   right `routes:` and `tryIt:`.
4. **Links:** at most two `related:` links FROM older articles to the new ones where it clearly helps (for example
   the Home tiles / features article). Say which in the report.
5. **24 translations** of both articles per `HELP-TRANSLATION-RULES.md`, `translatedFrom` = the English
   `updated`, button names exactly as each `../familyplanner-app/lib/l10n/app_<arb>.arb` says (zh-Hans →
   `app_zh.arb`, zh-Hant → `app_zh_Hant.arb`). Same blocks in the same order.
6. **Tick Part 004** in `help-impact-1-18-0.md`: every `#### [ ]` → `[x]`, `[=]` or `[-] skipped: <why>` (rules at
   the top of that file).

## Constraints

- Short sentences, easy words, "you" (the help's own style). The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch, Outlook two-way, Vault sharing, iCloud.
- Every fact from the app code at HEAD, not from a report alone. A fact you cannot confirm → leave it out, list it
  in the report.
- `npm run check:help` and `npm run build` green, in the FOREGROUND. Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green.
- Prove in `dist/` that with `LIVE_APP_VERSION` 1.17.0 neither new article has a page, and that
  `dist/help/<loc>.json` carries both with `since: 1.18.0` (all 25 locales).
- Grep: no "Move" as the feature name in any new article (the route string is fine).
- Spot-check 5 languages against their ARB (button names).

## Commit & push

- One commit: `docs(help): new articles Exercise and Focus timer for 1.18 (#156 #143 #497)`, body: help sync 1.18.0
  part 1 of 5, `Prompt: claude-prompts/2026-11-29/004-help-1-18-exercise-focus-new.md`.
- **Push now.** (A website push does not deploy.) Do NOT run `./deploy.sh`.

## Report

`claude-reports/2026-11-29/004-help-1-18-exercise-focus-new.md` (the repo's usual shape): the English text of both
articles word for word, the topic you picked and why, the routes removed from "pending", the `related:` links,
counts per language, the build proof, "Pictures owed" (what the help-shots run must shoot later), facts you could not
confirm, the sha. `## Help impact`: the two new article ids. In the report, never put the word "status" and the word
"blocked" on one line unless you really are stuck.
