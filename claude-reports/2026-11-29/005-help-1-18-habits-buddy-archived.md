# 005 — Help sync 1.18.0 (2 of 5): habits, chores, rewards, buddy clips, roles, wall + new article "Archived habits and chores"

**Result:** done · **Commit:** `51b20e26` docs(help): 1.18 habits, chores, rewards, buddy clips; new article archived habits (#139 #490 #446). It has 277 files: 11 articles × 25 languages, `help/routes-allowlist.json` and `help-impact-1-18-0.md`. Pushed to origin/main together with this report. I did NOT run `./deploy.sh`, and `LIVE_APP_VERSION` is still `1.17.0`.
**Step 0:** nothing to commit. The prompt files were already in `d273d09c`, no commits were held, and the tree was clean except `static/assets/img/photos/`. That folder is another chat's work, so I left it out of every commit, as in runs 001–004.

## What I did
- **Facts:** 4 fact-finding sub-agents read the app (`../familyplanner-app`, HEAD `932c9dbc`), the api (`~/Herd/familyplanner-api`) and the web (`../daili-web/src`), one each for buddy/clips, rewards/roles, chores/archive and the wall board. I wrote the English from their answers and the ARB.
- **Fact-check:** one fresh sub-agent then checked the English diff and found 9 problems. I fixed all 9 before translating (see Decisions).
- **Translation:** 8 translators (3 languages each) updated the 24 translations. They worked from a brief, a label lookup (`app_<arb>.arb`) and a check script. The check ran the guard for one language and checked `translatedFrom`, length, and that every **bold** label is a value in that language's ARB file. All 24 languages came back "all clean".
- **Every sub-agent used Opus 5.5, and all had finished before I committed.**
- **Routes:** `/habits/archived` is out of "pending" in `help/routes-allowlist.json`, in the same commit. "pending" is now empty.
- **Part 005** of `help-impact-1-18-0.md` is ticked: 27 headings, none left `[ ]`.

## Per article (English, short)
- **habits-stars** ("Stars and your buddy"), 149 words:
  - A parent sets the stars.
  - Stars count from up to 5 finished habits a day; more habits still count, but without stars.
  - The buddy is picked on Rewards → **Your buddy**.
  - **Game look**: the buddy stands by **+** and hops when you tick, and a party opens when all is done. When it's off, the buddy sits by **Today** and **All done for today!** shows instead.
  - **Load moving clips**: the buddy moves when you tap it, tick, and at the party. The clips load once per phone, and daili asks first on mobile data.
  - A parent picks the buddy for a child without a login and can switch the game look for anyone.
- **habits-what**, 150 words:
  - Only parents make **Together** habits.
  - The view buttons are "at the top" (not "next to Today").
  - Hold and drag a card to sort, for everyone.
  - The note now points to **Archived** at the end.
  - The false "**Habits got simpler** shows once" note is removed; that string is gone from the app.
  - `related` gains `habits-archived`.
- **habits-create**, 149 words: only parents can pick **Together**; only parents pick the **Stars**; a child's habit is worth 1 star, and a parent changes it with the star at the top of the habit's page.
- **habits-rewards**, 150 words:
  - Under **For**, children pick **Family**; only parents make a reward for one person.
  - **Approve** works only while the child still has the stars.
  - Approved rewards wait under **Ready to enjoy**: **Plan it**, then **We did it** moves it to **Enjoyed**.
  - Deleting a reward never gives spent stars back.
  - Web path: **Habits**, then **Rewards**.
- **habits-chores**, 150 words:
  - Turn order: drag ≡ to change who goes first.
  - A weekly **First one gets it** chore is taken once it has been done enough that week.
  - A chore's page has **This month**, showing who did it; the pencil opens **Edit chore** → **Archive** / **Delete**.
  - A parent can tap a child's done chore → **Not done**, and the stars are taken back.
  - Chores work on the web too.
  - `related` gains `habits-archived`.
- **habits-tick**, 148 words: the habit's own page has the same round tick button at the top; you fix a day this week by tapping it on the habit's page; **Coming up** exists only in **Cards**.
- **habits-streaks**, 108 words: step 1 now refers to the chips ("12 days", **Best**), because the "Current streak" label is gone.
- **family-roles**, 149 words: admins also handle rewards for one person and habit stars, and there is a short email hint under each member's name.
- **anywhere-wall-tick**, 150 words:
  - Only a parent adds a reward for one person under a column.
  - With the game look, each person's column shows their buddy and a party.
  - The sound button at the bottom left mutes the game sounds.
  - The false "Undo is the only way to take a tick back" is removed. Prompt 008 owns the "put a bought item back" line, so I did not add it.
- **account-preferences**, 150 words: step 4 gains "**Game sounds**: the Habits pops and party tune."

## New article, word for word
**habits-archived** — "Archived habits and chores" (133 words)
> summary: An archived habit or chore leaves the Habits screen but keeps its history. Find it at the end and bring it back.
> routes: /habits/archived · tryIt: /habits · since: 1.18.0 · order: 8 · mediaPending: the Archived screen with Habits, Chores and Bring it back · related: habits-create, habits-chores, habits-what

Archive a habit or chore you don't need for now. It leaves **Habits**, but its ticks and stars stay.

1. Open the habit or chore and tap the pencil. In the menu, tap **Archive**.
2. To find it again, scroll to the end of **Habits** and tap **Archived**. This row shows how many there are, and only when something is archived.
3. Tap **Bring it back** next to it. It is back on **Habits** at once.

**Archived** has two parts, **Habits** and **Chores**. Everyone in the family sees them, but not other people's private habits.

The person who made a habit can archive it and bring it back. A parent can too, except for **Just me** habits. Chores are for parents only.

> Note: On the web you can archive, but you bring things back in the app.

## Decisions
- **Fact-check fixes (9):**
  1. A parent can NOT archive or bring back someone else's **Just me** habit (`HabitViewer::canEdit`).
  2. Removing "an admin picks for a child without a login" had made the stars note wrong, so I put it back.
  3. On the board, the sound button mutes only the game sounds; it does not turn off the game look.
  4. The Together column has no game look, so it now says "each person's column".
  5. "Each member's name" replaces "each name": children without a login have no email line.
  6. The cap counts 5 finished habits, not 5 ticks; a counter takes several taps.
  7. On "Not done", the stars are "taken back", as the app says.
  8. **All done for today!** still shows when the game look is off.
  9. The clips load once per phone.
- **Where the buddy lives:** there is no `habits-buddy` article. The buddy is in `habits-stars` ("Stars and your buddy"), so #490 and the buddy lines went there. I opened no other new article.
- **Topic and order:** the new article is in `habits` with `order: 8`, next to `habits-reminders`.
- **Links:** `habits-what` and `habits-chores` link to `habits-archived`. Both are habit articles that explain or mention archiving. The site leaves out links to articles that are not live yet, so nothing shows before 1.18.
- **The wall guide page** (`wall/en.json`) is untouched. The person stripes (web 2026-11-26/070) were an optional line for that page, so they are marked `[-]`.
- **One label fix outside the English diff:** in fr `habits/create.md`, **Toutes** → **Tout**. The fr translator found that the app's icon filter says "Tout" (`habitsTemplateFilterAll`).
- **No CHANGELOG line:** this is help text only, the same as 004.

## Sentences cut for the word cap
- habits-stars: "A counter earns its stars at its goal." · the "Pick 0, 1, 2, 3, 5 or 10" list · "then tap **Done**" · "Your buddy shows … in the star message after a tick and on the reward sheets" · "Tap **Yay!** to close it".
- habits-what: "or drinking water" · "Every habit is one of three kinds" (merged into the next sentence).
- habits-create: "**Some days** starts with only today on." · "It then reads "Every 2 weeks · Tue"." · "Removing a person asks first: their ticks are deleted."
- habits-rewards: the intro "Spend stars from habits and chores on rewards, like a cinema trip." · "(one person)" / "(family)" after the price labels · "at once" after "asking spends them".
- habits-chores: "Or tap **No chores yet — add one**." (its picture stays) · the turn rule "(one a day; weekly for **A few times a week**)" · "An admin can tick for a child without a login" (habits-tick still says it) · "(keeps its history)" / "(removes every tick)" · "like the dishes".
- habits-tick: the intro "Tick a habit the moment you've done it." · "You can change the last 7 days" (only true on a tablet now).
- family-roles: "like a teen with a phone" · "(until answered)".
- anywhere-wall-tick: "It's the only way to take a tick back here" (no longer true) · "Rewards sit under each person's habits" · "Tap your face."
- account-preferences: "Your family keeps their own." · "one of daili's languages" → "a language".

## Facts left out (true in the code, no room) or not confirmed
- **Left out because of the word cap:**
  - The game look is ON by default for everyone.
  - The buddy's speech bubble ("2 more to the party!", "Let's go!", "Rest day!") and tap-jump.
  - A parent sees the animals greyed for a child with a login ("{name} picks the buddy").
  - The party closes with a tap anywhere, **Yay!**, or by itself after 8 s.
  - Game sounds are quiet on silent (the app's own **Game sounds** hint says so).
  - Clips are kept for the current and the previous buddy only.
  - The one-line "Today's star limit is reached" message.
  - api 092: when a yes leaves too few stars for the child's other asks, those get "Not now" automatically.
  - The parent's **Stars** button on the web habit dialog.
  - On the board: "N of M done" and the speech bubble.
  - Chores can't be ticked on the wall board.
  - The Archived screen can't delete.
  - Bringing a habit back counts toward the 50-habit / 30-chore limits.
- **Not confirmed, so left out:** whether a habit's streak breaks over its archived days. The server recomputes streaks from ticks, so it likely does, but I could not prove it.

## Counts per language (body; w = words, c = characters; limits 210 w / ja ko 600 c / zh 450 c / th 900 c)
The check script printed these for the new article. All other files are under their caps; the largest are fr stars 198 w, el preferences 187 w, th preferences 623 c and ja stars 497 c.

| loc | archived | | loc | archived | | loc | archived |
|---|---|---|---|---|---|---|---|
| en | 133w | | es | 127w | | bg | 122w |
| de | 127w | | pt | 131w | | ja | 353c |
| nl | 140w | | pl | 111w | | ko | 272c |
| sv | 132w | | cs | 118w | | zh-Hans | 221c |
| da | 137w | | sk | 123w | | zh-Hant | 224c |
| nb | 130w | | ro | 124w | | th | 424c |
| fi | 103w | | tr | 113w | | id | 117w |
| fr | 132w | | el | 135w | | | |
| it | 114w | | uk | 112w | | | |

## Verification
- **`npm run check:help`:** `help OK · 129 article(s)` in all 25 languages, `100 app routes checked`. There is no "older than English" warning.
- **`npm run build`:** exit 0. `build OK · 3759 pages`, `detector OK`, `help search OK`. Every `dist/help/<loc>.json` has 129 articles.
- **Build proof** (`LIVE_APP_VERSION` is 1.17.0):
  - No page exists for the new article: 0 paths `help/habits/archived` in `dist/`, while the live sibling `help/habits/chores` has 25 pages.
  - No HTML or XML file links to it.
  - Its title appears only in `dist/help/en.json`.
  - All 25 `dist/help/<loc>.json` carry `habits-archived` with `since: 1.18.0` (25/25).
- **ARB spot check:**
  - The check script compared every bold label in all 24 languages against that language's ARB: 0 mismatches.
  - I read 3 by eye: de archived + stars, ja archived, fr chores. They use the ARB words (Archiviert / Zurückholen / Spiel-Look / Bewegte Clips laden; アーカイブ済み / 元に戻す / 自分だけ; Ce mois-ci / Modifier la corvée / Non fait).
- **One translator group (el, uk, bg) used a patch file that was older than the final English.** I forgot to re-make it after the fact-check. I sent that agent back with the final lines. It fixed archived, stars, wall-tick and roles in all three languages and re-ran the check (all clean). The other 21 languages had worked from the final files on disk.

## Pictures owed (for the help-shots run after the store builds)
- `habits-what`: shows "the bunny by Today". With the game look on by default, the big buddy now stands by **+**.
- `habits-buddy`: the picker now has the **Game look** card on top, the **Done** button and the **Load moving clips** row.
- `habits-all-done`: shows the game-look-off pop-up. The default is now the full-screen party "All done, {name}!".
- `habits-tick`, `habits-star-toast`: these will show the big buddy when re-made (app 087).
- `habits-streaks`: the phone has no month calendar any more, and the streak is in chips. The alt text still describes the old picture.
- `habits-chore-form`: Take turns now shows a numbered list with ≡ handles.
- `account-preferences`: the Preferences card now has a **Game sounds** row under Vibration. The alt text lists the old rows.
- `family-roles`: member rows now have an email hint under the name.
- Any picture with a switch: switches are now grey when off (app 043).
- `habits-archived`: new, `mediaPending`.

## Notes for Planning Claude (English issues the translators raised, not changed)
- In several habit articles the old lines say "admin" and the new lines say "parent". The words mean the same thing here. A later pass could make them one word.
- In habits-chores, "is taken once done enough that week" reads stiffly. The translators wrote the clearer meaning: it shows as taken for everyone.
- App ARB nits:
  - ro **Bring it back** is "Adu-l înapoi" (masculine), which does not fit a chore.
  - pt `settingsGameSoundsHint` uses "telemóvel" (European) in an otherwise Brazilian file.

## Help impact
Changed: `habits-stars`, `habits-what`, `habits-create`, `habits-rewards`, `habits-chores`, `habits-tick`, `habits-streaks`, `family-roles`, `anywhere-wall-tick`, `account-preferences`. New: `habits-archived` (since 1.18.0, route `/habits/archived`).
