# 001 — Help: chores on the wall screen (#545)

Run result: done. Prompt `claude-prompts/2026-12-02/001-help-wall-chores.md`.
Step 0: planning docs committed as `65175391` and pushed (no commit was held). The untracked
`static/assets/img/photos/` (old, since September, not a planning doc) was left alone.
Both web reports (`001`, `002`) exist and say done.

## New English lines

- `anywhere-wall-tick` summary: "Tap a to-do, shopping item, habit or chore on the family screen, and it counts for the right person. Add things and get rewards too."
- First paragraph: "…habit or chore to tick it. … Children without a login get credit for habits and chores."
- New paragraph: "Chores sit in each person's column. **Take turns** shows on today's turn. **First one gets it** shows for all until ticked, then who got it."
- `habits-chores` note: "On a wall screen, kids tick chores for stars." Plus `anywhere-wall-tick` in `related`, "wall screen" in `keywords`.

Facts checked against the web reports (column, take turns only for today's person, first one for everyone, row shows who got it).

## Languages changed

25 of 25 (en + 24). `updated:` / `translatedFrom:` = 2026-12-02 in all 50 files.

## Things Ammar should know

- The help word cap (150 EN / 210 others) forced cuts in the English articles. Removed to make room:
  - wall-tick: "(not for repeating to-dos)", "Put bought items back with "3 done" on the shopping card", "Pick who's adding first", "for its person", and the game/sound lines were shortened.
  - chores: "Chores work on the web too" and "and change" (now "Parents add them.").
  Planning may want to put these back in a shorter form (or raise the cap). Most translations still carry the "3 done" and "repeating" sentences.
- The "under **Chores**" heading and "if someone was faster" detail were shortened to "then who got it".
- German: summary/first paragraph say "Haushaltsaufgaben" for chores, because "Aufgaben" already means to-dos in that article; the bold label is **Aufgaben**. Change back if wanted.
- The prompt's "children get the stars in their own column" is shortened to "kids tick chores for stars" in chores.md.
- The other languages have no `related:`/`updated:` lines, so `anywhere-wall-tick` was added to `related` only in English.
- Sub-agents: 5 runs, all claude-sonnet-5-5, all finished before the commit.

## Checks

`npm run check:help` OK (no "older than English" warning), `npm run build` OK. No test script is defined for this repo beyond these.

## Help impact

anywhere-wall-tick and habits-chores: chores now work on the wall screen (own column, take turns, first one gets it).

## Commit

See git log: `docs(help): chores on the wall screen (#545)`. Push result below the commit step. Not deployed.

DONE
