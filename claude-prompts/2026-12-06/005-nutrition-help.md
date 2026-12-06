# Help center: articles for the new Nutrition screens (list #63)

## Why
The app gets a new feature, **Nutrition**: a private, adults-only food diary. You take a photo of
a meal, Daili estimates the calories, and the diary stays on the phone. It is built now but
**hidden behind a switch** in the app — no store build shows it yet (it is released only when its
privacy papers are written, list #400).

The app run `2026-12-06/031-nutrition-setup-entry-points` registered four new screens in the app's
route list: `/nutrition`, `/nutrition/scan`, `/nutrition/entry/:id`, `/nutrition/settings`.
`tools/check-help.mjs` reads the app's routes from the sibling repo and **stops this site's build
when a screen has no help article**. So this run adds the articles. The app also opens two of
them directly: "How the estimates work" and "Need support with food or eating?".

## Facts you may use (nothing else — do not invent a feature or a number)
- Adults only (18+). Each adult turns it on for themself; it is off by default. Not for teens or
  children.
- The food diary, the goal, body details and meal photos stay **on the phone** and in the phone's
  own backup. Daili's server never stores them. Nobody in the family sees them.
- Ways to add food: a photo of a meal (AI estimate) · a barcode (exact numbers from Open Food
  Facts, no AI) · one tap from the family meal plan or a recipe · by hand ("Quick add").
- A photo may come with a few words ("big plate, with olive oil"). The tips: from above with the
  whole plate; show the size (a fork, your fist or a kitchen scale in the picture); say what the
  photo cannot show; packaged food → barcode; only the food, no people.
- An AI result shows "≈", a likely range and how sure the AI is. It can be wrong. The person can
  change the portion, answer a quick question, swap a food the AI was not sure about, add things
  that are often forgotten (oil, butter, sauce, dressing, sugar in a drink), edit any amount, and
  "Report this result".
- AI scanning needs an own "Allow AI scanning" tap and can be switched off in Nutrition settings;
  barcode, the meal plan and adding by hand work without it. Only the photo and the words the
  person chooses are sent for the estimate (and, when the meal is on the meal plan, that recipe's
  name and ingredients) — never weight, goals or the diary. Daili does not store the photo or the
  words. **Do not name the AI company, a country or a storage time** — those sentences belong to
  the privacy text, which is written later (#400).
- AI scans are counted per person per month: 30 free, 300 with Daili Plus. Everything without AI
  is free.
- The goal: lose, keep, gain or "just track"; a daily calorie number as a starting point; there
  are safety floors and Daili does not offer a weight-loss plan to someone who is underweight.
  "Estimates only — not medical advice." Not made for people with an eating disorder or on a diet
  set by a doctor; pregnant or breastfeeding → ask your doctor or midwife first; Daili cannot see
  allergens.
- Removing data: delete one entry (its photo goes too), or Nutrition settings → "Delete all
  nutrition data". "Nutrition on this phone" off hides the screen and tile; the data stays until
  deleted. **The diary is lost when the app is deleted and the phone has no backup.**
- Not in the app (do not mention as existing): weight tracking, progress charts, reminders,
  scanning a nutrition label, describing a meal by voice, saved foods, export.

## What to do
1. Read `tools/help-lib.mjs` and one existing topic of a private, device-only feature
   (`help/en/cycle/`) to learn the article format, the front matter, the route mapping, media and
   the translation flow. Follow that pattern exactly.
2. Add a topic `nutrition` (English first) with these articles; together they must cover all four
   routes so `check-help` passes:
   - `nutrition-start` — what it is, who it is for, turning it on, the setup, the Home tile
     (route `/nutrition`).
   - `nutrition-scan` — photo, the words line, the tips, barcode, what the result shows and how
     to fix it, the monthly scans (routes `/nutrition/scan`, `/nutrition/entry/:id`).
   - `nutrition-settings` — goal, units, AI scanning on / off, numbers on the Home tile, delete
     all, turn off, what stays on the phone (route `/nutrition/settings`).
   - `nutrition-estimates` — "How the estimates work": honest and short; why a photo estimate
     can be off; no accuracy number, no percentage.
   - `nutrition-support` — "Need support with food or eating?": kind, short, no advice of our
     own. Support lines by country, **each one re-checked today on the organisation's own
     website** (starting list from 2026-11-02: Austria Essstörungs-Hotline 0800 20 11 20 ·
     Germany BIÖG 0221 892031 · UK Beat 0808 801 0677 · US National Alliance for Eating Disorders
     +1 866 662 1235 · every other country: findahelpline.com, topic "eating & body image"). A
     number you cannot confirm today is left out and named in the report. The page takes
     `?country=<two letters>` and shows that country first.
3. The app reaches the articles by help keys `help.nutrition.*` — use the key pattern the other
   topics use; if the app report
   `/Users/ammarkhatib/development/flutter_projects/familyplanner/familyplanner-app/claude-reports/2026-12-06/031-nutrition-setup-entry-points.md`
   names the keys or slugs it opens, match them exactly.
4. **The feature is not released.** Look how the help system treats a feature whose screens exist
   in the app but are switched off (the `contacts` topic is such a case). If there is a clean way
   to keep the `nutrition` topic out of the public help index, the search and the sitemap while
   its routes still count as covered — use it and say how. If there is none, publish it like
   `contacts` and write that clearly as the first open item of the report. Do NOT weaken
   `check-help` and do not set `HELP_SKIP_ROUTE_CHECK`.
5. No Nutrition entry in any in-app tip or getting-started checklist (`tipTitle`, `checklist…`):
   teens see those.
6. Translations: the site's usual flow for help articles after the English text is final. German
   by hand quality ("du" form; "Ernährung", "Kalorien", "Eiweiß", "Kohlenhydrate", "Fett").
7. No screenshots yet (the screens are hidden): use the media-gap way the help system has for an
   article without pictures.
8. Do NOT touch the privacy policy or any legal page.

## Constraints
- Write nothing the facts above do not carry. No medical claim, no promise of weight loss, no
  accuracy number, no name of the AI company.
- Leave untracked files of other chats alone (for example under `static/assets/img/photos/`); do
  not commit them. They are not a reason to stop.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked"
  unless the run really is blocked.

## Build
`npm run build` passes, with the real route check (the app repo is the sibling folder).

## Commit & push
- Conventional Commit, e.g. `docs(help): Nutrition — start, scan, settings, estimates, support (#63)`;
  body includes `Prompt: claude-prompts/2026-12-06/005-nutrition-help.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report
- `claude-reports/2026-12-06/005-nutrition-help.md` (`mkdir -p`; file-write tool; `wc -c` not 0):
  the article list with slugs, routes and help keys; whether the topic is hidden or public and
  how; every support number with the page you checked it on and the date; numbers left out; the
  build result; the commit SHA; pushed; the deploy as an open item for the owner.
- `## Help impact`: new topic `nutrition` (5 articles).
