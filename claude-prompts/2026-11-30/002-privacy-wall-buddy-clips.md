# Privacy policy: the wall screen of the web app loads the Habits buddy clips too

## Why

List #508 phase 4 (web prompt `../daili-web/claude-prompts/2026-11-30/005-board-buddy-clips-wall.md`, which runs
right before you): the web app's wall board (`https://app.daili.app/board`, Habits tab) now loads the buddy clip list
`habits.json` and the clips of the buddies on the board from our public bucket at Hetzner — the same files the phone
loads. The privacy paragraph `id="focus-move-media"` (EN `legal/privacy.en.html` :42, its span
`id="habits-buddy-clips"`) speaks only of "the app" and "your phone". It must also say the truth for the wall screen
before Ammar deploys phase 4.

As in `2026-11-29/003` (the prompt that wrote the Habits span — read it and its report first), **you write the
sentences** in the style, tone and structure of `legal/privacy.en.html` and `legal/datenschutz.de.html` (German is
authoritative, "du") — **after checking every fact against the web code** in `../daili-web` (read its report
`../daili-web/claude-reports/2026-11-30/005-board-buddy-clips-wall.md`, section `## Privacy facts`, then the code it
names). A fact the code does not confirm → do NOT write it; list it under "Facts I could not confirm" in the report.
If that web report is missing or says the run was blocked, stop and write your report saying so.

## The facts to check, then cover

1. **Where from:** the same base `https://daili-buddy-clips.fsn1.your-objectstorage.com/`, list `habits.json`.
2. **What the request holds:** a plain browser fetch — no sign-in token, no account or family id, nothing the user
   wrote (check the exact options, e.g. `credentials: 'omit'`). Hetzner sees the IP address of the device the board
   runs on.
3. **When:** the list when the board's Habits tab first shows (and again on a new day); then only the clips of the
   buddies shown on that tab. Nothing when the device is set to reduce motion. Check and write what is true.
4. **What stays on the device:** the browser keeps them in memory while the page is open and in its normal cache.
   Nothing is saved by the web app itself (check: no localStorage / IndexedDB for clips).

## Where the text goes

- Inside the span `<span id="habits-buddy-clips">` (keep it), after its last sentence: ONE or TWO new sentences for
  the wall screen, wrapped in a new `<span id="wall-buddy-clips">…</span>`, e.g. starting "The wall screen of the web
  app (the board) loads the same list and the clips of the buddies it shows …". Keep the rest of the paragraph.
- The paragraph's later sentence "Like any download, they show Hetzner your phone's IP address" — make it true for
  both (e.g. "your device's IP address"), in every locale.
- The service-providers list item (EN :99) and the where-data-is-processed paragraph (EN :142) already name the
  buddy clips of Habits at Hetzner — no change unless a fact above makes them wrong.
- Nothing else changes.

## Requirements

1. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same change in every other `legal/privacy.*.html`.
   "Last updated" (text and `datetime`) = the day of this run.
2. You write English and German yourself. The other locales: translate from the English (sub-agents allowed; wait
   for all of them before the commit). Check every file on disk: same diff shape, the date, complete `<p>…</p>`.
3. Guard `tools/check-legal.mjs`: every privacy locale must contain `<span id="wall-buddy-clips">` inside the
   `id="focus-move-media"` paragraph — the same way as `HABITS_CLIPS_MUST_CONTAIN`, with its WHY line pointing to this
   prompt.
4. Only `legal/**` and `tools/check-legal.mjs` change. Terms pages and help: no change.

## Build

`npm run build` passes (`legal OK · …`). Check that the guard would fail without the new span (on a copy in a temp
folder, or by reading the code) — do not commit a broken file.

## Commit & push

`docs(legal): the wall screen of the web app loads the Habits buddy clips too (#508)`; body
`Prompt: claude-prompts/2026-11-30/002-privacy-wall-buddy-clips.md`. 🔴 Do NOT stage `static/assets/img/photos/` (an
old untracked folder — leave it). **Push now. Do NOT run `./deploy.sh`** — Ammar deploys after Planning Claude's
review.

## Report

- Write `claude-reports/2026-11-30/002-privacy-wall-buddy-clips.md` with the **file-write tool** (never a shell
  heredoc), then check `wc -c` on it is more than 0. About half a page: each fact with the web code line that proves
  it, the new EN + DE sentences in full (quote blocks), facts not confirmed, locales done, build result, SHA + push.
- `## Help impact`: none.
- 🔴 The run script stops when one report line holds the word "status" together with the word "blocked". Use
  "blocked" ONLY if you really are blocked.
- Every sub-agent you start MUST use the model `claude-opus-5-5`.
