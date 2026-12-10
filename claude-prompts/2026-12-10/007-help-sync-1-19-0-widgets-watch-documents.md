# Help sync 1.19.0 (4 of 5): Widgets, Apple Watch, Documents & photos, the rest

Standard lane, website only. Part 4 of the 1.19.0 help sync (release 1.19.0, chat 79.3; list #709 #682 #533).
Prompts 004–006 ran before you. **Read first:** `claude-prompts/2026-12-10/HELP-SYNC-1-19-0-COMMON.md` and
**Part 007** of `claude-prompts/2026-12-10/help-impact-1-19-0.md`.

## Scope
- In: the widgets article(s), the Apple Watch article(s), `help/<loc>/vault/*`, the welcome / start articles the
  Part 007 lines name, weather, `help-impact-1-19-0.md` (tick Part 007).
- Out: everything another Part owns, the 5 Nutrition articles (they stay `since: 99.0.0` — mark Nutrition lines
  `[-] skipped: not on in 1.19.0`), legal pages, marketing pages, pictures, `LIVE_APP_VERSION`.

## Requirements
1. **#709 Widgets:** the new look of the Home widgets; the NEW **Month widget** (iPhone Large, iPad also Extra Large;
   Android 4×4, resizable down to 3×3; "<" ">" switch the month inside the widget; tap a day to open it; Android
   can be see-through); the lock-screen widgets (Today, To-dos, Shopping, Dinner, Birthday); lists that scroll; the
   Calendar widget "Show" filter. Full note + report lines in Part 007. **Never** write that iPhone widgets update
   in the background. Widget pictures: the harness cannot shoot home-screen widgets — note them under "Pictures
   owed" as "widget (manual)".
2. **#682 Apple Watch:** the shopping page lists all shopping lists; My to-dos shows mine + nobody's with any date.
   Never write Siri on the watch. Pictures → "Pictures owed" (`tool/watch-shots.sh`).
3. **Documents:** scan a paper with the camera — the phone finds the edges and straightens the page, all pages are
   saved as one PDF in the folder; scan in one tap from the Documents screen (Daili asks for the folder after the
   scan) or inside a folder. Check the button names at the tag.
4. **#533 Glass folders:** alt texts "folder cards" → "glass folders" (all locales); the pictures → "Pictures owed"
   (`vault-photos`, `vault-documents`). Optional line: "All photos is the first folder …" if true at the tag.
5. All other Part 007 lines (vault sharing from inside, loading sign, sync on open, welcome screen, weather …).
   Tick Part 007.

## Commit
`docs(help): 1.19 widgets (Month, lock screen), Apple Watch, document scan, glass folders (#709 #682 #533)`, body:
help sync 1.19.0 part 4 of 5, `Prompt: claude-prompts/2026-12-10/007-help-sync-1-19-0-widgets-watch-documents.md`.
Push.
