# Help sync 1.19.0 — rules for every part (004 … 009)

Read this with your own prompt. Written by Planning Claude (chat 79.3), 2026-12-10.

## Read first
- `claude-prompts/2026-12-10/help-impact-1-19-0.md`: the top part (rules, ON / NOT on, hidden articles that open)
  and YOUR Part.
- `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md` (the 24 translations).
- The rules and the key table at the top of `tools/help-lib.mjs`.

## The truth
- The app at the tag `v1.19.0+27` in `../familyplanner-app` (read with `git -C ../familyplanner-app show
  v1.19.0+27:<path>`; HEAD is the same for `lib/` unless a later commit says otherwise). Button names and words:
  `lib/l10n/app_<arb>.arb` (zh-Hans → `app_zh.arb`, zh-Hant → `app_zh_Hant.arb`).
- The web app: `../daili-web` main.
- A report line is a hint. A fact you cannot confirm in the code → leave it out and list it in the report.

## Writing
- The help's own style: short sentences, easy words, "you". The brand alone is lowercase "daili".
- A NEW article: `since: 1.19.0`, `mediaPending: <reason>` (pictures come later), the right `routes:` and `tryIt:`,
  at most two `related:` links FROM older articles to it.
- A CHANGED article: `updated: 2026-12-10`, and every translation updated in the same commit with
  `translatedFrom: 2026-12-10` (else it shows as "older than English").
- A hidden article that opens: `since: 1.19.0` (was `99.0.0`) in all 25 locales, and remove its routes from
  "pending" in `help/routes-allowlist.json` in the SAME commit.
- All 24 translations per `HELP-TRANSLATION-RULES.md`, same blocks in the same order. Sub-agents may translate; every
  sub-agent you start MUST use model claude-opus-5-5.
- **Never in help texts:** free forever, Minzi, Siri on the watch, Tips as live, Nutrition as live, iPhone widgets
  updating in the background, prices.
- Do NOT bump `LIVE_APP_VERSION`. Do NOT run `./deploy.sh` (Ammar deploys on store day).
- Pictures: prompts 004–008 never take, add or change a picture file. A wrong or missing picture → your report's
  **"Pictures owed"** list: `article id · picture id (or "new") · what it must show · the screen's route`.

## Tick your Part
Every `#### [ ]` heading of your Part in `help-impact-1-19-0.md` → `[x] done`, `[=] already true (<commit or
article>)`, `[-] skipped: <why>`, `[P] picture only`, or `[>] moved to Part NNN` (rules at the top of that file).

## Checks (foreground, self-correct up to 2 tries)
- `npm run check:help` and `npm run build` green.
- Spot-check 5 languages against their ARB (button names).

## Commit & push
- One commit of your files + the ticked `help-impact-1-19-0.md`; never other files in the tree. Body ends with
  `Prompt: claude-prompts/2026-12-10/<your prompt>.md`.
- **Push now.** (A website push does not deploy.) Do NOT run `./deploy.sh`.

## Report
`claude-reports/2026-12-10/<your prompt>.md` (the repo's usual shape, file-write tool, `wc -c` > 0): the English text
of every NEW article word for word, a list of changed articles (one line each: what changed), hidden articles
opened, routes removed from "pending", `related:` links, counts per language, the build proof, the tick counts of
your Part (`[x]` / `[=]` / `[-]` / `[P]` / `[>]`), **"Pictures owed"**, facts you could not confirm, the sha.
`## Help impact`: the article ids you added or changed. In the report, never put the word "status" and the word
"blocked" on one line unless you really are stuck.
