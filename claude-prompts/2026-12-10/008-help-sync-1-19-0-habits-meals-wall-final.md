# Help sync 1.19.0 (5 of 5): Habits, chores, rewards, Exercise, Focus, Meals & recipes, Notes, the wall — and the final check

Standard lane, website only. Last part of the 1.19.0 help sync (release 1.19.0, chat 79.3; list #514 #646 #718).
Prompts 004–007 ran before you. **Read first:** `claude-prompts/2026-12-10/HELP-SYNC-1-19-0-COMMON.md`,
**Part 008** of `claude-prompts/2026-12-10/help-impact-1-19-0.md`, and the reports
`claude-reports/2026-12-10/004-…` to `007-…` of this sync.

## Scope
- In: `help/<loc>/habits/*`, the Exercise and Focus articles, `help/<loc>/meals/*`, `help/<loc>/notes/*`,
  `help/<loc>/anywhere/wall*.md`, a NEW side recipes article (25 locales), `help-impact-1-19-0.md` (tick Part 008 +
  the final check), a NEW `claude-prompts/2026-12-10/help-pictures-owed-1-19-0.md`.
- Out: everything another Part owns, legal pages, marketing pages, pictures, `LIVE_APP_VERSION`.

## Requirements
1. **#718** Habits screen + Home: the "N later today – Show" fold, "All done for now!" once per part of the day
   (habits-tick, habits-chores, Home Today). Time of day itself is already in help (`efcc1c2c`) — do not redo.
2. **#646 NEW article "Side recipes"** (topic `meals`): what it is; how to add (edit, Side recipes, Add a side
   recipe, pick, Save); one servings number scales all parts; the "Not scaled" line; the "Used in" row; Add to list =
   one group per part; up to 6, one level. Plus: the recipe screen / Cook mode article (sides with their own title
   row, steps from 1 per part; a phone turned sideways shows ingredients left, steps right — recipe sideways) and the
   shopping article (typed headings like "For the sauce:" are no longer added as items).
3. **#514 the wall:** `anywhere-wall` (Settings button at the bottom left → "Leave the family board" → hold) and
   `anywhere-wall-tick` (the Sound switch inside Settings), the "+" in the Habits head, the tick card; the wall
   speaks the language of the parent who paired it. Full note in Part 008.
4. All other Part 008 lines (rewards limits, buddy, Focus, Exercise, notes one list …). Tick Part 008.
5. **Final check of the whole sync** (write the result at the END of `help-impact-1-19-0.md` under
   `## Final check`):
   - Count `#### [ ]` per Part. Any left in Parts 004–007? Do NOT do that work here — list each one in the report
     under "Left open by earlier prompts" (Planning Claude decides). `[>] moved` lines: each must be ticked in the
     Part it moved to.
   - Every English article with `since: 1.19.0` is in all 25 `dist/help/<loc>.json`, and none of them has a page
     with `LIVE_APP_VERSION` 1.18.0. List them.
   - The 5 Nutrition articles still have `since: 99.0.0`.
   - Grep all `help/**` for the "Never in help texts" words of the common rules; 0 hits as live features.
   - `help/routes-allowlist.json` "pending": list what is left and why.
6. **Pictures owed** — write `claude-prompts/2026-12-10/help-pictures-owed-1-19-0.md`: ONE table of every picture
   from the "Pictures owed" lists of reports 004–007 and your own, plus the list items' pictures (#844 voice
   commands, #792 three calendar shots, #701 Home invite card, #533 `vault-photos` + `vault-documents`, #538 Today,
   #682 watch, #709 widgets = manual). Columns: article id · picture id (existing or "new: <id>") · what it must
   show (screen, state, the ringed button) · route · demo data it needs. One row per picture, no duplicates. This file
   is the input of the app's help pictures prompt.

## Commit
`docs(help): 1.19 habits, side recipes, wall; help sync final check + pictures owed (#514 #646 #718)`, body: help
sync 1.19.0 part 5 of 5, `Prompt: claude-prompts/2026-12-10/008-help-sync-1-19-0-habits-meals-wall-final.md`. Push.
