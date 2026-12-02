# Help: chores on the wall screen (#545)

> Part 4 of 4 of run `Family Planner/runs/2026-12-02-wall-chores.run` (sub chat 26.3 of main chat 26).
> Plan: `../daili-web/claude-prompts/WALL-CHORES-PLAN.md`. The web parts: daili-web `2026-12-02/001` + `002` — read
> their reports first (`../daili-web/claude-reports/2026-12-02/001-board-chores-rows.md`,
> `…/002-board-chores-fold-refused.md`, section `Help impact`).

## Goal

The help center must say that chores now work on the family wall screen: children tap their chores in their own
column there and get the stars. Two articles change, in every language: `anywhere-wall-tick` and `habits-chores`.

## Before you start — stop conditions

- Step 0 as always (only planning docs uncommitted → commit `docs(plan): sync planning docs`; anything else → stop
  and report it).
- Both web reports must exist and must not say they stopped. Not so → stop and report it.

## Scope

- In: `help/<every language>/anywhere/wall-tick.md`, `help/<every language>/habits/chores.md` (the 25 language
  folders that have them — `ls help/*/anywhere/wall-tick.md`).
- Out: every other article (the wall's Focus / Exercise lines are help item #514, not here); `legal/` (no new data:
  chores are habits data the wall already reads — nothing to add to the privacy page); `./deploy.sh`.

## Requirements

1. `help/en/anywhere/wall-tick.md`:
   - `summary`: add chores — e.g. "Tap a to-do, a shopping item, a habit or a chore on the family screen, and it
     counts for the right person. Add things and enjoy rewards there too." Keep it one sentence.
   - First paragraph: "habit" → "habit or chore", and the last sentence → "Children without a login get credit for
     habits and chores."
   - One NEW short paragraph after it, from the web reports' `Help impact` (check each fact in the web code at
     HEAD): chores show in each person's column under **Chores**; **take turns** shows only for the person whose
     turn it is today; **first one gets it** shows for everyone until someone ticks it — if someone was faster, the
     row shows who got it. Three short sentences at most.
   - `updated:` today's date. `keywords` already has "chores" — keep it.
2. `help/en/habits/chores.md`: one sentence in the body where it fits best (near the end of the how-to or in the
   tips): "On a family wall screen, children tick their chores in their own column and get the stars." Add the
   related id `anywhere-wall-tick` to `related` and "wall screen" to `keywords`. `updated:` today's date.
3. Every other language: the same changes, translated from the English you wrote (short, natural, the informal
   "you"). Use the words each language's article already uses for "chores", "take turns", "first one gets it" and the
   wall screen — read the article before you change it. German: chores stay **Aufgaben** (Ammar 2026-12-02).
4. Nothing else in the articles changes (the outdated "**Reward** under a column" line is #514's job, leave it).

## Constraints

- Short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch, Outlook two-way, Vault sharing, iCloud.
- Every fact from the web code at HEAD; a fact you cannot confirm → leave it out, list it.
- `npm run check:help` and `npm run build` green, in the FOREGROUND. Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green; no "older than English" warning.
- `grep -l "updated: <today>" help/*/anywhere/wall-tick.md | wc -l` and the same for `habits/chores.md` = the number
  of language folders (25).

## Commit & push

- One commit `docs(help): chores on the wall screen (#545)`, body `Prompt: claude-prompts/2026-12-02/001-help-wall-chores.md`.
- **Push now.** Do NOT run `./deploy.sh` (Ammar deploys after the Verify chat, together with the web).

## Report

`claude-reports/2026-12-02/001-help-wall-chores.md` (mkdir -p; same shape as the last help report), written with the file-write
tool, `wc -c` > 0, short: the new English lines, the count of languages changed, any fact left out, the checks, the
SHA, the push result. Never write the words "status" and "blocked" on one line unless you really stopped (the runner
reads it). `## Help impact`: this IS the help change.
