# Help sync 1.18.0 (2 of 5): Habits, chores, rewards, buddy and its moving clips, family roles, wall — and a NEW article "Archived habits and chores"

Standard lane, website only. Part 2 of the big 1.18.0 help sync (release pre-check § 4, list #139 #490, the
habits parts of #47 #446 #438). Every sub-agent you start MUST use model claude-opus-5-5. Write the report and every
file with the file-write tool.

**Read first:** `claude-prompts/2026-11-29/help-impact-1-18-0.md` (this folder) — "Rules for the executor" and
**Part 005** (every help line from the app, api and web reports for this area). `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`.
The rules at the top of `tools/help-lib.mjs`. `../familyplanner-app/decisions/habits.md`.

**Nothing here goes live before the 1.18 store day:** a changed live article goes live with the next `./deploy.sh`,
which Ammar runs only after the app is in the stores (#496). The NEW article gets `since: 1.18.0`. Do NOT bump
`LIVE_APP_VERSION`. Do NOT run `./deploy.sh`. Help PICTURES are not in this run: never take, add or change a picture
file; a picture that is now wrong goes into the report under "Pictures owed" (its alt text you may fix).

## Scope

- In: `help/*/habits/*.md`, `help/*/family/roles.md`, `help/*/anywhere/wall*.md`, `help/*/account/*` only for a
  Game sounds row, the NEW article in `help/<every locale>/habits/`, `help/routes-allowlist.json` (remove
  `/habits/archived` from "pending"), `claude-prompts/2026-11-29/help-impact-1-18-0.md` (tick Part 005).
- Out: `LIVE_APP_VERSION`, legal pages, marketing pages, pictures, articles of the other parts (004, 006–008),
  `wall/en.json` (the wall-display GUIDE page) unless a line in Part 005 names it.

## Requirements

1. **Go through Part 005 line by line.** For each `#### [ ]`: check the fact in the app at HEAD
   (`../familyplanner-app`, words from `lib/l10n/app_en.arb`) — and in `../daili-web/src` for web lines — then
   change the right article, or mark it already true / skipped. Many habit lines may already be in the 1.17.0 help
   commit `40afc548` — read it before you write.
2. **Buddy moving clips (#490, ON in 1.18.0 — 84 clips are live).** One short line in the buddy article: with the
   game look on, the buddy picker shows **Load moving clips** (with the size); after the download your buddy plays a
   short clip when you tap it, when you tick and at the day's party; the clips need internet once and then stay on
   the phone. Check every word against `habitsBuddyClips…` in `app_en.arb` and the code
   (`lib/features/habits/…clips…`). Mobile data: write only what the code does.
3. **NEW article "Archived habits and chores"** (route `/habits/archived`, `since: 1.18.0`): where the list is (at
   the end of the Habits screen), how to bring one back, who can. `mediaPending`. Remove `/habits/archived` from
   "pending" in `help/routes-allowlist.json` in the SAME commit. One `related:` link from the habits article that
   explains archiving, if there is one.
4. **Word cap:** many habit articles are near 150 words. When a line must go in, cut an older, less useful sentence
   and say which in the report.
5. **All 25 languages:** every change in English goes into the 24 translations (same blocks, same order, each
   language's real app words from its ARB; zh-Hans → `app_zh.arb`, zh-Hant → `app_zh_Hant.arb`). Bump `updated:`
   in English and `translatedFrom:` in each translation you change.
6. **Tick Part 005** in `help-impact-1-18-0.md` (rules at the top of that file).

## Constraints

- Short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch, Outlook two-way, Vault sharing, iCloud. The feature
  name is **Exercise** (not Move) if it comes up.
- Every fact from the code at HEAD, not from a report alone; a fact you cannot confirm → leave it out, list it.
- `npm run check:help` and `npm run build` green, in the FOREGROUND. Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green; no "older than English" warning.
- Prove in `dist/` that the new article has no page with `LIVE_APP_VERSION` 1.17.0 and is in all 25
  `dist/help/<loc>.json` with `since: 1.18.0`.
- Spot-check 5 languages against their ARB.

## Commit & push

- One commit: `docs(help): 1.18 habits, chores, rewards, buddy clips; new article archived habits (#139 #490 #446)`,
  body: help sync 1.18.0 part 2 of 5, `Prompt: claude-prompts/2026-11-29/005-help-1-18-habits-buddy-archived.md`.
- **Push now.** Do NOT run `./deploy.sh`.

## Report

`claude-reports/2026-11-29/005-help-1-18-habits-buddy-archived.md`: per article what changed (English, short), the
new article word for word, the sentences you cut for the word cap, counts per language, the build proof, "Pictures
owed", facts you could not confirm, the sha. `## Help impact`: the article ids you changed + the new one. Never put
the word "status" and the word "blocked" on one line unless you really are stuck.
