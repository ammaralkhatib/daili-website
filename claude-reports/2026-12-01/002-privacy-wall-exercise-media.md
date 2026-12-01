# 002 — Privacy policy: the wall screen's Exercise loads the Move videos and music (#508)

**Result:** done · **Commit:** `e7d429a4` docs(legal): the wall screen's Exercise loads the Move videos and music (#508). 29 files: 28 privacy pages + `tools/check-legal.mjs`. Pushed to origin/main together with this report's commit. `./deploy.sh` was NOT run: Ammar deploys after Planning Claude's review.
**Step 0:** nothing to commit. The tree held only the untracked `static/assets/img/photos/`, which stayed unstaged and untouched. No commits were held.

## Facts and the web code that proves them
The web report `../daili-web/claude-reports/2026-12-01/007-board-exercise-sound-wall-rules.md` is there and says done (code `49a8d4e`). I checked each fact in `../daili-web/src/features/board/` at HEAD `90625c3`.

1. **Where from: confirmed.** `clipBucket.ts:7` `CLIP_BASE_URL = 'https://daili-buddy-clips.fsn1.your-objectstorage.com/'`. `move/moveClips.ts:66` list = base + `workout.json`; `:119` every file = base + file name. Files are coach clips, demos and music (`:86`, `:110-115`).
2. **What the request holds: confirmed.** `moveClips.ts:78` `MOVE_CLIP_FETCH_INIT = { mode: 'cors', credentials: 'omit' }`, used for the list (`:283`) and each file (`:342`). Plain `fetch`, not the api client: no token, no `X-Daili-*` header, no cookies. Hetzner sees the device's IP address (covered by the paragraph's existing sentence).
3. **When: confirmed.**
   - The list when the routine list opens: `move/BoardMoveList.tsx:37-40` (skipped under reduce motion there).
   - The routine's sloth (coach) clips when its start screen opens: `move/BoardMoveStart.tsx:52-54` → `loadRoutineClips` (`moveClips.ts:386-397`).
   - One demo only on "Show me how": `move/MoveHowPopup.tsx:49-51` → `loadDemoClip` (`moveClips.ts:416-429`).
   - Music only for a started routine while sound may play: `move/moveSoundDirector.ts:235-245` (`session !== null && audible`, asked again when sound comes on later); `audible` = Sound switch on and not Night / quiet hours (`buddy/BoardSoundProvider.tsx:59`, `moveSoundDirector.ts:24-26`).
   - No videos under reduce motion: `moveClips.ts:388`, `:422`. Music is not stopped by reduce motion (`:399-410`), so the text says "no videos", not "nothing".
   - Only one routine's files kept: `selectRoutine` revokes and drops all other files (`moveClips.ts:321-333`), and a late answer for another routine is not kept (`:349`).
4. **What stays on the device: confirmed.**
   - Files as `Blob` + object URL in module memory for the page's life (`moveClips.ts:346-357`); no localStorage / IndexedDB / Cache API for files. Normal HTTP cache = browser behaviour.
   - Local storage: ONE key, `daili.board.move.levels` = level per routine (`move/moveStorage.ts:22`, `:54-61`; header `:1-11`: never a finished routine, a time, a person or a running routine; nothing to the server).
   - A running routine lives in React state only (`move/MoveProvider.tsx:7-9`, `move/moveContext.ts:7`). The only `localStorage` uses in `move/` are in `moveStorage.ts`.
5. **The voice: confirmed.** `move/moveAudio.ts:84-104` `pickMoveVoice` returns ONLY a voice with `localService === true` (`:91`), else null; `:138` no voice → silence; `:150` `synth.speak` (browser `speechSynthesis`). The text goes to no server. The `id="voice"` (phone speech recognition) and `id="read-aloud"` (phone speech engine) paragraphs do not say the web never speaks, so they stay true and were not changed; the voice sentence went into the new span.

## New text — English (`legal/privacy.en.html`)
New span `<span id="wall-exercise-media">`, placed after the `wall-focus-videos` span (unchanged) and before "These downloads carry no account data…":
> The wall screen's Exercise part loads the Exercise list when its list of routines opens, the sloth videos of a routine when that routine's start screen opens, one demo video only when you tap "Show me how", and the routine's music only after the routine has started and only while the wall's sound may play; it loads no videos if the device is set to reduce motion, the browser keeps the files of only one routine in memory while the page is open and may also keep them in its normal cache, and the web app does not save them itself. It speaks the names of the exercises only with a voice that the browser runs on the device itself, so the text is sent nowhere. Of a routine, the tablet's browser keeps only the level picked for it, in its local storage; a running or finished routine is saved nowhere, and none of this is about a person or sent to us.

