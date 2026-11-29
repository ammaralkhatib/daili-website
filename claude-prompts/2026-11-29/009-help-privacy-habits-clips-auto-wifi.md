# Help + privacy: the Habits buddy clips now load by themselves on Wi-Fi (#422, #495)

## Why
App prompt `../familyplanner-app/claude-prompts/2026-11-29/012-habits-clips-auto-on-wifi.md`
(this run waits for its report) changed when the Habits buddy clips download, by Ammar's decision
of 2026-11-29 ("1"): on Wi-Fi the phone loads the missing clips of the shown buddy BY ITSELF, in
the background; on mobile data they wait for Wi-Fi, or the person taps "Load moving clips", which
now sits at the top of the buddy picker, under "Game look". Two texts written today still say the
clips load only after a tap — both must be true before 1.18.0 ships:

1. Help article `habits-stars` (written by `005-help-1-18-habits-buddy-archived`, `51b20e26`), EN
   `help/en/habits/stars.md`, the paragraph "With **Load moving clips** there, your buddy moves …
   They load once per phone; on mobile data, daili asks first." — in all 25 help languages.
2. Privacy `<span id="habits-buddy-clips">` inside `#focus-move-media` (written by `003`,
   `25450942`, NOT deployed yet) — "it loads a buddy's clips only when you tap "Load moving clips"
   in the buddy picker …" and the list sentence before it — in every `legal/privacy.*.html` and
   `legal/datenschutz.de.html` (28 locales).

## First: check the facts in the app code
Read the app report `../familyplanner-app/claude-reports/2026-11-29/012-habits-clips-auto-on-wifi.md`
(section "Facts for the website prompt") and check each fact in `../familyplanner-app/lib/features/habits/`
yourself. A fact the code does not confirm → do NOT write it; list it under "Facts I could not
confirm" in the report. Planned facts (the code decides):
- The list file is read when the buddy picker opens, and when Habits shows your own buddy (or a
  child's without a login) with the game look on — at most every 10 minutes; on mobile data Habits
  reads it only when the phone already keeps clips.
- On Wi-Fi (a connection the phone does not mark as mobile data), the app then loads the missing
  clips of that ONE buddy by itself, in the background. Not under Reduce motion.
- On mobile data nothing loads until Wi-Fi, or until you tap "Load moving clips" in the buddy
  picker (the app asks you first and shows the size).
- The clips of at most two buddies are kept (unchanged). Nothing is sent: plain downloads, no
  account data (unchanged — keep the paragraph's other sentences).

## Requirements
1. **Help `habits-stars`, all 25 languages:** rewrite only that one paragraph (and the `updated:`
   date = the day of this run). English idea, ≤ 2 short sentences, the article must stay ≤ 150
   words: "Your buddy also moves when you tap it, tick and party: on Wi-Fi its moving clips load
   by themselves, once per phone. On mobile data, tap **Load moving clips** at the top of that
   sheet (daili asks first)." Bold labels = the app's own ARB values in that language (look them up
   in `../familyplanner-app/lib/l10n/app_<arb>.arb`: `habitsBuddyClipsLoad` without "({size})",
   and the Game look label if you name it). Every other line of the article stays.
2. **Privacy, 28 locales:** inside `<span id="habits-buddy-clips">` (keep the span and its id),
   rewrite the sentence(s) about WHEN the list and the clips load to the checked facts. Keep the
   first sentence ("… being rolled out step by step …") and "keeps the clips of at most two
   buddies". You write English and German (authoritative, "du") yourself, in the style of the page;
   the other locales are translated from the English. "Last updated" (text + `datetime`) = the day
   of this run, in every changed legal file.
3. Translations: sub-agents allowed (model `claude-opus-5-5`), wait for all before the commit.
   Check every changed file on disk: same diff shape per locale, complete `<p>…</p>`, front matter
   intact.
4. Only `help/*/habits/stars.md` and `legal/**` change. No other help article, no `tools/` change
   (the guard `HABITS_CLIPS_MUST_CONTAIN` still passes because the span stays).

## Constraints
- Do NOT stage `static/assets/img/photos/` (an old untracked folder — leave it).
- Do NOT run `./deploy.sh` and do NOT change `LIVE_APP_VERSION` — Ammar deploys once before he
  submits 1.18.0.
- This run starts after the help-sync run (`004`–`008`) is finished; if `git log` does not show
  `008-help-1-18-lists-meals-notes-final` committed, stop and say so (do not write "blocked" next to
  "status" unless you really stop).

## Build
`npm run build` passes (`legal OK · … 28 locale(s)` and the help checks).

## Commit & push
`docs(help,legal): Habits buddy clips load by themselves on Wi-Fi (#422 #495)`; body
`Prompt: claude-prompts/2026-11-29/009-help-privacy-habits-clips-auto-wifi.md`. **Push now.**

## Report
- Write `claude-reports/2026-11-29/009-help-privacy-habits-clips-auto-wifi.md` with the
  **file-write tool** (never a shell heredoc), check `wc -c` > 0.
- Each fact with the app code line that proves it; the new EN + DE privacy sentences and the new EN
  help paragraph in full (quote blocks); facts not confirmed; locales done; word count of EN
  `habits-stars`; build result; SHA + push.
- `## Help impact`: `habits-stars` updated (this prompt).
- 🔴 The run script stops when one report line holds the word "status" together with the word
  "blocked". Use "blocked" ONLY if you really are blocked.
- Every sub-agent you start MUST use the model `claude-opus-5-5`.
