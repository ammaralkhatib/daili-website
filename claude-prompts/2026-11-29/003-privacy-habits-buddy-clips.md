# Privacy policy: the Habits buddy clips load from the same Hetzner storage as Focus and Move

## Why
List item #422 (Buddy videos on Habits) rides app 1.18.0. The app now reads the list file
`habits.json` and, after a tap, a buddy's clips from our public storage bucket at Hetzner. The
privacy paragraph `id="focus-move-media"` (EN `legal/privacy.en.html` :42) names only Focus and
Move. It must also name Habits before 1.18.0 ships. No clip exists yet (Ammar uploads them later),
but the app already asks for the list, so the text must be true from 1.18.0 on.

As in `2026-11-22/001` (the prompt that wrote this paragraph — read it and its report first),
**you write the sentences** in the style, tone and structure of the existing `legal/privacy.en.html`
and `legal/datenschutz.de.html` (German is authoritative, "du") — **after checking every fact below
against the app code** in `../familyplanner-app` (this run waits until app prompt
`2026-11-29/007` is done, so the code is there; read the app reports
`../familyplanner-app/claude-reports/2026-11-29/005-…`, `006-…`, `007-…`). A fact the code does
not confirm → do NOT write it; list it under "Facts I could not confirm" in the report.
Planning Claude reviews English + German before Ammar deploys.

## The facts to check, then cover
1. **Where from:** the same base `https://daili-buddy-clips.fsn1.your-objectstorage.com/`, list
   file `habits.json` (`lib/features/habits/data/…clips_client.dart` — find it).
2. **What the request holds:** its own client — no sign-in token, no account or family id, nothing
   the user wrote. Say in the report exactly which headers are sent. Hetzner sees the IP address.
3. **When:** the list loads when the person opens the buddy picker, and — only if the phone already
   keeps clips — when Habits opens; a buddy's clips load only when the person taps
   "Load moving clips" in the buddy picker; on mobile data the app asks first. Check whether
   anything loads earlier or in the background, and write what is true.
4. **What stays on the phone:** the kept clips (folder `habit_clips/`, outside the phone's backup,
   at most two buddies) and the last list. Check in code.
5. **Web / wall screen:** grep `../daili-web/src` for `habits.json` / `daili-buddy-clips`. Today
   only the app loads them — say "the app" unless the code shows otherwise.

## Where the text goes
- Paragraph `id="focus-move-media"` (keep the id): the bold lead names Habits too (e.g.
  **"Focus, Move and Habits videos and music."**) and ONE or TWO new sentences for the Habits
  buddy clips (facts 3 + 4), starting with "The buddy clips on Habits are being rolled out step by
  step, so they may not be offered to you yet." The rest of the paragraph stays.
- The service-providers list item (EN :99): Hetzner "… the videos and music of Focus and Move" →
  also the buddy clips of Habits. The where-data-is-processed paragraph (EN :142): the same short
  addition if it names Focus and Move.
- Nothing else changes.

## Requirements
1. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same changes in every other
   `legal/privacy.*.html` (28 locales). "Last updated" (text and `datetime`) = the day of this run.
2. You write English and German yourself. The other locales: translate from the English
   (sub-agents allowed; wait for all of them before the commit). Check every file on disk: same
   diff shape, the date, complete `<p>…</p>`.
3. Guard `tools/check-legal.mjs`: add a must-contain check that every privacy locale names Habits in
   this paragraph — e.g. a new anchor `<span id="habits-buddy-clips">` (or similar) inside
   `#focus-move-media`, required in every locale, with its WHY line pointing to this prompt, the
   same way as `FOCUS_MOVE_MUST_CONTAIN`.
4. Only `legal/**` and `tools/check-legal.mjs` change. Terms pages and help: no change.

## Build
`npm run build` passes (`legal OK · … 28 locale(s)`). Check that the guard would fail without the
new anchor (on a copy in a temp folder, or by reading the code) — do not commit a broken file.

## Commit & push
`docs(legal): the Habits buddy clips load from our Hetzner storage too (#422)`; body
`Prompt: claude-prompts/2026-11-29/003-privacy-habits-buddy-clips.md`. 🔴 Do NOT stage
`static/assets/img/photos/` (an old untracked folder — leave it). **Push now. Do NOT run
`./deploy.sh`** — Ammar deploys after Planning Claude's review.

## Report
- Write `claude-reports/2026-11-29/003-privacy-habits-buddy-clips.md` with the **file-write tool**
  (never a shell heredoc), then check `wc -c` on it is more than 0. About half a page: each fact
  with the app code line that proves it (and the headers sent), the new EN + DE sentences in full
  (quote blocks), facts not confirmed, locales done, build result, SHA + push.
- `## Help impact`: none.
- 🔴 The run script stops when one report line holds the word "status" together with the word
  "blocked". Use "blocked" ONLY if you really are blocked.
- Every sub-agent you start MUST use the model `claude-opus-5-5`.
