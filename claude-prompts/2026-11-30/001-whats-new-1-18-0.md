# Release 1.18.0 (26) — part 3 (website): the What's-new block, en + de

> Part 3 of the 1.18.0 cut (run `Family Planner/runs/2026-11-30-1.18.0-cut-2.run`). Parts 1 (api) and 2 (app
> `2026-11-30/006-release-1.18.0`, the second try of `004`) ran before you. This website has NO `CLAUDE.md`; its rules are in `README.md`.

## Goal
Add the 1.18.0 block to the website's What's-new pages, English and German. Commit and push. **Do NOT build for a
deploy and do NOT deploy** — Ammar deploys the website himself before he submits the app.

## Before you start — stop conditions (any one fails → stop, report `blocked`, change nothing)
- `/Users/ammarkhatib/development/flutter_projects/familyplanner/store-listings/appstore-whats-new-1.18.0.md` exists
  (written by part 2).
- `changelog/whats-new.en.html` and `changelog/whats-new.de.html` have no `id="v1-18-0"` yet.
- The working tree is clean except planning docs (`claude-prompts/**`, `claude-reports/**` — this prompt file is
  one of them: commit them first as `docs(plan): sync planning docs` and push) and the untracked folder
  `static/assets/img/photos/` (leave it alone — never stage, move or delete it).

## Requirements
1. **English** — in `changelog/whats-new.en.html` add a new `<section class="release" id="v1-18-0">` directly
   below the comment `<!-- releases: newest first; prepend … -->`, above the 1.17.0 block. Markup exactly like the
   1.17.0 block. Heading: `<h2>Daili 1.18.0 <small>· 30 November 2026</small></h2>`. One `<ul>` with 6 `<li>`:
   - 5 items = the 5 highlights, each as one or two fuller sentences, in the style of the 1.17.0 block. Source: the
     `en-US` section of `appstore-whats-new-1.18.0.md` and the `## [1.18.0 (26)]` section of
     `/Users/ammarkhatib/development/flutter_projects/familyplanner/familyplanner-app/CHANGELOG.md`. Facts to use:
     1. Exercise: short home workouts and yoga without any equipment — a little sloth shows each exercise, a demo
        video for each one, a timer with a voice, and quiet music (Happy, Calm or Drive).
     2. Habits: your buddy comes alive in short moving clips when you tap it or tick a habit (on Wi-Fi they load by
        themselves); a new full-screen Focus timer where your buddy keeps you company — on iPhone also on the
        Dynamic Island and the lock screen.
     3. Recipes: Cook with what we have — say or photograph what food you have and see which recipes fit, plus new
        ideas; share a TikTok link and Daili makes the recipe from the text under the video; import all your
        recipes from Paprika.
     4. Calendar: Google events keep their Google colour; meals get a usual time and show in the calendar; the shift
        plan; on iPhone your next event counts down on the Dynamic Island.
     5. Home: Large, Medium or Small tiles; Today opens as a sheet; Read aloud reads your day in more natural
        sentences.
   - 1 last item `Also new: …` — a short list of smaller news from the changelog (steps in to-dos, "Make a copy" for
     lists, choose the four Quick add widget buttons, a time wheel or a round clock, save a bill before you know the
     amount, chore turn order and a month view, reminders on Android phones without Google services) and end with
     `Plus smaller fixes and polish.`
2. **German** — the same block in `changelog/whats-new.de.html`, heading `<small>· 30. November 2026</small>` (the
   date style of the German 1.17.0 block). Use the German app words — read
   `/Users/ammarkhatib/development/flutter_projects/familyplanner/familyplanner-app/lib/l10n/app_de.arb` and the
   `de-DE` section of `appstore-whats-new-1.18.0.md`. Informal "du".
3. **Forbidden words in both blocks** (case-insensitive grep, report the result): `Outlook`, `two-way`,
   `Zwei-Wege`, `Vault`, `iCloud`, `Siri`, `Minzi`, `forever`, `für immer`, `free`, `kostenlos`, `tips`, `Tipps`,
   any price or `€`. These features are off or in-app only.

## Constraints
- Only the two HTML files change. Typographic quotes and dashes like the 1.17.0 block (`–`, `“ ”`, `’`).
- `npm run build` must stay green (run it to check — it only builds locally; do NOT run `./deploy.sh`).
- Self-correct up to 2 attempts.
- Every sub-agent you start MUST use model claude-opus-5-5.

## Commit & push
- `docs(changelog): 1.18.0 what's new` — stage ONLY the two HTML files (+ the report in a second commit, see below).
  Body `Prompt: claude-prompts/2026-11-30/001-whats-new-1-18-0.md`. **Push now.** NOT deployed.
- Report commit: `docs(report): 001-whats-new-1-18-0`, pushed.

## Report
`claude-reports/2026-11-30/001-whats-new-1-18-0.md`, file-write tool, `wc -c` > 0, short: the English block as
text, the grep result, `npm run build` result, both SHAs, push result, "not deployed".
Never write the words "status" and "blocked" on one line unless you really stopped (the runner reads it).
`## Help impact`: none.
