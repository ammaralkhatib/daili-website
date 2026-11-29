# 006 — Help sync 1.18.0 (3 of 5): Home, Today, settings, notifications, widgets, first run + new article "Notifications late or missing on Android"

**Result:** done · **Commit:** `022510bc` docs(help): 1.18 Home, Today, settings, notifications, widgets, first run; new Android notifications article. It has 501 files: 20 articles × 25 languages, plus `help-impact-1-18-0.md`. Pushed to origin/main together with this report. I did NOT run `./deploy.sh`, and `LIVE_APP_VERSION` is still `1.17.0`.
**Step 0:** nothing to commit. No planning docs were pending, no commits were held, and the tree was clean except `static/assets/img/photos/`. That folder is another chat's work, so I left it out, as in runs 001–005. During the run Planning Claude added `claude-prompts/2026-11-29/009-help-privacy-habits-clips-auto-wifi.md` (untracked). I left it out of my commit; the next run's step 0 commits it.

## What I did
- **Facts:** 4 fact-finding sub-agents read the app (HEAD `932c9dbc`), the api and the web, one each for: Home/first run, Today/read aloud/weather, settings/account/delete, and notifications/widgets/tablet. I wrote the English from their answers and checked the ARB keys myself.
- **Fact-check:** one fresh sub-agent then checked the English diff and found 15 problems. I fixed all of them before translating (see Decisions).
- **Translation:** 8 translators (3 languages each) updated the 24 translations. They worked from a brief, a label lookup (ARB + Android widget strings) and a check script (the guard for one language, `translatedFrom`, length, and "every bold label is an app value").
- **Every sub-agent used Opus 5.5, and all had finished before I committed.**
- **Part 006** of `help-impact-1-18-0.md` is ticked: 47 headings, none left `[ ]`.

## Per article (English, short)
- **start-home** (150 words):
  - Tap **+** = a new event. Press and hold it = **Calendar**, **Shopping**, **To-dos**, **Meal plan**, **Note** or, with a budget, **Expense**.
  - New line: "Notifications off or email not verified? After your first day, a card says so. X hides it for 30 days."
  - Week card: "Tap the events for the whole week, or the days for the calendar." The swipe line now says "In the open week".
  - The header names "the Today calendar icon" (no bold, it has no word on it).
  - The summary changed, and the keyword "quick add" was added.
- **budget-add** (148): "On Home, tap **+** on the Budget tile, or press and hold the round **+** → **Expense**."
- **start-edit-home** (149): **Tile size** next to **Done** (**Large** / **Medium** / **Small**), and at the top of Settings → **Home screen**. The summary and keywords changed.
- **start-today** (148), rewritten for the phone sheet:
  - On a phone it opens as a sheet over Home, by itself once a day, or with the calendar icon.
  - The timed part comes first, then **Any time today**: **Birthdays**, **To-dos**, **Habits**, **Shopping**. You tick to-dos and habits there, and most rows open with a tap.
  - To close it: swipe down, tap Home above it, or tap X.
  - The weather line opens **Weather** when a place is set and **Weather on Today** is on.
  - New setting: **Show Today when I open Daili** (**Once a day** / **Every time** / **Never**).
  - "On a tablet, Today is a full screen with the weather card and **Meals today**."
