# Privacy policy: the wall screen of the web app loads the Focus buddy videos too

## Why

List #508 phase 5 (web prompts `../daili-web/claude-prompts/2026-12-01/001-board-focus-core.md`,
`002-board-focus-page.md`, `003-board-focus-wall-rules.md`, which run right before you): the web app's wall board
(`https://app.daili.app/board`) now has a **Focus tab** — the phone's Focus timer with a buddy picked on the timer. When
the tab is opened with a buddy, it loads the Focus video list `manifest.json` and that buddy's two videos (focus and
break) from our public bucket at Hetzner — the same files the phone loads — and the tablet remembers the buddy pick,
the timer numbers and a running timer in its own browser storage.

The privacy paragraph `id="focus-move-media"` (EN `legal/privacy.en.html` line 42) says the wall screen loads only the
**Habits** clips (span `id="wall-buddy-clips"`, written by `2026-11-30/002`). It must also say the truth for the Focus
videos on the wall before Ammar deploys phase 5.

As in `2026-11-30/002-privacy-wall-buddy-clips.md` (read it and its report first), **you write the sentences** in the
style, tone and structure of `legal/privacy.en.html` and `legal/datenschutz.de.html` (German is authoritative, "du") —
**after checking every fact against the web code** in `../daili-web`: read the report
`../daili-web/claude-reports/2026-12-01/003-board-focus-wall-rules.md`, section `## Privacy facts`, then the code it
names. A fact the code does not confirm → do NOT write it; list it under "Facts I could not confirm" in the report. If
that web report is missing or says the run was blocked, stop and write your report saying so.

## The facts to check, then cover

1. **Where from:** the same base `https://daili-buddy-clips.fsn1.your-objectstorage.com/`, list `manifest.json`, the
   picked buddy's two `.mp4` files.
2. **What the request holds:** a plain browser fetch — no sign-in token, no account or family id, nothing the user
   wrote (check the exact options). Hetzner sees the IP address of the device the board runs on.
3. **When:** only after the wall's Focus tab is opened with a buddy picked, or when a buddy is picked there; only that
   buddy's two videos; nothing when the device is set to reduce motion. Check and write what is true (e.g. how many
   buddies are kept at most).
4. **What stays on the device:** the browser keeps the videos in memory while the page is open and in its normal
   cache; the web app itself keeps NO video. In its local storage the tablet keeps the last picked buddy, the timer
   numbers and a running timer (`daili.board.focus.*`) — about no person, never sent to our server. Check this in the
   code.

## Where the text goes

- In the paragraph `id="focus-move-media"`: after the span `<span id="wall-buddy-clips">…</span>` (keep it unchanged)
  ONE or TWO new sentences for the wall's Focus tab, wrapped in a new `<span id="wall-focus-videos">…</span>`, e.g.
  starting "Its Focus tab loads the Focus list and the two videos of the buddy picked on the timer …". Keep the rest.
- If section 3 "The web app" lists the display settings the browser keeps in local storage, or the "Family wall
  screen" paragraph lists what the tablet keeps, add the Focus buddy pick, the timer numbers and a running timer there
  in the same style (only if the code confirms it). Otherwise put that half-sentence into the new span.
- The service-providers list and the where-data-lives paragraph already name "the videos and music of Focus and Move"
  at Hetzner — no change unless a fact above makes them wrong.
- Nothing else changes.

## Requirements

1. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same change in every other `legal/privacy.*.html`.
   "Last updated" (text and `datetime`) = the day of this run.
2. You write English and German yourself (German: the phone's word for the buddy in Focus is "Kumpel" — use it if you
   name the buddy). The other locales: translate from the English (sub-agents allowed; wait for all of them before the
   commit). Check every file on disk: same diff shape, the date, complete `<p>…</p>`.
3. Guard `tools/check-legal.mjs`: every privacy locale must contain `<span id="wall-focus-videos">` inside the
   `id="focus-move-media"` paragraph — the same way as `WALL_CLIPS_MUST_CONTAIN`, with its WHY line pointing to this
   prompt.
4. Only `legal/**` and `tools/check-legal.mjs` change. Terms pages and help: no change.

## Build

`npm run build` passes (`legal OK · …`). Check that the guard would fail without the new span (on a copy in a temp
folder, or by reading the code) — do not commit a broken file.

## Commit & push

`docs(legal): the wall screen's Focus tab loads the Focus buddy videos (#508)`; body
`Prompt: claude-prompts/2026-12-01/001-privacy-wall-focus-videos.md`. 🔴 Do NOT stage `static/assets/img/photos/` (an
old untracked folder — leave it). **Push now. Do NOT run `./deploy.sh`** — Ammar deploys after Planning Claude's
review.

## Report

- Write `claude-reports/2026-12-01/001-privacy-wall-focus-videos.md` with the **file-write tool** (never a shell
  heredoc), then check `wc -c` on it is more than 0. About half a page: each fact with the web code line that proves
  it, the new EN + DE sentences in full (quote blocks), facts not confirmed, locales done, build result, SHA + push.
- `## Help impact`: none.
- 🔴 The run script stops when one report line holds the word "status" together with the word "blocked". Use
  "blocked" ONLY if you really are blocked.
- Every sub-agent you start MUST use the model `claude-opus-5-5`.
