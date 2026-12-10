# 008 — Help sync 1.19.0 (5 of 5): Habits, side recipes, the wall screen — and the final check (#514 #646 #718)

**Result:** done · **Commit:** `267440ea` docs(help): 1.19 habits, side recipes, wall; help sync final check + pictures owed (#514 #646 #718). Pushed to origin/main. 302 files: 12 English (2 new), 288 translations (12 per language, 2 of them new), the ticked `help-impact-1-19-0.md` (with `## Final check`) and the new `help-pictures-owed-1-19-0.md`. `./deploy.sh` was NOT run. `LIVE_APP_VERSION` stays 1.18.0.
**Step 0:** no planning docs were pending, nothing was held, so there was no docs commit. `static/assets/img/photos/` stayed untracked and untouched.

**Truth used:** app tag `v1.19.0+27` (ARB + code, read with `git show`), the wall screen and web app in `../daili-web` main (`src/features/board/`, `src/i18n/<loc>.ts`), the API for server rules. Three Opus 5.5 agents read the code first (wall, habits, meals). One fresh Opus 5.5 agent fact-checked the finished English: 4 problems and 6 smaller ones, all fixed (see "Facts"). Eight Opus 5.5 translators did 3 languages each; a second short round carried the fact-check fixes. All 24 languages pass my per-language check.

## New articles (since 1.19.0, `mediaPending`)

`anywhere-wall-focus` — **Focus timer and exercise on the wall screen** (routes `/`)
> On the wall screen, tap **Focus & Exercise**, then a card; one runs at a time.
>
> **Focus**: rounds with breaks. Tap **Pick a buddy** if you like, then start. The minutes line opens **Timer**: **Classic**, **Short**, **Long** or your own. The stop button, then **End round**, ends it. The left bar shows the time left.
>
> **Exercise**: routines with the sloth, **Wake up**, **Full body** and **Calm yoga**.
>
> 1. Pick a routine and **Easy**, **Medium** or **Hard**. Tap **Start**.
> 2. Pause, go back or skip with the buttons. **Show me how** pauses for a demo video.
>
> A soft sound ends each round and break; routines have beeps, a voice and music. All follow **Settings** → **Sound** and stay quiet at **Night** and in quiet hours. Automatic Night waits while a timer or routine runs.
>
> Note: Nothing about a person is saved. The tablet keeps only the buddy, the timer and each routine's level.

`meals-side-recipes` — **Side recipes: rice, a sauce or a salad with your dish** (routes `/recipes/:id`, `/recipes/:id/edit`)
> A side recipe is one you cook with another, like rice or a sauce.
>
> 1. Open the main recipe, tap **⋮**, then **Edit**.
> 2. At the end, under **Side recipes**, tap **Add a side recipe**.
> 3. Tick recipes and tap the button, like **Add 2**.
> 4. Tap **Save**.
>
> Each side's ingredients and steps show under its own title; steps start at 1 again. Tap the title to open the side.
>
> One servings number scales all parts. A side without servings says **Not scaled. This recipe has no servings.**
>
> A side shows **Used in** with its main dish; tap to go there.
>
> **Add all to list** puts each part in its own group. **Shop** on **Meal plan** brings sides too.
>
> To remove one, tap its x in **Edit**, then **Save**.
>
> Note: Up to 6 sides per recipe, and a side can't have sides of its own. Deleting a side also removes it from its main dishes.

**Why a wall article:** `anywhere-wall` and `anywhere-wall-tick` were both at 150 of 150 words; Focus & Exercise (phases 5–6) could not fit.

**`related:` links (from older articles, at most two each):** `anywhere-wall` and `anywhere-wall-tick` → `anywhere-wall-focus`; `meals-recipe-screen` and `meals-cook-mode` → `meals-side-recipes`. No hidden article opened, no route removed from "pending" (it is empty).

## Changed articles (English + all 24 translations, `updated` / `translatedFrom: 2026-12-10`)
- `anywhere-wall` (#514): tab list + **Focus & Exercise**; Night = quiet hours of the parent who paired it; Cook "sides included"; new: on the tablet **Settings** (bottom left) has **Sound**, **Language** (**Automatic** = that parent's language) and **Leave the family board** → hold **Hold to leave** → **Stop using** (the exit icon line was false); "Or in the app: Wall display → Wall screens → Remove". Shorter steps, no Copy sentence, no web address.
- `anywhere-wall-tick` (#514, #806): chores **Your turn** / **First one**; Undo not on repeating to-dos; **+** at the top; Habits columns show all of today, later rows lighter ("from 17:00"), tickable early, long columns scroll (the later box and "each column shows what fits now" were false); the **+** in a column's head adds a reward; a limited reward shows how many are left; party once a day; **Settings** → **Sound** mutes it (the "sound button" was false).
- `habits-tick` (#718): new "2 later today" paragraph with **Show** / **Hide**, Home's **Habits left today** and Today the same; steps 3+4 merged, other lines shorter.
- `habits-chores` (#718): "Only admins add and change chores."; a **Time of day** holds a chore in "1 later today" until 5:00, 12:00 or 17:00; note "kids tick them too".
- `habits-stars` (#718): party once per part of the day; off: **All done for now!** or **All done for today!** when nothing waits ("sits by Today" was only true in Cards).
- `habits-rewards` (reward limits): admins can give a repeating **Price in stars** reward a **Limit** per day or week, shown on its card; **Give it now** (at a limit: **Give it anyway**); other lines shorter.
- `start-today` (#718): Habits group "(later ones wait in "2 later today")"; two lines shorter.
- `meals-cook-mode` (#646, recipe sideways): new paragraphs for the phone turned sideways (ingredients left, steps right, bar with **Cook mode**, **Plan**, **⋮**; picture, notes, **Who likes it** only upright) and side recipes; keywords sideways, landscape.
- `meals-recipe-screen` (#646): "Side recipes follow it." (the servings number); "at the top" dropped.
- `meals-to-shopping` (#646): sides come too, each in its own group; headings like "For the sauce:" are not added; the first line dropped.

**Old translation leftovers removed on the way** (facts English no longer has): "chores work on the web too" in `habits-chores` (most languages); the "3 done" put-back and "pick who is adding first" lines in `anywhere-wall-tick` (fr, it, nb, fi, ro, tr, sk, zh-Hans, zh-Hant, ja/ko/th).

## Counts per language
Each of the 24 languages: 10 changed + 2 new = 12 files. English: 10 changed + 2 new.
English word counts (cap 150): wall 150, wall-tick 149, wall-focus 149, habits tick 149, chores 150, rewards 149, stars 150, today 150, cook-mode 106, recipe-screen 150, to-shopping 147, side-recipes 150.

## Build proof
- `/tmp/hs008/check-loc.mjs` prints OK for all 24 languages. It runs the guard for the language and checks the app / wall labels, `translatedFrom`, the bold count, unchanged image lines, the brand, forbidden words and glued sentences.
- `npm run check:help` is green: "help OK · 151 article(s) · 25 locales · 115 app routes checked". No "older than English" warnings.
- `npm test` is green: detector 32, check-help 99, help search 48, blog i18n 53.
- `npm run build` exit 0: "build OK · 4157 pages"; "help: 130 of 151 article(s) on pages (live 1.18.0)".
- Built pages have the new words: "Focus &amp; Exercise" and "Leave the family board" in `dist/help/anywhere/wall/`, "Familientafel verlassen" in `dist/de/help/anywhere/wall/`, "2 later today" in `habits/tick/`, "For the sauce:" in `meals/to-shopping/`. The 2 new articles are in all 25 `dist/help/<loc>.json` (de: "Teilrezepte: Reis, eine Soße oder ein Salat zu deinem Gericht"), with no page until 1.19.0 is live.
- **Spot check against the app words** (de, fr, pl, el, ja): **Add a side recipe**, **Add 2**, **Give it anyway**, **Show**. All match, e.g. de **Teilrezept hinzufügen** / **2 hinzufügen** / **Trotzdem geben**; fr **Ajouter une sous-recette** / **Ajouter 2** / **La donner quand même**; pl **Dodaj przepis składowy** / **Dodaj 2** / **Daj mimo to**; el **Προσθήκη επιμέρους συνταγής** / **Δώσ' το έτσι κι αλλιώς**; ja **サブレシピを追加** / **2件を追加** / **それでもあげる**.

## Part 008 ticks
`[x]` 24 · `[=]` 12 · `[-]` 3 · `[P]` 0 · `[>]` 0. No `[ ]` is left in Part 008 (or anywhere).
- `[=]`: buddy clips 007 + 012 (cb568b48), focus island 011 (812dd8e4), share card 037 (f5a8c6d0 + e9e6cde4), time-of-day form 040 + web 007 (efcc1c2c), app 092 (iCloud step 5), api 017, api 021 (6430ff74), api 026 (import-link), web 004 tick card (Undo line still true), web 016 notes.
- `[-]`: app 2026-11-30/003 (notifications-android stays true), web 2026-12-03/001 (no Help impact part), web 2026-12-06/003 (no article describes the web recipe page).

## Final check (written at the end of `help-impact-1-19-0.md`)
- No `#### [ ]` left in Parts 004–008. **Left open by earlier prompts: none.** The two `[>]` lines of Part 004 are ticked in the Parts they moved to (006 and 008).
- 16 English articles have `since: 1.19.0`; all are in the 25 `dist/help/<loc>.json`, none has a page while live is 1.18.0.
- The 5 Nutrition articles still have `since: 99.0.0`.
- "Never in help texts" grep: 0 hits for free forever, Minzi, Siri, iPhone widgets in the background; Nutrition only in its hidden articles. **Two older hits for Planning Claude to decide (not changed here, other Parts' articles):** `account-plus` step 2 names the price "€9.99 a year" in all 25 locales (93b37e7f), and `notifications-tips` / `account-tips` describe tips as on while the Tips server switch is OFF.
- `help/routes-allowlist.json` "pending" is empty.

## Pictures owed
Written into `claude-prompts/2026-12-10/help-pictures-owed-1-19-0.md`: one table of 46 rows (reports 004–008 + the list items #844 #792 #701 #533 #538 #682 #709), with article id · picture id · what it must show · route · demo data, and **manual** marks for widgets, the Watch tool, the wall screen and the notification. My own rows:
- anywhere-wall-focus · (mediaPending, new) **manual** · the wall's Focus & Exercise page with the two cards, and a routine with Show me how · app.daili.app/board?view=focus
- meals-side-recipes · new: meals-side-recipes · a main recipe with a side's title row in Ingredients · /recipes/:id
- meals-side-recipes · new: meals-side-recipes-edit · the Side recipes section of Edit recipe with Add a side recipe circled · /recipes/:id/edit
- meals-cook-mode · new: meals-recipe-sideways (optional) · a recipe on a sideways phone · /recipes/:id
- habits-tick · new: habits-later-today (optional) · the "2 later today · Show" line · /habits
- habits-rewards · new: habits-reward-limit (optional) · "1 of 2 left today" or the Limit row · /habits/rewards
- anywhere-wall-tick · (mediaPending) **manual** · the existing hand-made photo note

## Facts: what the fact-check changed, what I left out
**The fact-check fixed:**
- The reward **Limit** is only for a repeating reward with a **Price in stars** (not **Stars needed**), set by admins, and the "left" line shows for everyone.
- Removing a side needs **Save** after the x.
- The picker button reads **Add 2** (a count), not **Add**.
- The Today Habits group shows every habit whose part has started, not only "this part of the day".
- Chores are admin-only ("Only admins add and change chores").
- On the wall the Focus start / stop and the routine pause / back / skip buttons are icons with no word, so they are plain text now.
- The soft sound ends each round and each break; **Show me how** pauses the routine.

**Left out for the 150-word cap:** the wall's Undo card sits inside the person's column; the "↓ 3 more" pill and the 2-minute jump back to the top; the "✓ 3 done" fold and the "… got it" row; "Again tomorrow / Again on Monday" on the wall and in the app; "Put bought items back with 3 done"; "Pick who is adding first"; "Chores work on the web too"; the Night screen's small exit icon; the wall's Setup guide web address; the 10-minute timer reset; the routines' level times; "daili asks first" for moving clips; side recipes on the web (web 2026-12-06/003).

**Not confirmed / worth a look:**
- The import-link front matter (`summary`, `tipTitle` "Save recipes from any website") promises more than a name-only page gives; the body is true (api 026). Not changed.
- Wall word list oddities the translators saw (used as they are): da `wallScreens.stop` "Stop", da `choreFirstOne` "Først til", fi `choreYourTurn` "Sinun vuoro" (better "Sinun vuorosi"); de `habitChores.title` on the wall is "Aufgaben", the same word as To-dos.
- The `anywhere-wall` picture's alt text still names **Copy**; the button is still on that screen, only the text sentence was cut.

## Deploy timing
The changed live articles describe 1.19.0 (time of day fold, reward limits, side recipes, the wall phases already live on the web). Deploy on store day with the version bump, as for 004–007.

## Help impact
`anywhere-wall-focus` (new), `meals-side-recipes` (new), `anywhere-wall`, `anywhere-wall-tick`, `habits-tick`, `habits-chores`, `habits-rewards`, `habits-stars`, `start-today`, `meals-cook-mode`, `meals-recipe-screen`, `meals-to-shopping` (all changed in English and the 24 translations, as listed above).

DONE
