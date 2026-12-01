# 001 — Privacy policy: the wall screen's Focus tab loads the Focus buddy videos (#508)

**Result:** done · **Commit:** `0b25efc5` docs(legal): the wall screen's Focus tab loads the Focus buddy videos (#508). 29 files: 28 privacy pages + `tools/check-legal.mjs`. Pushed to origin/main. `./deploy.sh` was NOT run: Ammar deploys after Planning Claude's review.
**Step 0:** `2b43553c` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed unstaged and untouched.

## Facts and the web code that proves them
The web report `../daili-web/claude-reports/2026-12-01/003-board-focus-wall-rules.md` is there and says done (code `9fedfc1`). I checked each fact in `../daili-web/src/features/board/` at HEAD `928d9f5`.

1. **Where from: confirmed.** `buddy/buddyClips.ts:24` `CLIP_BASE_URL = 'https://daili-buddy-clips.fsn1.your-objectstorage.com/'`. `focus/focusClips.ts:43` list = base + `manifest.json`. `:85-86` clip = base + file name.
2. **What the request holds: confirmed.** `focusClips.ts:55` `FOCUS_CLIP_FETCH_INIT = { mode: 'cors', credentials: 'omit' }`. It is used for the list (`:209`) and for each clip (`:261`). It is the plain `fetch`, not the api client: no token, no `X-Daili-*` header, no cookies. Nothing in `focus/` imports the api client. Hetzner sees the device's IP address.
3. **When: confirmed.**
   - `BoardFocus` is only rendered when the Focus tab is shown (`BoardPage.tsx:575-576`, `view === 'focus'`).
   - Its effect loads clips only for a picked buddy that has pictures (`BoardFocus.tsx:62-66`). The buddy can be one picked earlier and kept on the tablet. The list itself is only asked from `loadFocusBuddyClips` (`focusClips.ts:299`), so no buddy means no list either.
   - Only that buddy's two clips (focus, break) load, one at a time (`focusClips.ts:149-157, 297-309`).
   - At most two buddies are kept (`:52`); a third drops the oldest and revokes its URLs (`:242-256`).
   - Reduce motion means nothing loads, not even the list (`BoardFocus.tsx:64`, `focusClips.ts:298`; `components/ui/tickMoment.ts:21-26` = `prefers-reduced-motion: reduce`).
4. **What stays on the device: confirmed.**
   - Good files are kept as `Blob`s with one object URL in module memory for the page's life (`focusClips.ts:176, 272-278`). There is no localStorage / IndexedDB / Cache API for videos.
   - The browser's normal HTTP cache may keep the files (code comment `:26`; normal browser behaviour).
   - Local storage, three keys only (`focus/focusStorage.ts:21-23`):
     - `daili.board.focus.buddy`: the animal key.
     - `daili.board.focus.settings`: focus, break and long-break minutes, plus rounds (`:80-87`).
     - `daili.board.focus.session`: the timer once started. It is cleared at `ready` (`:97-102`) and holds phase, round, seconds and times only (`focusSession.ts:438-449`).
   - None of these is about a person. They are read and written only by `FocusProvider.tsx:76-98, 183-189`, and none is sent to the server.

## New text — English (`legal/privacy.en.html`)
A new span `<span id="wall-focus-videos">`, placed after `…</span></span>` (habits + wall clips spans, unchanged) and before "These downloads carry no account data…":
> The wall screen's Focus tab loads the Focus list and the two videos of the buddy picked on its timer — only when the tab is open with a buddy picked, and nothing if the device is set to reduce motion; the browser keeps the videos of at most two buddies in memory only while the page is open and may also keep them in its normal cache, and the web app does not save them itself. In its local storage the tablet's browser also keeps the last buddy picked there, the timer's minutes and rounds and a started timer, so that a reload brings them back; none of this is about a person, and none of it is sent to us.

