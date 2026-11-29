# Help sync 1.18.0 (5 of 5): Lists, Meals and Recipes, Notes, Budget, Documents and Photos, AI apps — open TikTok — and the final check of the whole sync

Standard lane, website only. Last part of the big 1.18.0 help sync (release pre-check § 4, list #284 #335 + the
lists/notes/meals/budget parts of #47 #438). Prompts 004–007 of this folder ran before you. Every sub-agent you start
MUST use model claude-opus-5-5. Write the report and every file with the file-write tool.

**Read first:** `claude-prompts/2026-11-29/help-impact-1-18-0.md` (this folder) — "Rules for the executor", **Part
008**, and the "Final check" at the end. `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`. The rules at the
top of `tools/help-lib.mjs`. The reports `claude-reports/2026-11-29/004-…` to `007-…` (what the other parts did).

**Nothing here goes live before the 1.18 store day:** a changed live article goes live with the next `./deploy.sh`,
which Ammar runs only after the app is in the stores (#496). Do NOT bump `LIVE_APP_VERSION`. Do NOT run
`./deploy.sh`. Help PICTURES are not in this run: never take, add or change a picture file; a wrong picture goes into
the report under "Pictures owed" (its alt text you may fix).

## Scope

- In: `help/*/lists/*.md`, `help/*/meals/*.md`, `help/*/notes/*.md`, `help/*/budget/*.md`, `help/*/vault/*.md`
  (NOT `vault/sharing.md`), `help/*/anywhere/ai-apps.md`, `help/*/anywhere/wall-tick.md` + `help/*/notifications/family.md`
  (only the web lines of Part 008), up to two NEW small Notes articles (only if Requirement 4 says so),
  `claude-prompts/2026-11-29/help-impact-1-18-0.md` (tick Part 008 + the final check).
- Out: `LIVE_APP_VERSION`, legal pages, marketing pages, pictures. **Stay hidden:** `vault/sharing.md`,
  `calendar/two-way-outlook.md`, `calendar/connect-icloud.md`.

## Requirements

1. **Go through Part 008 line by line.** For each `#### [ ]`: check the fact in the app at HEAD
   (`../familyplanner-app`, words from `lib/l10n/app_en.arb`) — and in `../daili-web/src` for web lines — then
   change the right article, or mark it already true / skipped. Vault sharing lines → `[-] skipped: hidden feature`.
2. **#284:** in the documents and photos articles the file action is **Send to another app** (not "Share").
3. **Open TikTok:** `help/en/meals/tiktok.md` `since: 99.0.0` → `since: 1.18.0` (TikTok ships ON). Check its text
   against the app at HEAD. At most one `related:` link to it from an older recipes article.
4. **Notes:** all notes in one list with a Private / Shared filter. The "2 small extra Notes articles" of #47: write
   them only if a real, true detail is missing from the notes articles today; else skip and say why.
5. **#335 meal times, meals part** (meal-settings, plan-week) from the meal-times report's "Release sync".
6. **Word cap:** when a line must go in, cut an older, less useful sentence; say which in the report.
7. **All 25 languages**, same rules as always (ARB words per language; zh-Hans → `app_zh.arb`, zh-Hant →
   `app_zh_Hant.arb`); bump `updated:` / `translatedFrom:`.
8. **Tick Part 008.**
9. **The final check of the whole sync** (end of `help-impact-1-18-0.md`), and tick its boxes:
   - Count `#### [ ]` per part. Any left in parts 004–007? Do NOT do that part's work here — list each one in the
     report under "Left open by earlier prompts" (Planning Claude decides).
   - Every article with `since: 1.18.0` (English) is in all 25 `dist/help/<loc>.json` and has no page with
     `LIVE_APP_VERSION` 1.17.0. List them all.
   - `vault-sharing`, `calendar-two-way-outlook`, `calendar-connect-icloud`: still `since: 99.0.0`, no `related:` to
     them anywhere.
   - `help/routes-allowlist.json` has no "pending" route left for `/move…`, `/focus`, `/habits/archived`.
   - Grep all help files: no "free forever" (any language: check the word for "forever" next to "free" in your
     judgment), no "Minzi", no Siri on the watch, no "Move" as the Exercise feature name.
   - A temporary build with `LIVE_APP_VERSION = '1.18.0'` (do NOT commit that change — undo it and build again
     with 1.17.0): every 1.18.0 article gets its page and no link points to a missing page. Say the counts.

## Constraints

- Short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch, Outlook two-way, Vault sharing, iCloud. Exercise,
  never Move.
- Every fact from the code at HEAD; a fact you cannot confirm → leave it out, list it.
- `npm run check:help` and `npm run build` green, in the FOREGROUND (on the committed state with 1.17.0).
  Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green; no "older than English" warning.
- `git diff --stat HEAD -- site.config.mjs` is empty before you commit (the 1.18.0 test build was undone).
- The final check above, with numbers.

## Commit & push

- One commit: `docs(help): 1.18 lists, meals, notes, budget, documents; open TikTok; help sync final check (#284 #335)`,
  body: help sync 1.18.0 part 5 of 5, `Prompt: claude-prompts/2026-11-29/008-help-1-18-lists-meals-notes-final.md`.
- **Push now.** Do NOT run `./deploy.sh`.

## Report

`claude-reports/2026-11-29/008-help-1-18-lists-meals-notes-final.md`: per article what changed (English, short), the
sentences you cut, counts per language, the build proof, **the final check with numbers**, "Left open by earlier
prompts", "Pictures owed" for the WHOLE sync (collect them from reports 004–007 too — one list for the help-shots run),
facts you could not confirm, the sha. `## Help impact`: the ids you changed. Never put the word "status" and the word
"blocked" on one line unless you really are stuck.