## New text — German (`legal/datenschutz.de.html`, du)
> Der Bereich Training des Wandbildschirms lädt die Trainings-Liste, wenn sich seine Liste der Übungsrunden öffnet, die Videos des Faultiers einer Übungsrunde, wenn sich deren Startbildschirm öffnet, ein Vorführvideo nur, wenn du auf „Zeig mir, wie“ tippst, und die Musik der Übungsrunde erst, wenn sie gestartet ist, und nur, solange der Ton des Wandbildschirms spielen darf; er lädt keine Videos, wenn das Gerät auf weniger Bewegung eingestellt ist, der Browser behält die Dateien von nur einer Übungsrunde im Arbeitsspeicher, solange die Seite offen ist, und eventuell auch in seinem normalen Cache, und die Web-App selbst speichert sie nicht. Die Namen der Übungen spricht er nur mit einer Stimme, die der Browser auf dem Gerät selbst ausführt, sodass der Text nirgendwohin gesendet wird. Von einer Übungsrunde behält der Browser des Tablets nur die dafür gewählte Stufe, in seinem lokalen Speicher; eine laufende oder beendete Übungsrunde wird nirgends gespeichert, und nichts davon betrifft eine Person oder wird an uns gesendet.

"Zeig mir, wie" and "Stufe" are the web app's own German words (`daili-web/src/i18n/de.ts` `board.move.showMeHow`, `level`); "Training" is `board.move.title`.

- **Where the level went: into the new span.** As in 001: section 3 lists the signed-in web app's display settings and the "Family wall screen" paragraph names only the screen's key; neither lists what the wall tablet keeps.
- The service-provider item and the where-data-lives paragraph already name "the videos and music of Focus and Move" at Hetzner; they stay true and were not changed.
- **"Last updated"** was already `2026-12-01` (today, from 001), so the date line did not change. Every page's diff is the paragraph line only (`1 1`).

## Facts I could not confirm
None of the facts I wrote. Left out on purpose (too fine for the policy): the byte-length + SHA-256 check, file and size limits, and that a failed list is retried only on a new day. The words "Night" and "quiet hours" are left out; "only while the wall's sound may play" covers them.

## Locales
- **Who translated:** 4 sub-agents (model Opus 5.5) did the other 26 locales from the English, using each page's own words from its `wall-buddy-clips` / `wall-focus-videos` spans and the UI words (`title`, `showMeHow`, `level`) from `daili-web/src/i18n/<loc>.ts`. I waited for all 4 before the build and the commit.
- **Worth a native check:**
  - Most locales now name the phone's Move part (e.g. fr Bouger, sv Rörelse, th ขยับกาย) and the wall's part with the web app's `title` (Exercices, Träning, ออกกำลังกาย) in the same paragraph — the same split as the English (Move / Exercise).
  - ru, hi, ar have no web language file: part name, button and level word are the translators' own (ru «Показать, как», hi “तरीका दिखाएँ”, ar «أرني كيف»).
  - The sloth word can also read as "lazy" in fr (paresseux), es (perezoso) and ro (leneș); id "kungkang" and hi/th loanwords "स्लॉथ"/"ตัวสลอธ" are less common.
  - el: "πρόγραμμα" (routine) sits next to "πρόγραμμα περιήγησης" (browser).
  - ja and ko have 4 sentences; the others have 3.
- **Checked on disk, all 28 pages (a script):** `wall-exercise-media` appears once, directly after the `wall-focus-videos` span, inside the one-line `<p id="focus-move-media">…</p>`; the line holds exactly 4 `<span` and 4 `</span>`, no HTML inside the new span; `datetime="2026-12-01"` once. `git diff --numstat`: all 28 pages `1 1`.

## Guard and build
- `tools/check-legal.mjs`: new `WALL_EXERCISE_MUST_CONTAIN` + `WALL_EXERCISE_WHY` (points to this prompt), the same cut-out-the-paragraph check as `WALL_FOCUS_MUST_CONTAIN`.
- **The guard fails without the span.** I ran it after EN + DE, before the translations: it failed for exactly the 26 untranslated locales, e.g. `legal/privacy.fr.html does not contain <span id="wall-exercise-media"> inside <p id="focus-move-media"> — …`.
- `npm run build`: exit 0. `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 4059 pages`.
- `npm test`: exit 0.

## Changelog
No line: the prompt allows changes only to `legal/**` and `tools/check-legal.mjs`.

## Open items for Ammar
- Planning Claude reviews EN + DE, then Ammar runs `./deploy.sh` before web phase 6 (wall Exercise) goes live.

## Help impact
none