## New text — German (`legal/datenschutz.de.html`, du)
> Der Tab Fokus des Wandbildschirms lädt die Fokus-Liste und die zwei Videos des Kumpels, der an seinem Timer gewählt ist — nur, wenn der Tab mit einem gewählten Kumpel offen ist, und nichts, wenn das Gerät auf weniger Bewegung eingestellt ist; der Browser behält die Videos von höchstens zwei Kumpels nur im Arbeitsspeicher, solange die Seite offen ist, und eventuell auch in seinem normalen Cache, und die Web-App selbst speichert sie nicht. In seinem lokalen Speicher behält der Browser des Tablets außerdem den zuletzt dort gewählten Kumpel, die Minuten und Runden des Timers und einen gestarteten Timer, damit sie nach einem Neuladen wieder da sind; nichts davon betrifft eine Person, und nichts davon wird an uns gesendet.

- **Where the local-storage half went: into the new span.** Section 3 (EN :18) lists the display settings of the signed-in web app, not the wall. The "Family wall screen" paragraph (EN :60) names only the screen's key. Neither is a list of what the wall tablet keeps: its sound switch and the Habits party day are not named there either. Adding Focus to one of them would make that list look complete when it is not, so I chose the prompt's "otherwise" branch. Each locale's diff stays one line.
- The service-provider item and the where-data-lives paragraph already name "the videos and music of Focus and Move" at Hetzner. They stay true and were not changed. The following sentence ("These downloads carry no account data … your device's IP address") now covers the Focus videos too, and that is true (fact 2).

## Facts I could not confirm
None of the facts I wrote. Left out on purpose (too fine for the policy):
- The byte-length and SHA-256 check.
- A failed file is not asked for again until a reload, and a failed list is retried only on a new day.
- The ~3 MB memory cap.

## Locales
- **Who translated:** 4 sub-agents (model Opus 5.5) translated the other 26 locales from the English. I waited for all 4 before the build and the commit. Each one used its page's own words for wall screen, Focus, buddy, reduce motion, memory/cache and local storage, and took "timer" and "rounds" from the app's ARB files where they exist.
- **Sentences:** ja and ko split the first sentence in two (3 sentences); all others have 2.
- **French date:** "1er décembre 2026", the style the page used before ("1er octobre 2026").
- **Worth a native check:**
  - ar: "المؤقّت" (timer) sits close to the page's word for cache, "ذاكرة التخزين المؤقت".
  - hi and ru: there is no app ARB, so the timer and round words are the translators' own.
  - tr: the first sentence has two semicolons.
  - th: an extra space was added in a long list.
- **Checked on disk, all 28 pages (a script):**
  - `datetime="2026-12-01"` appears once and no `2026-11-30` is left.
  - `wall-focus-videos` appears once, right after `</span></span>`, inside the one-line `<p id="focus-move-media">…</p>`.
  - The line holds exactly 3 `<span` and 3 `</span>`, and there is no HTML inside the new span.
  - `git diff --numstat`: all 28 pages are `2 2` (date line + paragraph line).

## Guard and build
- `tools/check-legal.mjs`: new `WALL_FOCUS_MUST_CONTAIN` + `WALL_FOCUS_WHY` (points to this prompt). It works the same way as `WALL_CLIPS_MUST_CONTAIN`: it cuts out `<p id="focus-move-media">…</p>` and requires the span inside it.
- **The guard fails without the span.** I ran it after EN + DE and before the translations: it failed for exactly the 26 untranslated locales, e.g. `legal/privacy.fr.html does not contain <span id="wall-focus-videos"> inside <p id="focus-move-media"> — …`.
- `npm run build`: exit 0. `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 4059 pages`.
- `npm test`: exit 0.

## Changelog
No line: the prompt allows changes only to `legal/**` and `tools/check-legal.mjs`.

## Open items for Ammar
- Planning Claude reviews EN + DE, then Ammar runs `./deploy.sh` before web phase 5 (the wall Focus tab) goes live.

## Help impact
none