- **start-read-aloud** (150): "… meals, and how many birthdays there are, without names."
- **start-weather** (150):
  - Weather is set up from Home (the weather at the top, or the **Weather** tile), not from Today.
  - "On **Today**, the weather line opens it too."
  - To hide it: **⋯** → **Hide weather on Today** (the Weather screen's menu), or **Weather on Today** in Settings.
  - The calendar day sheet shows the weather "hour by hour".
- **account-preferences** (150):
  - **Minute steps** (**1 minute** / **5 minutes**; a saved 10:07 stays).
  - **Time picker** (**Wheel** / **Clock**), and "The cog on the time wheel changes these too".
  - **Show Today when I open Daili** (phone).
  - "Weather on Today: the weather on Today".
  - The summary and keywords changed.
- **account-feedback** (111): with no mail app, daili shows support@daili.app with **Copy address** and **Share**.
- **account-download-data** (137):
  - New step 3: pick what we send, with everything ticked at first, then tap **Send to my email**.
  - New paragraph: one ZIP with a calendar file, tables and text files, plus data.json. Links to photos and files work for 24 hours.
  - The note now names **Documents** and **Photos**, so they don't get mixed up with "Photos and files" in the export.
- **account-delete** (145): step 3 reads "Pick a reason if you like, and add a note." The note now starts "Deleted in the app?" (#248).
- **cycle-privacy** (150), **vault-where** (150): "Deleting your account **in the app** …" (#248).
- **anywhere-widgets** (150): **Quick add** has "4 buttons you choose". New line: "Offline, to-do and shopping ticks stay and are sent later."
- **anywhere-widgets-settings** (149):
  - "Every home-screen widget has settings." (Quick add now has them too.)
  - New paragraphs: "On the big **Calendar** widget, switch off **Show the week** for more events." and "**Quick add**: **Button 1** to **Button 4**, each **Event**, **To-do**, **Item**, **Note**, **Habit** or **Meal**."
- **anywhere-tablet** (147): "**Cmd/Ctrl+Enter**: save, in most forms." You can drag "events, lists and meals" with a mouse.
- **family-invite** (149): "Share the 6-digit code under **Share this code**, show the QR code, or tap **Share link**." Email invites are under **Send by email instead**.
- **notifications-turn-on** (121), new note: "daili also asks by itself on your first day, right after the welcome steps, and when you save something with a reminder."
- **notifications-help** (141): new line "Phone without Google services? daili plans event and to-do reminders on the phone itself. What others change shows up when you open daili." `related` gains `notifications-android`.
- **notifications-tips** (150): rewritten for the opt-in rules (before → after below).

## New article, word for word
**notifications-android**, "Notifications late or missing on Android" (147 words)
> summary: Android can hold daili back to save battery. Here's what to check, also on phones without Google services.
> keywords: android, late, delayed, missing, battery, battery saver, background, samsung, xiaomi, huawei, no google, push
> routes: /settings/notifications · tryIt: /settings/notifications · since: 1.18.0 · order: 3 (after "Not getting notifications?") · mediaPending: text-only article, no screen to show · related: notifications-help, notifications-turn-on, notifications-choose

Many Android phones stop apps in the background to save battery. Then notifications come late, or not at all.

1. In daili, check **Settings** → **Notifications**.
2. Open your phone's settings, then its list of apps, then daili.
3. Open its battery setting and let daili run without limits. The names differ per phone.
4. On Xiaomi, Huawei or OnePlus, also allow autostart. On Samsung, add daili to the never sleeping apps.

**No Google services on your phone?** Then daili plans your event and to-do reminders on the phone itself, up to 14 days ahead. They come even when daili is closed and after a restart, but can be a few minutes late.

Birthday, habit and bill reminders, the daily summary and family changes need Google. What others change shows up when you open daili.

> Note: daili updates these reminders when you open it, and about every 3 hours in the background.

Links to it come from `notifications-help` (`related`). The site leaves out links to articles that are not live yet, so nothing shows before 1.18.

## Tips article (notifications-tips): before → after
**Before:**
> A tip is one short notification about a daili feature you haven't used yet. Tap it to go there.
> Tips come at most once a day and twice a week, and only when you haven't opened daili for a day or two. They come in the early evening, never during your quiet hours.
> 1. Open **Settings** and tap **Notifications**. 2. Switch off **Tips & suggestions**. It's the last switch, above **Email**.
> On app.daili.app, the same switch is in the notification settings, in its own group.
> Note: The tip cards inside the app are separate. **Show tips** in **Settings** turns them off.

**After:**
> A tip is a short notification about a daili feature you haven't used yet. Tap it to go there. Tips come only if you say yes.
> daili asks you: **Get short tips about Daili?** Tap **Yes** or **No thanks**. It asks adults only, and only when notifications are on.
> Tips come at most once a day and twice a week, and only when you haven't opened daili for a day or two. They come in the early evening, never in quiet hours.
> 1. Open **Settings** and tap **Notifications**. 2. Switch **Tips & suggestions** on or off. It's the last switch, above **Email**. It starts off; switching it on is a yes too. 3. Or press and hold a tip. iPhone: tap **Turn off tips**. Android: turn off **Tips & suggestions**.
> On app.daili.app, it's in the notification settings too.
> Note: (unchanged)

The new text promises less than the old one: tips come only after a yes. It does not call tips new and does not say when they start. The server switch `nudges_enabled` is still OFF, so no tip is sent until the owner runs `nudges:toggle`. The Android channel name comes from `settingsNotifyTips`, so "turn off **Tips & suggestions**" matches in every language.

## Decisions
- **The new first run is not in the app at HEAD.** `bf975bf3` put back the 1.17.0 first run, and the new flow is parked on tag `onboarding-flow-parked-2026-11-28`. The feature picker ("What do you want to use Daili for?") is still shown, so start-features, start-create-family and start-join stay as they are. Reports 2026-11-28/005 and 006 are marked `[-]`. Two things from that work ARE in HEAD: the first-run notification ask (`a19e00f2`) and the Home reminder card (`59e680e5`). Both are now in the help.
- **The Today sheet is written as it is at HEAD** (the help-impact rules say so). `TODAY_SHEET` defaults to on (`lib/core/flags.dart:32-42`), but its comment says the 1.18 release chat decides whether it ships on (see Owner items).
- **#248:** when you delete in the app, `_afterDeleted` erases `vault/u<id>/`, which holds Cycle, Documents and Photos. When the account is deleted on the web, the phone gets a 401 and runs `SessionCleanup`, which never touches the vault. So the data stays on the phone and comes back if the account is restored. The three lines now say "in the app".
- **Fact-check fixes (15):**
  1. **Expense** shows only with a budget.
  2. "Today" in the Home header is an icon, so it is not bold.
  3. The swipes work only in the open week.
  4. Today opens by itself only on a phone, once a day.
  5. "Most rows open with a tap": holiday rows can't be tapped.
  6. The weather line needs a place set.
  7. **Show Today when I open Daili** shows on phones only.
  8. Cycle and Focus reminders work without Google, so the new article no longer says "Other notifications need Google".
  9. Samsung has no autostart setting; it has "never sleeping apps".
  10. The keyword "microg" is dropped: a microG phone that gets a push token gets normal pushes.
  11. The delete note field is always there.
  12. "daili asks once" became "daili asks you": the question comes back once if you swipe it away.
  13. **Show the week** is only on the big Calendar widget.
  14. The today.md image alt describes the old card (picture owed).
  15. The weather.md alt is old too (picture owed).
- **Time wheel "i" → cog:** no help article named the time wheel's "i" or "Go to setting". I found none in any language, by English text or by each language's `settingInfoGoToSetting` value. The cog is now in account-preferences. The "i" next to the weather on the tablet Today card and in Read aloud stays and is not described.
- **Calendar day sheet:** start-weather is in this part, so I fixed its "weather top right" sentence ("hour by hour"). The "Now" chip and the birthdays cake are left for 007.
- **One small extra in it start-home:** in Italian, Expense and Shopping are both "Spesa". The translator added "(una spesa del bilancio)" after the Expense one so readers can tell them apart.
- **fr tips:** the app label has a no-break space before "?". The editor wrote a normal space, so I put the app's exact character back.
- **No CHANGELOG line:** this is help text only, the same as 004 and 005.

## Sentences cut for the word cap
- start-home: "with start and end times" → "with times" · "Nothing left today? It shows the next one." · "Linked and phone calendars count too." · "with a live fact like tonight's dinner" · "quick" (summary) · "at the bottom right" (the +) · "On the right:"
- start-edit-home: "You can change which tiles Home shows, and in which order." · "The features you picked after you created or joined your first family" → "Your first family's feature picks"
- start-today: "between the weather and the bell" · "Pull down to refresh it" (not on a phone any more) · the **Tonight** / **Recipe** / 3 meal ideas / **Plan the week** lines (phone sheet has none; tablet only)
- start-weather: "The **Weather** tile says when rain is coming."
- account-preferences: "Tap your picture at the top of Home to open" · "to follow your phone" (×2) · "Off? daili asks again next time." · "(18+)" · "follows your phone's region, or pick" · "or deleted" (vibration) · "comes in the language daili uses" → "use daili's language"
- account-delete: "Picked **I want to start over**? Create a new family or group instead." (the app shows its own hint)
- anywhere-widgets: "with a countdown" · "even narrow, tall ones on Android"
- anywhere-widgets-settings: "except **Quick add**" (now false) · "(Android: first row)" · "follows the family open in daili, or pick one family to always show" → "follows daili, or pick one family" · "If the widget says **Tap to load**, tap it." · "Older Android shows the settings once" → "Older Android: when you add it."
- family-invite: "Each code works for one person." (moved into the note) · "tap **Verify email** there"
- cycle-privacy: "the" in "stops the reminders" · "More in the privacy policy on daili.app" → "More in our privacy policy"
- vault-where: "from this phone straight away" → "right away"
- notifications-tips: "one" → "a" · "the same switch … in its own group" → "it's in the notification settings too" · "your" (quiet hours)

## Facts left out (true in the code, no room) or not confirmed
- **Left out because of the word cap:**
  - The pinned week card (pin, "Open calendar ›", ‹ › arrows) and the drag-the-arrow Home sheet.
  - "Every time" means a cold start or a return after 30 minutes.
  - Today doesn't open by itself in the first session, or when it was already opened that day.
  - Today's "{n} earlier today" fold, the "Now" line and the "Add for today" +.
  - The Home email card's buttons (**Change email address**, **Resend**).
  - The delete page's tips and follow-up choices (chips, "How to invite your family", the family-didn't-join reasons).
  - Help's "Write to us" uses the same no-mail sheet, but without the version block.
  - Without Google push, at most 50 reminders are planned.
  - The background refresh needs network and a battery that isn't low.
  - On iOS 15–16 the Calendar widget has no "Show the week" setting (only auto-hide).
  - The Quick add Meal button opens the meal plan's add sheet for today.
  - The web Tips switch is not hidden for non-adults.
- **Not confirmed, so left out:**
  - The exact battery menu names per phone brand. They are general Android knowledge, not daili code, so the article says "The names differ per phone".
  - Whether "Speak my reminders" also speaks the reminders planned on the phone without Google.

## What the terms page would need (#248, not touched)
`legal/terms.en.html:38` says: "You can stop using Daili and delete your account at any time in the app (Settings → Profile → Delete account)." It would need:
- the web path: on app.daili.app, the name card → **Profile & settings** → **Account** → **Delete account**;
- maybe one line that data kept only on the phone (Cycle, Documents, Photos) is erased right away only when you delete in the app. After a web delete it stays on that phone until you delete the app. Ammar reviews; legal pages are a separate prompt.

## Counts per language
Body sizes the check script printed for the new article (limits 210 w / ja ko 600 c / zh 450 c / th 900 c). All other files are under their caps; fr `account/preferences.md` was at 210 and its translator shortened one sentence.

| loc | android | | loc | android | | loc | android |
|---|---|---|---|---|---|---|---|
| en | 147w | | es | 165w | | bg | 153w |
| de | 161w | | pt | 172w | | ja | 473c |
| nl | 161w | | pl | 149w | | ko | 378c |
| sv | 148w | | cs | 134w | | zh-Hans | 331c |
| da | 152w | | sk | 133w | | zh-Hant | 341c |
| nb | 151w | | ro | 150w | | th | 620c |
| fi | 124w | | tr | 131w | | id | 142w |
| fr | 169w | | el | 168w | | | |
| it | 155w | | uk | 137w | | | |

## Verification
- **`npm run check:help`:** `help OK · 130 article(s)` in all 25 languages, `100 app routes checked`. There is no "older than English" warning.
- **`npm run build`:** exit 0. `build OK · 3759 pages`, `detector OK`, `help search OK`. The "54 warning(s)" list is the standing `mediaPending` list.
- **Build proof** (`LIVE_APP_VERSION` is 1.17.0):
  - 0 files in `dist/` have `notifications-android` or `notifications/android` in their path, while the live sibling `notifications/help` has 25 pages.
  - No HTML or XML file links to it, and its title appears only in `dist/help/en.json`.
  - All 25 `dist/help/<loc>.json` carry `notifications-android` with `since: 1.18.0` (25/25).
- **Greps over all 25 languages × 20 files:**
  - 0 files with "free" + "forever".
  - 0 "Go to setting", and 0 of any language's `settingInfoGoToSetting` value next to a time wheel. The 5 raw hits are ordinary words: "before setup" in uk, "open settings" in id and ja.
  - 0 missing spaces after a sentence.
- **ARB check:**
  - The check script compared every bold label in all 24 languages with that language's ARB or Android widget strings: 0 real mismatches.
  - The only flags are new bold *emphasis* that is not a label, as the brief asked: the vault-where step 4 sentence in all 24 languages, and el's "**…Google;**", because Greek writes "?" as ";".
  - I read 5 by eye: de start-today, ja notifications-tips, el notifications-android, fr widgets-settings and pl account-preferences. They use the app words, for example Irgendwann heute / Heute zeigen, wenn ich Daili öffne; ヒントとおすすめ / ヒントをオフにする; Afficher la semaine / Bouton 1; Krok minut / Wybór godziny.

## Pictures owed (for the help-shots run after the store builds)
- `start-today`: shows the old Today page with the big weather card (alt "The weather card at the top is circled"). On a phone it is now the sheet with a weather line (the phone highlight `help.today.weatherCard` no longer exists, app 082).
- `calendar-day-weather` (used in start-weather): shows the weather "top right (16° / 7°)". The day sheet now has an hours strip with a "Now" chip.
- `account-preferences`: the Preferences card now has Minute steps, Time picker, Home screen, Read aloud and Show Today rows. The alt lists the old rows.
- `start-edit-home`: the size switch next to Done is new (no white frame, the chosen size is green).
- `start-home`: the Small tiles spacing, and the week card if pinned.
- `start-sign-in`, `start-register`: the wordmark has no dot any more.
- `start-create-family`, `start-join`: both screens have a family picture and an intro line now.
- `family-invite`: shows the Family screen (still true). The invite screen itself shows code and QR together.
- Any picture with a switch: OFF is grey now.
- `notifications-android`: new, `mediaPending` (text only).

## Owner items
- **Today sheet ships on?** `TODAY_SHEET` is on at HEAD, and the help now describes the sheet. If the release chat turns it off, start-today, start-weather and account-preferences need the old wording back before deploy.
- **App wiring gap (not a help fix):** the no-Google note's **Learn more** on Settings → Notifications opens `notifications-help`, not the new `notifications-android`. notifications-help links to the new article via `related`, so a user is one tap away. An app prompt could point it at the new article.
- **Deploy** only after the store release (#496), as the prompt says.

## Notes for Planning Claude (English issues the translators raised, not changed)
- start-weather "**⋯** → **Hide weather on Today** here": "here" means the Weather screen. Some translators moved "here" before the arrow to make that clear.
- notifications-tips: the title still says "how to stop them", while the summary now says "on or off".
- account-preferences "The cog on the time wheel": in ro and id "cog" and **Wheel** look alike, so they wrote "the settings icon on the time picker".
- notifications-android "up to 14 days ahead" can be misread as "14 days early"; translators wrote "for the next 14 days".

## Help impact
Changed: `start-home`, `start-edit-home`, `start-today`, `start-read-aloud`, `start-weather`, `account-preferences`, `account-feedback`, `account-download-data`, `account-delete`, `anywhere-widgets`, `anywhere-widgets-settings`, `anywhere-tablet`, `family-invite`, `budget-add`, `cycle-privacy`, `vault-where`, `notifications-tips`, `notifications-turn-on`, `notifications-help`. New: `notifications-android` (since 1.18.0, route `/settings/notifications`).
