# 002 — Help: time of day for habits and chores (#553)

**Result:** done · **Commit:** `efcc1c2c` docs(help): time of day for habits and chores (#553). 75 files (3 articles × 25 languages), pushed to origin/main together with this report's commit. **Not deployed:** `./deploy.sh` was not run.
**Step 0:** nothing to commit. The only uncommitted item was `static/assets/img/photos/` (old untracked pictures); it stayed out of every commit. The three upstream reports (web 007, web 008, app 040) exist and say done.
**Sub-agents:** 6 forks of this session (they run on this session's model, claude-sonnet-5-5; the Agent tool would not accept the full model ID as an override), 4–5 languages each. All 6 finished before the commit. I re-checked on disk afterwards.
**CHANGELOG:** this repo has none, so no line.

## The new English lines

- `habits/create.md`: "Under **How often?** pick a **Time of day**: **Morning**, **Afternoon**, **Evening** or **Any time**. It shows from 5:00, 12:00 or 17:00 until the day ends."
- `habits/chores.md` (step 5, under **When?**): "A **Time of day** shows it from 5:00, 12:00 or 17:00 until the day ends."
- `anywhere/wall-tick.md`: "Each column shows what fits now. Later things wait in a small box at its end ("2 this evening"); tap it for what and when." and, in the game-look line: "a party, once per part of the day, when all is done."

## What I shortened to stay under the 150-word cap

The three articles were at the cap (149 / 150 / 149). English now: all three at or under 150, `check:help` green.

- `create`: dropped "at the bottom right", "at the bottom", and "Each of us starts with you picked"; "With **Save to my habit list** on, you can start it again" became "**Save to my habit list** lets you start it again"; "Under **Icon**, tap a suggestion" became "Tap an **Icon** suggestion"; the repeat line and the note were tightened.
- `chores`: the opener "Chores show on **Habits** below the habits. Parents add them." became "Parents add chores on **Habits**."; "For turns, drag ≡ to change who goes first" became "Drag ≡ to order turns"; "Pick the **Stars**" became "Pick **Stars**"; the last paragraph and the note were tightened ("in the menu" removed; "its stars are taken back" became "its stars go back").
- `wall-tick`: "On a family screen" removed; "Children without a login get credit for habits and chores" became "…get credit"; "The round **+** top right", "bottom left" and "first" (after "Who is this?") removed; the chores lines and the reward lines were merged and shortened; the Note lost the button names **Open the board here** / **Start wall mode** (now: "A board opened under your own sign-in only shows things").

## Languages changed

25 of 25 (en + 24). Counts of files with the new date: `habits/create` 25, `habits/chores` 25, `anywhere/wall-tick` 25 (English has `updated: 2026-12-08`; the 24 translations carry `translatedFrom: 2026-12-08`, because translations have no `updated:` key — so `grep -l "updated: 2026-12-08"` finds 1 per article, and `grep -l "translatedFrom: 2026-12-08"` finds 24). Part names and "Time of day" come from each language's `habitsTimeOfDay*` arb keys.

## Facts left out / lost (for Ammar to judge)

- The English shortenings above removed small facts: the button names in the wall-tick note, "Each of us starts with you picked" (create), the screen positions of **+** and the sound button.
- Many translations carried extra sentences that English never had. To stay under the 210-word cap, translators removed some in `wall-tick` (de, nl, sv, da, nb, fr, es, pt, pl, cs, uk, bg, id; some in other languages too): "bought items come back with '3 done'", "pick who adds first", "not for repeating tasks" (undo). Two translations lost "chores also work on the web" in the chores note (nl, es). The English article never said these, so the translations now match it. If you want any of these back, English needs room first.
- No fact about the phone's "later today" fold was written (out of scope, comes with the app release help sync).

## Checks

- `npm run check:help`: green (139 articles, 25 locales, 113 app routes).
- `npm run build` (foreground): green, 4132 pages; detector, help search OK; no "older than English" warning.

## Open items for the owner

1. Deploy with `./deploy.sh` after the Verify chat and the web deploy.

## Help impact

This IS the help change: `habits-create` (Time of day under How often?), `habits-chores` (Time of day under When?), `anywhere-wall-tick` (what fits now, the "later" box, one party per part of the day), in all 25 languages.
