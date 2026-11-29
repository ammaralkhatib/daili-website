# 004 — Help sync 1.18.0 (1 of 5): new articles "Exercise" and "Focus timer"

**Result:** done · **Commit:** `812dd8e4` docs(help): new articles Exercise and Focus timer for 1.18 (#156 #143 #497). Pushed to origin/main (53 files). `./deploy.sh` was NOT run. `LIVE_APP_VERSION` stays `1.17.0`.
**Step 0:** `d273d09c` docs(plan): sync planning docs (prompts 004–008 + help-impact-1-18-0.md), pushed. No commits were held. `static/assets/img/photos/` stayed out of every commit, as in earlier runs.

## What I did
- Two new English articles, `help/en/habits/exercise.md` (`habits-exercise`) and `help/en/habits/focus.md` (`habits-focus`). Both have `since: 1.18.0` and `mediaPending`. Every fact was checked in `../familyplanner-app` at HEAD `932c9dbc`, which has `kFocusLiveActivityReady = true` since `f2bf8901`.
- Then one fresh fact-check sub-agent read both articles against the code. It found 5 wrong or misleading sentences, and I fixed all 5 (see Decisions).
- I translated both articles into all 24 other languages with 8 translator sub-agents (3 languages each), then 8 more applied the 5 fact-check fixes. Every sub-agent used Opus 5.5, and all had finished before I committed.
- A check script compared each language's **bold** button names with its own app ARB file (the app's word list per language). All 24 languages matched.

## Topic: `habits` ("Habits & rewards") for both — why
- No topic fits exactly, and adding a new one would need new words in 25 `_ui.json` files plus an icon the app can draw (the icon list is fixed).
- **Focus** uses your own Habits buddy (the "Pick a buddy" button opens the Habits buddy picker), so it belongs there.
- **Exercise** is a personal routine with a week goal and streak, the closest match to habits. The only other options were "Getting started" or "Cycle", and both fit worse.
- `order` is 9 (Exercise) and 10 (Focus), after `habits-reminders` (8). Prompt 005 can renumber if Archived habits should come first.

## English text, word for word

**habits-exercise** — "Exercise with short routines" (149 words)
> summary: Short routines without equipment, with the sloth, demo videos and music. Set a week goal and see your statistics.
> routes: /move, /move/routine/:key, /move/session, /move/statistics · tryIt: /move · related: habits-focus, start-edit-home

On Home, tap **Exercise**. Pick a routine, then **Easy**, **Medium** or **Hard**, and tap **Start**.

1. Tap **Pause**, **Back** or **Skip**. In a rest, **+10 s** adds time.
2. **Show me how** shows three steps and a demo video made with AI.
3. In **Get ready** and rests, **Next up** shows what comes. Slide it up for the steps.
4. **Sounds**: **Beeps**, **Voice** and **Music** (**Happy**, **Calm** or **Drive**).
5. To stop early, tap X, then **End**.

Sport routines cheer finished exercises with confetti. A routine counts for your week goal when at least half is done; less shows **Good start!** In **Statistics**, tap **Change** for the goal.

Videos and music load from the internet; on mobile data, daili asks first. Offline, you see the sloth pictures.

> Note: Only do what feels good. Stop if something hurts. If you are ill, pregnant or not sure, ask your doctor first. Children join in with a grown-up.

**habits-focus** — "Focus timer with your buddy" (149 words)
> summary: Work in rounds with breaks while your buddy keeps you company. On iPhone the timer also shows on the lock screen.
> routes: /focus · tryIt: /focus · related: habits-exercise, start-edit-home

On Home, tap **Focus**, then **Start**. No buddy yet? Tap **Pick a buddy**.

1. Tap **Pause** or **Resume**. **Stop**, then **End round**, ends it.
2. Time is up? Tap **Start break**, then **Next round**, or **Skip break**.
3. After the last round, tap **Start long break** or **Done**.

**Timer settings** (the cog) opens **Timer**: **Classic**, **Short**, **Long**, or your own minutes and **Rounds**. Also: **Sound when the time is up**, **Keep the screen on** and **Buddy**.

**Start breaks and rounds by itself** is off at first: the timer waits for you. On, they start alone; the long break always waits.

On iPhone (iOS 16.1 or newer), the lock screen and the Dynamic Island show your buddy, the time left and the round. From iOS 17 there is one button, like **Pause**. Turn this off with **Lock screen & Dynamic Island**.

Your buddy's video loads from the internet. Offline, the timer still works.

## Decisions
- **Fact-check fixes:**
  1. Confetti and the cheer come only in sport routines (not Calm yoga), and only when an exercise runs to its end (`move_session.dart:55-73`).
  2. The week goal is changed with **Change** on the Statistics screen.
  3. The demo video is labelled "made with AI" in the app, so the help says so too.
  4. **Stop** asks first: "End this round?" → **End round**.
  5. **Skip break** starts the next round at once, so **Next round** only comes after a break you took.
