# Privacy policy: the wall screen of the web app loads the Exercise videos and music too

## Why

List #508 phase 6 (web prompts `../daili-web/claude-prompts/2026-12-01/004-board-exercise-core.md`,
`005-board-focus-exercise-hub.md`, `006-board-exercise-session.md`, `007-board-exercise-sound-wall-rules.md`, which
run right before you): the web app's wall board (`https://app.daili.app/board`) now has **Exercise** next to Focus
(one rail tab "Focus & Exercise"). It runs the phone's three routines with the Move sloth, nobody picked, nothing
saved. It loads the Move list `workout.json`, the opened routine's sloth videos, a "Show me how" demo video on a tap,
and the routine's music from our public bucket at Hetzner — the same files the phone loads; it can speak the exercise
names with a voice of the browser; the tablet remembers the level per routine in its own browser storage.

The privacy paragraph `id="focus-move-media"` (EN `legal/privacy.en.html` line 42) says what the wall screen loads
for Habits (span `id="wall-buddy-clips"`) and Focus (span `id="wall-focus-videos"`, written by `2026-12-01/001`). It
must also say the truth for Exercise on the wall before Ammar deploys phase 6.

As in `2026-12-01/001-privacy-wall-focus-videos.md` (read it and its report first), **you write the sentences** in the
style, tone and structure of `legal/privacy.en.html` and `legal/datenschutz.de.html` (German is authoritative, "du")
— **after checking every fact against the web code** in `../daili-web`: read the report
`../daili-web/claude-reports/2026-12-01/007-board-exercise-sound-wall-rules.md`, section `## Privacy facts`, then the
code it names. A fact the code does not confirm → do NOT write it; list it under "Facts I could not confirm" in the
report. If that web report is missing or says the run was blocked, stop and write your report saying so.

## The facts to check, then cover

1. **Where from:** the same base `https://daili-buddy-clips.fsn1.your-objectstorage.com/`, list `workout.json`, the
   sloth (`coach`) videos of the opened routine, one demo video per "Show me how" tap, one music file.
2. **What the request holds:** a plain browser fetch — no sign-in token, no account or family id, nothing the user
   wrote (check the exact options). Hetzner sees the IP address of the device the board runs on.
3. **When:** the list when the routine list opens; the routine's sloth videos when its start screen opens; a demo only
   on "Show me how"; the music only when a routine starts with sound allowed (or sound is switched on during it); no
   videos when the device is set to reduce motion. Check and write what is true (e.g. that only one routine's files
   are kept).
4. **What stays on the device:** the browser keeps the files in memory while the page is open and in its normal
   cache; the web app itself keeps NO file. In its local storage the tablet keeps only the level picked per routine
   (`daili.board.move.levels`) — about no person, never sent; a running routine, finished routines and any statistics
   are NOT kept anywhere (check it).
5. **The voice:** the exercise names are spoken only with a voice that the browser marks as running on the device
   itself (`localService`); the text is sent nowhere — check it in the code. Compare with the existing `id="voice"` /
   `id="read-aloud"` paragraphs; change them only if they would now be wrong for the web (e.g. if one says the web
   never speaks). Otherwise the voice half-sentence goes into the new span.

## Where the text goes

- In the paragraph `id="focus-move-media"`: after the span `<span id="wall-focus-videos">…</span>` (keep it and the
  earlier spans unchanged) ONE to THREE new sentences for Exercise on the wall, wrapped in a new
  `<span id="wall-exercise-media">…</span>`, e.g. starting "Its Exercise part loads the Exercise list, the sloth
  videos of the routine you open …". Keep the rest.
- If the "Family wall screen" paragraph (or section 3 "The web app") lists what the tablet keeps in local storage, add
  the level per routine there in the same style (only if the code confirms it). Otherwise put it into the new span.
- The service-providers list and the where-data-lives paragraph already name "the videos and music of Focus and Move"
  at Hetzner — no change unless a fact above makes them wrong.
- Nothing else changes.

## Requirements

1. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same change in every other `legal/privacy.*.html`.
   "Last updated" (text and `datetime`) = the day of this run.
2. You write English and German yourself (German: the app's name for this part is "Training", the routines are
   "Übungsrunden", the sloth is "das Faultier"). The other locales: translate from the English (sub-agents allowed;
   wait for all of them before the commit). Check every file on disk: same diff shape, the date, complete `<p>…</p>`.
3. Guard `tools/check-legal.mjs`: every privacy locale must contain `<span id="wall-exercise-media">` inside the
   `id="focus-move-media"` paragraph — the same way as the `wall-focus-videos` guard, with its WHY line pointing to
   this prompt.
4. Only `legal/**` and `tools/check-legal.mjs` change. Terms pages and help: no change.

## Build

`npm run build` passes (`legal OK · …`). Check that the guard would fail without the new span (on a copy in a temp
folder, or by reading the code) — do not commit a broken file.

## Commit & push

`docs(legal): the wall screen's Exercise loads the Move videos and music (#508)`; body
`Prompt: claude-prompts/2026-12-01/002-privacy-wall-exercise-media.md`. 🔴 Do NOT stage `static/assets/img/photos/`
(an old untracked folder — leave it). **Push now** (Ammar starts this run only after phase 5 is deployed and looked at,
#523). **Do NOT run `./deploy.sh`** — Ammar deploys after Planning Claude's review.

## Report

- Write `claude-reports/2026-12-01/002-privacy-wall-exercise-media.md` with the **file-write tool** (never a shell
  heredoc), then check `wc -c` on it is more than 0. About half a page: each fact with the web code line that proves
  it, the new EN + DE sentences in full (quote blocks), facts not confirmed, locales done, build result, SHA + push.
- `## Help impact`: none.
- 🔴 The run script stops when one report line holds the word "status" together with the word "blocked". Use
  "blocked" ONLY if you really are blocked.
- Every sub-agent you start MUST use the model `claude-opus-5-5`.
