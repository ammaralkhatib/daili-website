# 008 — Help sync 1.18.0 (5 of 5): Lists, Meals, Notes, Budget, Documents, Photos, wall — open TikTok — final check

**Result:** done · **Commit:** `80bbbee8` docs(help): 1.18 lists, meals, notes, budget, documents; open TikTok; help sync final check (#284 #335). It has 526 files: 21 articles × 25 languages, plus `help-impact-1-18-0.md`. It is pushed to origin/main (`7e4236e6..80bbbee8`). This report follows in its own `docs(report)` commit.
- `./deploy.sh` was NOT run.
- `LIVE_APP_VERSION` is still 1.17.0: `git diff --stat HEAD -- site.config.mjs` was empty before the commit.
- No picture file was touched.

**Step 0:** nothing to commit. There were no pending planning docs. `main` was equal to `origin/main` and no commits were held. `static/assets/img/photos/` (untracked) stayed untouched and unstaged, as in earlier runs.

Facts come from the app at HEAD (`644f100f`), daili-web (`378bd02`) and the api (`f3ad7180`). Words come from `app_<arb>.arb`; web-only words come from `daili-web/src/i18n/<loc>.ts`.

## Per article (English, short)

**Meals**
- **meals-tiktok** (150 words), opened:
  - `since: 99.0.0` → `since: 1.18.0`.
  - Step 3: "tap **Create** (**Save** for a website recipe)". When daili finds the recipe on a website, it opens Edit recipe with Save.
  - "Your phone opens the video." was wrong. It is now "Your phone reads the public post." The phone loads the post page once and never plays the video.
  - "Recipe only in the video? You see **No written recipe found** …"
- **meals-instagram** (148):
  - The label is now **From YouTube, Instagram or TikTok**, in step 2 and in the alt text.
  - "Tap **Choose screenshots** or **Paste text**." (app 2026-11-28/021)
  - `related:` + meals-tiktok. This is the one link from an older recipes article.
- **meals-youtube** (148): **From YouTube, Instagram or TikTok** and the field **YouTube, Instagram or TikTok link**, plus the alt text. Step 1 is shorter.
- **meals-import-link** (119): the note is now about Facebook links only, and adds: "A YouTube, Instagram or TikTok link is read as in **From YouTube, Instagram or TikTok**." The old note said TikTok links don't work there. That is no longer true.
- **meals-share-sheet** (149): "From an Instagram or TikTok post, it reads the post's text (1 AI action)." In the keywords, "signal" became "tiktok".
- **meals-find** (150): it now lists all five sorts: **Newest first**, **Name A–Z**, **Quickest first**, **Recently cooked**, **Most cooked**. In the keywords, "label" became "recently cooked".
- **meals-meal-settings** (149), #335:
  - Title and summary now say "times".
  - Step 4: "Tap the time next to a meal, like 18:30, to change it." The separate Dinner time row is gone from the app.
  - The alt text is new. The busy-evening rule is unchanged; the code still uses the usual dinner time, 90 min before to 30 after.
- **meals-plan-week** (150), #335:
  - New: "Each day lists its meals by time. In a meal, **Time** shows **Usual time** or **Own time**."
  - `related:` + meals-meal-times.

**Lists**
- **lists-todos** (147):
  - "To-dos with a due date stand first, earliest first. … Press and hold one without a date to move it." (app `sortOpenTodosDueFirst`, drag only on undated rows)
  - Step 3 now ends "a **Note** or steps".
  - The tune button became "the small arrow (**Add with details**)", also in the alt text of `lists-add-details-button`.
  - **Why "small arrow" and not "up arrow":** the send button is an up arrow too (`Icons.arrow_upward_rounded`). Add with details is a small up chevron, so "up arrow" would send people to the wrong button (fact-check).
- **lists-shopping** (149):
  - "The small arrow (**Add with details**)".
  - "per list every 30 minutes".
  - Web: "**Recently bought**, urgent and **I'm going shopping** are on app.daili.app too." On the web, urgent is a hover button, not a swipe, so "urgent" is not bold there.
- **lists-steps** (150): "(the small arrow, **Add with details**)", for the same reason.
- **lists-archive-templates** (150): new: "Inside a list, **⋯** → **Make a copy** copies the list with its open items, without ticks, people or dates." The copy is only in the in-list ⋯ menu, for to-do and shopping lists. Keywords + make a copy, duplicate.
- **lists-edit-list** (150): new: "In a new list, the icon follows the name until you pick one." (app `list_create_screen.dart` `_iconPicked`)
- **lists-categories** (150):
  - Web: "app.daili.app has them in **⋯** too."
  - "up to 30 per family": the cap is per family (`MAX_CUSTOM_PER_FAMILY`), not per list.

**Notes**
- **notes-find** (146), app 2026-11-27/083:
  - "All notes are in one list." The tabs are gone.
  - **Show** picks **All**, **Private** or **Shared**: notes you shared and notes shared with you.
  - Then **Type**, tags and **Pinned only**. "tags" is not bold, because the app's label is now "Tags (your notes)".
  - The summary, keywords and alt text of `notes-filter` are updated.
- **notes-others-edit** (149): "On app.daili.app, you can switch on **Others can edit** and edit too."

**Budget**
- **budget-bills** (150):
  - "Amount unknown? Tap **No amount yet** under it. **Mark paid** then asks **How much was it?** In a repeating bill, the amount you add is for that date only. Same on app.daili.app."
  - Keywords + no amount yet, how much.

**Documents and Photos** (#284)
- **vault-documents** (149): **Send to another app** replaces **Share** in step 4, in the copy paragraph and in the summary ("send").
- **vault-photos** (149): step 4 now says "At the top: **Send to another app** or **Delete**." Nothing about sharing with the family; Vault sharing stays hidden.

**Family screen and notifications** (web lines)
- **anywhere-wall-tick** (149): 'Put bought items back with "3 done" on the shopping card.' The label is the web board's `board.lists.done` text, not bold. The popup works only in a wall-screen session.
- **notifications-family** (150): "Tap **I'm going shopping** to tell the others (**Someone is going shopping**)." "reached rewards" is kept: only a full reward notifies.

**Not changed**
- **anywhere-ai-apps**: still true (Connected AI apps, Disconnect, the ChatGPT and Claude steps). The Open buttons are left out on purpose.
- **Notes: the "2 small extra articles" (#47) — skipped.** No true detail is missing that needs its own page. The one-list change, Show, Others can edit on the web and autosave all fit in notes-find, notes-others-edit and notes-notes. The only details left out are tiny card words ("You shared · with the family", the green "New" pill).

## Sentences cut (word cap)

- plan-week:
  - "Decide once what's for dinner, and the whole family sees it."
  - "from any calendar daili shows". It is still in meal-settings.
- meal-settings: "These settings are for the whole family, and everyone in it can change them." became "Meal settings are for the whole family, and everyone can change them."
- todos: "A task can also have a person, a due date and a reminder."
- shopping:
  - "At home,"
  - "once per list" became "per list"
  - The swipe line is shorter.
  - "Paste several lines to add them all." became "Paste several lines at once."
- archive-templates:
  - "Done with a list but want to keep it? Archive it instead of deleting it."
  - Step 1 is merged ("On a list's card or inside the list").
- edit-list:
  - "for a few seconds" (Undo)
  - "for the whole family" became "for everyone"
  - Step 3 is merged.
- categories:
  - "at the top"
  - "New shopping lists are already grouped" became "New lists are grouped"
  - "A category made inside" became "One made in"
- notes-find:
  - The card description is shorter. It no longer has "a reminder" or "for what the note holds".
  - "The top part hides while you scroll."
- bills:
  - "A bill is an expense you still have to pay, like rent."
  - "counting money moved in from last month". budget-settings explains the carry-over.
  - "Once you pay," became "Paid?"
  - The note is shorter.
- documents: "then tap a folder" became "then a folder", and "the files inside it" became "its files".
- photos: step 4 is shorter.
- find: "that uses pumpkin" became "with pumpkin". "Newest recipes come first." is folded into the sort list.
- wall-tick:
  - Two first lines are merged.
  - "their" (habits)
  - "a new one" became "one"
  - "at the" (round +)
  - The game-look line is shorter.
- notifications-family:
  - "and its title"
  - "Quick follow-up changes arrive bundled."
  - "can see" became "see"
  - "A to-do assigned to someone also tells that person." became "An assigned to-do also tells its person."
- youtube: step 1 became "In the YouTube app, tap Share → Copy link."

## Fact-check (Opus sub-agents, all in the foreground)

- **Before writing:** 3 fact-finders (lists, meals, notes/budget/documents/AI apps) answered neutral questions with file:line.
- **After writing:** 1 checker read the whole English diff against the code. It found 3 real problems and 2 small ones, all fixed before translating:
  1. **"up arrow"** pointed at the send button, in shopping and todos. It is now "small arrow", also in lists-steps.
  2. Same problem in the second article.
  3. **"cheers and rewards"** suggested that every reward change notifies. "reached" is back.
  4. **"at most every 30 minutes"**: the limit is per list and per person. It is now "per list every 30 minutes".
  5. **The new-list icon line** read as if it applied in Edit. It is now "In a new list, …".

## Translations

**Who did them**
- 24 languages × 21 files were done by **8 foreground sub-agents, 3 languages each**: de/nl/sv, da/nb/fi, fr/it/es, pt/pl/cs, sk/ro/tr, el/uk/bg, ja/ko/zh-Hans, zh-Hant/th/id.
- Every agent I started ran on Opus: the Agent tool's `opus` choice, which is Opus 5.5 (`claude-opus-5-5`). That covers 4 fact-check agents and 8 translators.
- I waited for all of them to finish before the checks, the builds and the commit.
- **One thing to know:** the da/nb/fi translator says it handed nb and fi to two helper agents of its own. I did not start those and cannot see their model. Its setting is "inherit", so they should be Opus too, but I cannot prove it.
- I re-checked nb and fi on disk myself: check-loc is clean, and I read the nb todos and fi bills diffs. Both are correct.

**Kit** in `/tmp/help118e/`: BRIEF.md, en-diff.patch, FILES.txt, labels.mjs, check-loc.mjs, check-all.mjs, final-check.mjs, sizes.mjs, tick.mjs.

**My own re-check on disk**
- `check-all.mjs` prints **ALL 24 LOCALES CLEAN**. That covers guard, `translatedFrom: 2026-11-30`, size, and every bold label being an ARB or web value. It also checks: no `related` in a translation, no "family planner" in el/uk/bg, no missing space.
- `git status`: exactly 21 files × 25 languages + the help-impact file. No stray path.
- My spot reads of the diffs: nb lists/todos, fi budget/bills, de notes/find, de anywhere/wall-tick.

**Translator notes** (none blocks anything)
- **"3 done"** uses each language's web value, e.g. de „3 erledigt“, fr « 3 faits », ja 「3件完了」, zh-Hans "已完成 3 项".
- **"small arrow"** is plain words (no ARB label), e.g. pt "setinha", pl "mała strzałka".
- Small grammar fits around labels:
  - fr: "l'**Envoyer vers une autre app**"
  - es: "**Hora habitual** u **Hora propia**"
  - ja/ko: "**How much was it?**" is followed by "…と聞かれます / 라고 물어요"
- 18.30 is written in the local style in da, fi and id.
- cs keeps "jednou za 30 minut" ("once every 30 minutes"). Without "once", the Czech would read "in 30 minutes".
- bg notes/find "които ти си споделил" is a masculine form, matching the file's existing style. uk avoids gendered past forms.

**Body size per language** (counted like the guard, 21 files each):

| language | files | smallest | largest (file) | cap |
|---|---|---|---|---|
| en | 21 | 119w | 150w (budget/bills) | 150w |
| de | 21 | 122w | 175w (lists/shopping) | 210w |
| nl | 21 | 129w | 181w (lists/shopping) | 210w |
| sv | 21 | 117w | 180w (lists/shopping) | 210w |
| da | 21 | 118w | 182w (lists/shopping) | 210w |
| nb | 21 | 121w | 185w (lists/shopping) | 210w |
| fi | 21 | 98w | 136w (lists/shopping) | 210w |
| fr | 21 | 144w | 183w (meals/find) | 210w |
| it | 21 | 129w | 171w (notifications/family) | 210w |
| es | 21 | 147w | 181w (meals/instagram) | 210w |
| pt | 21 | 144w | 182w (meals/instagram) | 210w |
| pl | 21 | 123w | 158w (meals/instagram) | 210w |
| cs | 21 | 122w | 162w (meals/instagram) | 210w |
| sk | 21 | 122w | 161w (meals/instagram) | 210w |
| ro | 21 | 129w | 175w (meals/find) | 210w |
| tr | 21 | 112w | 154w (vault/documents) | 210w |
| el | 21 | 131w | 175w (meals/instagram) | 210w |
| uk | 21 | 115w | 153w (notifications/family) | 210w |
| bg | 21 | 121w | 158w (notifications/family) | 210w |
| ja | 21 | 386c | 539c (meals/tiktok) | 600c |
| ko | 21 | 333c | 454c (meals/instagram) | 600c |
| zh-Hans | 21 | 260c | 378c (meals/instagram) | 450c |
| zh-Hant | 21 | 266c | 379c (meals/instagram) | 450c |
| th | 21 | 458c | 704c (notifications/family) | 900c |
| id | 21 | 106w | 161w (notifications/family) | 210w |

## Verify and build proof (all in the foreground)

- `npm run check:help` → `help OK · 130 article(s) · 25 locales · 100 app routes checked`. No warning and no "older than English".
- `npm run build` on the committed state (live 1.17.0) → exit 0:
  - `help: 115 of 130 article(s) on pages (live 1.17.0) · 14 topic(s) · en.json 130 articles, 16 tips, 3 checklist · PUBLIC`
  - `build OK · 3759 pages · 3728 in hreflang clusters` · `detector OK · 32 cases · 28 locale(s) built` · `help search OK · 38 cases · 2 built page(s)`
  - "54 warning(s)": the same count as runs 006 and 007. All are marketing copy length-ratio lines; none is from help (the one "help" match is `ru support.helps[2]`, marketing).
- **Temporary build with `LIVE_APP_VERSION = '1.18.0'`** (not committed; undone and built again at 1.17.0) → exit 0:
  - `help: 127 of 130 article(s) on pages (live 1.18.0)` and `build OK · 4059 pages`. That is +300 pages = 12 articles × 25 languages.
  - Every 1.18.0 article has its page in all 25 languages.
  - **0 broken help links** (3550 help pages, 114 100 internal help links checked).
  - After the undo, `git diff --stat HEAD -- site.config.mjs` was empty and the 1.17.0 build gave the numbers above again.

## Final check of the whole sync (with numbers)

- **No `#### [ ]` left in help-impact-1-18-0.md: 0 open.**

  | Part | headings | `[x]` | `[=]` | `[-]` |
  |---|---|---|---|---|
  | 004 | 16 | 16 | 0 | 0 |
  | 005 | 27 | 24 | 1 | 2 |
  | 006 | 47 | 35 | 5 | 7 |
  | 007 | 41 | 21 | 8 | 12 |
  | 008 | 46 | 21 | 15 | 10 |

  The 10 skips in 008 are 8 Vault sharing lines (hidden feature), the web steps-move question (it cannot show) and the web AI gate (help impact none). All 5 final-check boxes are ticked.
- **Articles with `since: 1.18.0` (English): 12.** Each one is in all 25 `dist/help/<loc>.json` (25/25), and each has 0 pages at live 1.17.0:
  - calendar-google-colours
  - calendar-shift-plan
  - calendar-two-way
  - habits-archived
  - habits-exercise
  - habits-focus
  - lists-steps
  - meals-cook-with
  - meals-import-file
  - meals-meal-times
  - meals-tiktok
  - notifications-android
- **Hidden articles:** `vault-sharing`, `calendar-two-way-outlook` and `calendar-connect-icloud` are still `since: 99.0.0`. No `related:` points to them, and they have no page folder at 1.17.0 or at 1.18.0.
- **`help/routes-allowlist.json`:** `pending` is empty, so there is nothing left for /move…, /focus or /habits/archived.
- **Grep of all help files:**
  - "minzi": 0 files.
  - "free forever": 0. "forever" words in all 25 languages next to "free" words: 0 hits.
  - "siri": 0 files.
  - "Move" in English is only a verb or a menu label (Move to list…, Move or swap, Move on a file, Move what's left), never the Exercise name.
  - "iCloud" appears only as "iCloud Backup" (vault-where) and in translations of Apple-address lines. It is never iCloud calendar outside the hidden article.

## Left open by earlier prompts

None. Parts 004–007 have no `#### [ ]` left (counts above).

## Pictures owed (the whole 1.18.0 sync, one list for the help-shots run)

**From this run (008)**
- **`lists-add-details-button`** (lists-todos): it still shows the old tune icon. The button is now a small up chevron before the send arrow. The new alt text already describes it.
- **`notes-filter`** (notes-find): the Filter sheet now has **Show** (All / Private / Shared) on top and "Tags (your notes)". The new alt text already says Show.
- **`notes-list`** (notes-notes): check whether it shows the old **Mine** / **Shared with me** tabs. The screen is one list now.
- **`meals-meal-settings`**: the Dinner time row is gone, and each meal switch has its time pill. The new alt text describes the new screen.
- **`meals-meal-sheet`** (plan-week): the meal sheet now starts with the **Time** row. The alt text is unchanged.
- **`meals-instagram`**, **`meals-youtube`**: the + menu row is now "From YouTube, Instagram or TikTok". The alt texts are updated; the pictures likely still show "From YouTube or Instagram".
- Still `mediaPending`: meals-tiktok, meals-import-file (chooser), meals-cook-with, meals-meal-times, lists-steps.

**From 007**
- **`calendar-day-weather`** (start-weather): still the old "16° / 7°" pill. It needs the hours row with **Now**.
- **`calendar-other-calendars`**: now "Calendars on this iPhone" plus an Outlook row.
- **`birthdays-reminders`**: one "Date" row now. Check for the old Month / Day boxes.
- Still `mediaPending`: calendar-shift-plan, calendar-two-way.

**From 006**
- **`start-today`**: the old Today page with the big weather card. On a phone it is now the sheet with a weather line.
- **`account-preferences`**: new rows (Minute steps, Time picker, Home screen, Read aloud, Show Today, and Game sounds from 005). The alt text lists the old rows.
- **`start-edit-home`**: the size switch next to Done.
- **`start-home`**: the Small tiles spacing, and the week card if pinned.
- **`start-sign-in`**, **`start-register`**: the wordmark has no dot any more.
- **`start-create-family`**, **`start-join`**: a family picture and an intro line now.
- **`family-invite`**: the invite screen shows code and QR together.
- `notifications-android`: new, `mediaPending` (text only).

**From 005**
- **`habits-what`**: the big buddy now stands by **+**.
- **`habits-buddy`**: the **Game look** card, **Done**, and **Load moving clips**.
- **`habits-all-done`**: now the full-screen party.
- **`habits-tick`**, **`habits-star-toast`**: the big buddy.
- **`habits-streaks`**: no month calendar; streak chips. The alt text is old.
- **`habits-chore-form`**: Take turns as a numbered list with ≡.
- **`family-roles`**: an email hint under member names.
- `habits-archived`: new, `mediaPending`.

**From 004**
- **`habits-exercise`**: a routine with the level choice and **Start**, and a session with **Show me how** (maybe also **Next up**).
- **`habits-focus`**: the timer with the buddy, and the **Timer** sheet. A lock-screen / Dynamic Island shot may have to be made by hand.
- **`start-features`**: the re-shoot should show the Focus and Exercise cards.

**All runs:** any picture with a switch now shows OFF as grey (app 043).

## Facts I could not confirm / left out

- **TikTok switch on production:** the app reads `tiktok_caption_import` from the server; off or missing means "Couldn't read this post". The prompt and the plan say it ships ON. I can't see the live server value. Please make sure it is on before the store day; this help now says "you can".
- **The no-recipe rule on the server:** "nothing is charged if no recipe comes back" is the plan's server rule, and I did not read that server code. The help doesn't claim it for TikTok.
- **"daili keeps the newest 60 bought items"** (lists-shopping, unchanged): confirmed on the api (`BoughtItemsPruner::DEFAULT_KEPT = 60`). The app only caps the chips at 30, then "Show all".
- **Make a copy:** the app says ticks, people and dates are not copied. Whether steps and notes of open items are copied is decided by the server; the fact-checker read `ShoppingListController::duplicate()` and found the help sentence true, but the help doesn't name steps.
- Left out because of the word cap:
  - where "No amount yet" shows (lists, calendar Bills layer, Repeating, the header "2 bills have no amount yet")
  - drag works only in **Manual order** / **Category** views and without a person filter
  - the "{name} (copy)" name sheet
  - the TikTok source pill
  - TikTok photo posts
  - the meal add sheet's "Dinner at 18:30 · usual" line and the snack notes (they are in meals-meal-times' scope)
  - the optional due-first line in lists-due-reminders
  - the AI apps Open buttons
  - notes card lines ("You shared · …", the "New" pill)
- **How I edited:** the English edits were made with in-place `sed` replacements, each checked right after on disk (word count + `git diff`). The tick of help-impact-1-18-0.md was done by a Node script (`/tmp/help118e/tick.mjs`, as in 007), checked by a recount. The translators used the Edit/Write tools, and this report uses the Write tool.

## Help impact

`meals-tiktok` (opened with 1.18.0), `meals-instagram`, `meals-youtube`, `meals-import-link`, `meals-share-sheet`, `meals-find`, `meals-meal-settings`, `meals-plan-week`, `lists-todos`, `lists-shopping`, `lists-steps`, `lists-archive-templates`, `lists-edit-list`, `lists-categories`, `notes-find`, `notes-others-edit`, `budget-bills`, `vault-documents`, `vault-photos`, `anywhere-wall-tick`, `notifications-family` — changed as above, in all 25 languages.
- They go live with the first `./deploy.sh` after the 1.18 store day.
- meals-tiktok and lists-steps stay off the pages until `LIVE_APP_VERSION` is 1.18.0.

## Open items for the owner

- **Do not deploy before 1.18 is in both stores (#496).** Many changed live articles now describe 1.18: Send to another app, the Notes Show filter, meal times, No amount yet, the small arrow, TikTok labels.
- **The help sync is complete with this run.** At the store day:
  1. Set `LIVE_APP_VERSION = '1.18.0'`; the test build shows it is green.
  2. Run `./deploy.sh`.
  3. Then run the help-shots for the "Pictures owed" list above.
- Check that `tiktok_caption_import` is ON on the production api (see "Facts I could not confirm").

DONE