- **The safety note** is the app's `moveSafetyBody`, word for word, in English. Translators reused their own ARB wording where it fitted. No other medical words were added.
- **Routes:** I removed `/move`, `/move/routine/:key`, `/move/session`, `/move/statistics` and `/focus` from "pending" in `help/routes-allowlist.json`. `/habits/archived` stays for prompt 005.
- **Links:** I added one `related:` line, in `start-features` ("Choose what you see on Home", the article about the Home tiles and the feature picker): `habits-exercise, habits-focus` were added to it. Its `updated` date did not change, so its translations do not go stale. No other older article was touched. The site's pages leave out links to articles that are not live yet, so nothing shows before 1.18.
- **The "Move" grep:** no new article in any language uses "Move" as the feature name (0 hits for the whole word "Move").

## Counts per language (body; w = words, c = characters; limits 210 w / ja ko 600 c / zh 450 c / th 900 c)
| loc | exercise | focus | | loc | exercise | focus |
|---|---|---|---|---|---|---|
| en | 149w | 149w | | ro | 175w | 162w |
| de | 179w | 161w | | tr | 147w | 150w |
| nl | 171w | 160w | | el | 180w | 170w |
| sv | 162w | 158w | | uk | 148w | 139w |
| da | 174w | 165w | | bg | 153w | 141w |
| nb | 172w | 167w | | ja | 507c | 521c |
| fi | 131w | 143w | | ko | 401c | 419c |
| fr | 185w | 170w | | zh-Hans | 313c | 309c |
| it | 171w | 160w | | zh-Hant | 315c | 310c |
| es | 173w | 163w | | th | 561c | 576c |
| pt | 176w | 163w | | id | 151w | 139w |
| pl | 153w | 143w | | | | |
| cs | 160w | 149w | | | | |
| sk | 160w | 152w | | | | |

## Verification
- `npm run check:help`: `help OK · 128 article(s)` in all 25 languages, `100 app routes checked`.
- `npm run build`: exit 0. `build OK · 3759 pages`, `detector OK`, `help search OK`. Every `dist/help/<loc>.json` has 128 articles.
- **Build proof** (with `LIVE_APP_VERSION` 1.17.0):
  - No page exists for either new article: 0 folders `help/habits/exercise` or `help/habits/focus` in `dist/`. A live sibling page, `help/habits/tick`, exists 25 times.
  - No HTML or sitemap file links to them.
  - They are not in any search index file.
  - All 25 `dist/help/<loc>.json` files carry both articles with `since: 1.18.0` (25/25).
- **Button names:** all 24 languages pass a check of every bold label against `app_<arb>.arb` (zh-Hans → `app_zh.arb`, zh-Hant → `app_zh_Hant.arb`). The prompt asked for a 5-language spot check; the script checked all 24 languages instead. I read 2 by eye (de, uk) for meaning.
  - de uses **Anhalten** (the Pause button) and "Pause" (a break), so the two are not mixed up.
  - uk uses **Пауза** and **Зупинити**, exactly as in its ARB.

## Pictures owed (for the help-shots run, after the store builds)
- `habits-exercise`: a routine screen with the level choice and **Start**, and a session with **Show me how**. Maybe also the **Next up** sheet.
- `habits-focus`: the Focus timer with the buddy, and the **Timer** sheet with its switches. An iPhone lock-screen / Dynamic Island shot would help, but the help-shots tool may not be able to take it, so it may need to be made by hand.
- `start-features` already has an "out of date" note. Its re-shoot should show the Focus and Exercise cards.

## Facts left out (word cap) or not confirmed
Left out because of the 150-word cap. All are true in the code:
- **Exercise:**
  - Tap an exercise row on the routine screen to see its demo.
  - On a silent phone, beeps, voice and music stay quiet.
  - Music shows only after a music file has loaded.
  - The week goal is 2–5 days.
  - Your Exercise data stays on this phone.
  - The safety sheet shows once, before the first routine.
- **Focus:**
  - You can leave the screen. The timer goes on, and a notice tells you when the time is up.
  - Changes in **Timer** count from the next round.
  - The "Loading your buddy…" spinner.
  - The onboarding Focus card (`start-features` covers the picker).
  - Dynamic Island only exists on iPhones that have one; other iPhones show the lock screen only.

Not confirmed: nothing. Every sentence has a code source.

A translator noticed this, and it is not part of this run: the app's `featureInfoMove` says "Everything stays on this phone", while videos and music do load from the internet. That is true for your data, but Planning Claude may want to check the wording.

## Help impact
New articles `habits-exercise` and `habits-focus` (since 1.18.0); `start-features` now links to both.
