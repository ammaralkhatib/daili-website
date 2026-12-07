# Help: time of day for habits and chores (#553)

> Last prompt of run `Family Planner/runs/2026-12-07-time-of-day.run` (sub chat 26.7 of main chat 26). Plan:
> `../familyplanner-app/claude-prompts/TIME-OF-DAY-PLAN.md`. Read the `Help impact` of these reports first:
> `../daili-web/claude-reports/2026-12-07/007-time-of-day-forms-and-habits-page.md`,
> `../daili-web/claude-reports/2026-12-07/008-time-of-day-wall.md`,
> `../familyplanner-app/claude-reports/2026-12-07/040-time-of-day-model-rule-form.md`.

## Goal

The help center must say that a habit or a chore can now have a time of day, and what the wall screen does with it.
Three articles change, in every language: `habits-create`, `habits-chores` and `anywhere-wall-tick`. One or two short
sentences each — no new article.

## Before you start — stop conditions

- Step 0 as always (only planning docs uncommitted → commit `docs(plan): sync planning docs`; anything else → stop
  and report it).
- The three reports above must exist and must not say they stopped. Not so → stop and report it.

## Scope

- In: `help/<every language>/habits/create.md`, `help/<every language>/habits/chores.md`,
  `help/<every language>/anywhere/wall-tick.md` (the 25 language folders — `ls help/*/habits/create.md`).
- Out: every other article (the phone's "later today" fold on the Habits screen comes with the app release help
  sync — not here); `legal/` (no new personal data: one more setting on a habit); `./deploy.sh`.

## Requirements

1. `help/en/habits/create.md`: one short part (one paragraph, one or two sentences, **bold** for the labels): under
   **How often?** you can pick a **Time of day** — **Morning**, **Afternoon**, **Evening** or **Any time**. The habit
   then shows from that part of the day (morning from 5:00, afternoon from 12:00, evening from 17:00) and stays until
   the day ends. Write it the way the reports say it really works; `updated:` today.
2. `help/en/habits/chores.md`: the same in one sentence, under **When?** (the chore form's card). `updated:` today.
3. `help/en/anywhere/wall-tick.md`: one short paragraph: on the wall, each column shows what fits now; things for later
   wait in a small box at the end of the column (e.g. "2 this evening") — tap it to see what comes and when; the "All
   done" party comes once for each part of the day. `updated:` today.
4. 🔴 **Word caps:** the English body cap is 150 words and these articles are already at it (`create` 149, `chores`
   150, `wall-tick` 149). Make room by shortening other sentences of the SAME article (never drop a fact a user needs —
   merge, shorten, cut filler). `npm run check:help` must stay green. Translations: body cap 210 words (or the
   character cap for ja, ko, zh-Hans, zh-Hant, th).
5. Every other language: the same changes, translated from the English you wrote (short, natural, the informal "you"),
   with the words the app uses — the part names are the app's own: German **Morgens / Nachmittags / Abends / Jederzeit**,
   **Tageszeit**; other languages: take them from the app's arb files (`../familyplanner-app/lib/l10n/app_<lang>.arb`,
   keys `habitsTimeOfDay*`) so help and app match. German chores stay **Aufgaben**. Same blocks, same order as English;
   `translatedFrom:` = the new English `updated` date.
6. Nothing else in the articles changes.

## Constraints

- Short sentences, easy words, "you". The brand alone is lowercase "daili".
- Never in help texts: free forever, Minzi, Siri on the watch, Outlook two-way, Vault sharing, iCloud.
- Every fact from the web code and the app code at HEAD (and the reports); a fact you cannot confirm → leave it out,
  list it in the report.
- `npm run check:help` and `npm run build` green, in the FOREGROUND. Self-correct up to 2 tries.

## Verify

- `npm run check:help` + `npm run build` green; no "older than English" warning.
- `grep -l "updated: <today>" help/*/habits/create.md | wc -l`, the same for `habits/chores.md` and
  `anywhere/wall-tick.md` = 25 each.

## Commit & push

- One commit `docs(help): time of day for habits and chores (#553)`, body
  `Prompt: claude-prompts/2026-12-07/002-help-time-of-day.md`.
- **Push now.** Do NOT run `./deploy.sh` (Ammar deploys after the Verify chat, after the web deploy).

## Report

`claude-reports/2026-12-07/002-help-time-of-day.md` (mkdir -p; same shape as the last help report), written with the
file-write tool, `wc -c` > 0, short: the new English lines, what you shortened to stay under the cap, the count of
languages changed, any fact left out, the checks, the SHA, the push result. Never write the words "status" and
"blocked" on one line unless you really stopped (the runner reads it). `## Help impact`: this IS the help change.
