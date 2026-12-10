# Help sync 1.19.0 (pictures): add the new help pictures to the articles, all 25 languages

Standard lane, website only. The last step of the 1.19.0 help sync (release 1.19.0, chat 79.3). Before you: website
prompts 004–008 (texts), the app prompt `../familyplanner-app/claude-prompts/2026-12-10/011-help-pictures-1-19-0.md`
(English pictures + harness) and Ammar's all-locales run (`tool/help-shots.sh --all-locales --only <ids>`).
**Read first:** `claude-prompts/2026-12-10/HELP-SYNC-1-19-0-COMMON.md`, `claude-prompts/2026-12-10/help-pictures-owed-1-19-0.md`,
the app report `../familyplanner-app/claude-reports/2026-12-10/011-help-pictures-1-19-0.md` (ids, alt texts, skipped
shots) and the website report `claude-reports/2026-12-10/008-…` (final check).

## Scope
- In: the new and changed picture files in the help media folders (already on disk, not committed), the
  `help/media*.json` (or wherever the repo lists help pictures — read `tools/help-lib.mjs`), the `media:` /
  `mediaPending:` lines and alt texts of the articles that get pictures (25 locales).
- Out: article texts (only alt texts), legal, marketing, `LIVE_APP_VERSION`.

## Requirements
1. `git status` in this repo: every new / changed picture must belong to an id in the app report's `IDS:` line (or
   the `WATCH:` line). Anything else → do not commit it; list it in the report.
2. For each id: put the picture into its article (the row in `help-pictures-owed-1-19-0.md` says which), drop that
   article's `mediaPending` when all its pictures exist, write the alt text in all 25 locales (from the app report's
   English alt text; translations per `HELP-TRANSLATION-RULES.md`).
3. A locale picture that is missing (the all-locales run skipped it) → the article falls back the way
   `tools/help-lib.mjs` allows; list each missing one in the report. Never invent a picture.
4. Shots the app report skipped (and widget "manual" rows): the article keeps `mediaPending` with a clear reason.
5. #533: the glass folder pictures replace the old white-card pictures (`vault-photos`, `vault-documents`).

## Verify
- `npm run check:help` + `npm run build` green (foreground, 2 tries).
- Open 3 built English pages and 2 German ones with new pictures (from `dist/`): the picture shows, alt text in the
  right language.
- Count per locale: pictures present / missing.

## Commit
`docs(help): 1.19.0 help pictures (all locales)`, body: `Prompt: claude-prompts/2026-12-10/009-help-pictures-1-19-0-commit.md`.
Your files + the pictures from step 1 only. **Push now.** Do NOT run `./deploy.sh`.

## Report
`claude-reports/2026-12-10/009-help-pictures-1-19-0-commit.md`: pictures added per article, `mediaPending` dropped /
kept (why), missing locale pictures, files left uncommitted (why), the build proof, the sha. `## Help impact`: none.
In the report, never put the word "status" and the word "blocked" on one line unless you really are stuck.
