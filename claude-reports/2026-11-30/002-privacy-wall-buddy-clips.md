# 002 — Privacy policy: the wall screen of the web app loads the Habits buddy clips too (#508)

**Result:** done · **Commit:** `4f66550d` docs(legal): the wall screen of the web app loads the Habits buddy clips too (#508). 29 files: 28 privacy pages + `tools/check-legal.mjs`. Pushed to origin/main. `./deploy.sh` was NOT run: Ammar deploys after Planning Claude's review.
**Step 0:** `e2410ccf` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed unstaged and untouched.

## Facts and the web code that proves them
The web report `../daili-web/claude-reports/2026-11-30/005-board-buddy-clips-wall.md` is there and says done (commit `4c2ba92`). I checked each fact in `../daili-web/src/features/board/` at HEAD `264d199`.

1. **Where from: confirmed.** `buddy/buddyClips.ts:24` `CLIP_BASE_URL = 'https://daili-buddy-clips.fsn1.your-objectstorage.com/'`, `:26` list `habits.json`, `:71-72` `clipUrl` = base + file.
2. **What the request holds: confirmed.** `buddy/buddyClipStore.ts:48` `CLIP_FETCH_INIT = { mode: 'cors', credentials: 'omit' }`. It is used for the list (`:71`) and for each clip (`:98`). It is the plain `fetch`, not the api client, so there is no token, no `X-Daili-*` header and no cookies. The URL is only the base + the file name from the list. Hetzner sees the device's IP address.
3. **When: confirmed.**
   - The list loads once per `dayKey` (`buddyClipStore.ts:81-90`). The loader starts only when the Habits tab has at least one buddy (`:183-188`: `key === ''` → nothing). It is called from `BoardHabits.tsx:193`, so only the Habits tab loads.
   - Then come the clips of the buddies in today's columns only. The person needs the game look on and a known buddy (`BoardHabits.tsx:183-192`). They load one file at a time, in a chain (`buddyClipStore.ts:120-131`).
   - Reduce motion means nothing loads (`:186` `prefersReducedMotion()` → return; `components/ui/tickMoment.ts:21-26` = `prefers-reduced-motion: reduce`).
4. **What stays on the device: confirmed.**
   - Good files stay as `Blob`s in a module-level `Map` for the page's life (`buddyClipStore.ts:53, 103-108`).
   - There is no localStorage / IndexedDB / Cache API for clips. The only `localStorage` uses in `buddy/` are the party day (`buddyGame.ts:129, 150`, `daili.board.party`) and the sound switch (`boardSound.ts:51, 59`). Neither is a clip.
   - The browser's normal HTTP cache may keep the files. The code comment says so (`buddyClipStore.ts:15`); it is normal browser behaviour.

## New text — English (`legal/privacy.en.html`)
A new span at the end of `<span id="habits-buddy-clips">` (nested inside it):
> The wall screen of the web app (the board at app.daili.app) loads the same list when its Habits tab first shows a buddy and again on each new day, then, one file at a time, the clips of the buddies shown on that tab; it loads nothing if the device is set to reduce motion. The browser keeps these clips in memory only while the page is open and may also keep them in its normal cache; the web app does not save them itself.

Also changed: "Like any download, they show Hetzner your ~~phone's~~ **device's** IP address."

## New text — German (`legal/datenschutz.de.html`, du)
> Der Wandbildschirm der Web-App (das Board auf app.daili.app) lädt dieselbe Liste, wenn sein Tab Gewohnheiten zum ersten Mal einen Kumpel zeigt, und dann an jedem neuen Tag noch einmal, danach Datei für Datei die Clips der Kumpels, die auf diesem Tab zu sehen sind; ist das Gerät auf weniger Bewegung eingestellt, lädt er nichts. Der Browser behält diese Clips nur im Arbeitsspeicher, solange die Seite offen ist, und eventuell auch in seinem normalen Cache; die Web-App selbst speichert sie nicht.

Also changed: "Wie bei jedem Download sieht Hetzner dabei die IP-Adresse deines ~~Handys~~ **Geräts**."

- The service-provider item and the where-data-is-processed paragraph already say "the buddy clips of Habits" at Hetzner. They stay true, so they were not changed.
- The existing sentence "These downloads carry no account data — no sign-in, no name, no family and nothing you wrote" comes after the span and now covers the wall too. That is true (fact 2).

## Facts I could not confirm
None of the facts I wrote. Left out on purpose:
- The clips still load during Night or quiet hours; they just don't play (`clipsOff` only stops playing). The text does not claim otherwise.
- The byte-length and SHA-256 check, the "a failed file is not asked for again", and the CORS state of the bucket (#510): too fine for the policy.

## Locales
- **Who translated:** all 26 other locales were translated from the English by 4 sub-agents (model Opus 5.5). I waited for all 4 before the build and the commit. A fifth agent was started first by mistake with an empty brief; it did nothing and touched no file.
- **Words:** each page's own words were used: "wall screen" from its `wall-screens` paragraph, and Habits, buddy, list, clips and reduce motion from its `habits-buddy-clips` span. No page had a word for "board", so each agent chose one local word (e.g. fr "tableau", es "tablero", ja "ボード", zh "看板"). ja, hi and pt split the first sentence in two. A native check of ar and hi is worth it, as before.
- **Checked on disk, all 28 pages (a script):**
  - `wall-buddy-clips` appears once, nested in `habits-buddy-clips`, ending `</span></span>`, inside the one-line `<p id="focus-move-media">…</p>`.
  - The line holds exactly 2 `<span` and 2 `</span>`.
  - `datetime="2026-11-30"` appears once. The date was already today's (001 of today set it), so it did not change.
  - `git diff --numstat`: all 28 pages are `1 1`, the same one line as English.

## Guard and build
- `tools/check-legal.mjs`: new `WALL_CLIPS_MUST_CONTAIN` + `WALL_CLIPS_WHY` (points to this prompt). It works the same way as `HABITS_CLIPS_MUST_CONTAIN`: it cuts out the `<p id="focus-move-media">…</p>` paragraph and requires the span inside it.
- The guard fails without the span. I ran it after EN + DE and before the translations: it failed for exactly the 26 untranslated locales, e.g. `legal/privacy.fr.html does not contain <span id="wall-buddy-clips"> inside <p id="focus-move-media"> — …`. EN and DE passed.
- `npm run build`: exit 0. Output: `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 3759 pages`.
- `npm test`: exit 0.

## Changelog
No line: the prompt allows changes only to `legal/**` and `tools/check-legal.mjs`.

## Open items for Ammar
- Planning Claude reviews EN + DE, then Ammar runs `./deploy.sh` before web phase 4 goes live.

## Help impact
none
