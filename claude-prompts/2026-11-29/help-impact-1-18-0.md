# Help impact for 1.18.0 — everything the help sync must check

Written by Planning Claude (sub chat 10.10) on 2026-11-29. Input for the website prompts
`claude-prompts/2026-11-29/004` … `008` (this folder). Help PICTURES are not part of this sync: they come
after the store builds (the help-shots runner). Where a picture is now wrong, only note it (section "Pictures owed"
in your report) — never take or change a picture file.

## How this file was made

- Every report ADDED in `familyplanner-app`, `familyplanner-api` and `daili-web` (`claude-reports/**`) after the
  app tag `v1.17.0+25` (2026-11-16 14:24): app 200, api 116, web 46 reports.
- Its `## Help impact` part was read. "none" parts were dropped (app 97, api 102, web 16) — except the ones with a
  useful hint, listed in each prompt's part under "Hints from 'none' parts". One api report has no part
  (`2026-11-24/007-outlook-probe-OUTPUT.md`, a raw probe output — nothing for help).
- 146 parts with real help lines are left (app 103, api 13, web 30). Each one sits in EXACTLY ONE prompt's part
  below (a script checked: none twice, none missing). A part that touches another prompt's area says so; then the
  other prompt reads that line too.
- On top: the list items from release pre-check § 4 (`#47 #335 #298 #284 #257 #188 #248 #139 #156 #143 #446
  #438 #465 #492 #497 #490`), each in its prompt's part. #47 is long; only its current note is copied.

## Rules for the executor (every prompt)

- **Tick each `#### [ ]` heading** of YOUR part when you handled it: `[x] done` (you changed a help text),
  `[=] already true` (the help already says it, or a website run since the tag already did it — name the commit),
  `[-] skipped: <why>` (not true in 1.18, hidden feature, picture only, …). Write the mark into this file and
  commit the file with your prompt's commit. Prompt 008 checks that no `[ ]` is left anywhere.
- A report line is a HINT, not the truth. The truth is the app code at HEAD (`../familyplanner-app`, words from
  `lib/l10n/app_<arb>.arb`) and the web code (`../daili-web`). Later reports can change what an earlier one said
  (example: Move was renamed "Exercise" on 2026-11-26/070; the time wheel "i" became a cog in 2026-11-26/043).
- **Already done since the tag — do NOT redo** (website commits): `e22b4968` (six articles opened with
  `since: 1.18.0`, two-way Google only, Outlook split into a hidden article, the Private-event line, the Paprika
  photos line) · `0535fe01` meal times article · `57496cea` shift plan article · `8f80fac6` steps article ·
  `393b8810` cook with · `9138ad23` Google colours · `d168c3d0` recipe file import · `61b61fc2` ChatGPT ·
  `f5fc118f` Plus 50 AI actions · `1f391e93` delete on the web · `1329b326` download your data · `73e6af54` Cycle
  tile · `6a8ee574` checklist three rows · `26822697` /habits/archived pending + account-preferences picture ·
  `3717a6af` iCloud hidden article · `64b88951` TikTok hidden article. Read their reports in
  `claude-reports/2026-11-2*/` when a line looks done.
- **Switch states for 1.18.0 (what may be written as "you can"):**
  ON / ships: Exercise (all person demos + 3 music loops live), Focus timer + Focus on the Dynamic Island / lock
  screen, buddy moving clips on Habits, read aloud without names, TikTok recipes, event island, Today sheet (write it as the app code at HEAD does it),
  Google two-way, up to 3 Google + 3 Outlook accounts (connect = read only), Tips QUESTION code (tips themselves stay
  OFF until both stores — see prompt 006).
  OFF / stays hidden (`since: 99.0.0`, no `related:` link to them, no "you can" anywhere): Vault 2 sharing
  (`vault-sharing`), Outlook two-way (`calendar-two-way-outlook`), Apple Calendar / iCloud (`calendar-connect-icloud`).
- **Never write:** free forever, Minzi, Siri on the watch, Outlook two-way as usable, Vault sharing, iCloud as usable.
- The name is **Exercise**, never "Move", in every help text (the app renamed it; routes stay `/move…`).

---

## Part 004 — NEW articles: Exercise and Focus timer

### List items

#### [x] #156 New article Exercise (list title says "Move") — done: new habits-exercise (004)
Until it exists the Help button on the Exercise screens opens the Help home. Cover: routines and levels; session
buttons (Pause, Back, Skip, +10 s, X); sounds (beeps, voice, music); week goal and statistics; videos and mobile
data; offline (pictures); the safety note. Source: app report 2026-11-19/012 "Help impact". `help/routes-allowlist.json`
has `/move`, `/move/routine/:key`, `/move/session`, `/move/statistics` under "pending" — remove them in the SAME
commit that adds this article, or the build goes red.

#### [x] #143 New article Focus timer — done: new habits-focus (004)
New screen `/focus` and Home tile Focus. Cover: start, pause, breaks, minutes and rounds (the Timer sheet), the
sound, keep the screen on, the buddy and its video, offline. The onboarding picker has a Focus card. Switch
"Start breaks and rounds by itself" in the Timer sheet: OFF (default) waits for a tap after each end; ON starts the
break and the next round alone, with a notice for each end; the last round always waits in Well done, the long break
is always a tap. Remove `/focus` from "pending" in the same commit.

#### [x] #497 Focus on the Dynamic Island and lock screen (app 2026-11-29/011) — done: in habits-focus (004)
The timer also shows on the Dynamic Island and the lock screen (iOS 16.1+): buddy head, time, round circle, one
button on iOS 17 (Pause / Resume / Start break / Next round); off switch "Lock screen & Dynamic Island" in the timer
settings. Goes into the Focus article.

#### [x] #446 (Focus part) change the buddy in the Focus settings; "Loading your buddy…" shows a spinner (app 2026-11-26/043, its other lines are in part 005) — done: Buddy row in Timer settings is in habits-focus; the "Loading your buddy…" spinner left out (word cap)

### Hints from "none" parts

#### [x] app 2026-11-19/013 — a routine counts when at least half of it was done; Exercise opens full screen — done: half rule in habits-exercise; full screen needs no help line
#### [x] app 2026-11-26/070 — the feature is called "Exercise" everywhere (no "Move") — done: the name is Exercise in all 25 languages

### Report parts

#### [x] app `claude-reports/claude-reports/2026-11-18/008-focus-timer-screen.md` — done: habits-focus

new screen `/focus` (the article comes with 010's list).

#### [x] app `claude-reports/claude-reports/2026-11-18/010-focus-home-tile-texts-tests.md` — done: habits-focus; the onboarding Focus card is covered by start-features (now links to it)

New screen `/focus` and a new Home tile "Focus". A new article **"Focus timer"** is needed: start,
pause, breaks, the minutes and rounds (the Timer sheet), the sound, keeping the screen on, the
buddy and its video, and offline. The onboarding picker has a new Focus card.

#### [x] app `claude-reports/claude-reports/2026-11-19/001-focus-auto-start-switch.md` — done: habits-focus

`focus-timer` (the coming "Focus timer" article): it must name the switch "Start breaks and rounds by
itself" in the Timer sheet. OFF (the default) waits for a tap after each end. ON starts the break and
the next round by themselves, and the phone gets a notice for each end. The last round always waits
in "Well done!", and the long break is always a tap.

#### [x] app `claude-reports/claude-reports/2026-11-19/012-move-videos-tile-counts.md` — done: habits-exercise

New screens `/move`, `/move/routine/:key`, `/move/session` and `/move/statistics`, plus the new Home
tile "Move".

A new Help article "Move" is needed. It should cover:
- routines and levels;
- the session buttons (Pause, Back, Skip, +10 s, X);
- sounds (beeps, voice, music);
- the week goal and statistics;
- videos and mobile data;
- offline (pictures);
- the safety note.

Until then, the Help button on these routes falls back to the Help home (a test checks it).

#### [x] app `claude-reports/claude-reports/2026-11-19/015-move-show-me-how-sheet.md` — done: habits-exercise (Show me how, AI demo, sloth pictures offline)

Help article "Move" (list item 156): must explain "Show me how" — the button in the session
(open at the start of a step, then a small round button), the sheet with 3 steps and "Take
care", the demo video made with AI (marked "Demo"), and the sloth card "Demo video not loaded
right now" when no video is on the phone (offline, mobile data "Not now", still loading).

#### [x] app `claude-reports/claude-reports/2026-11-22/009-focus-live-activity.md` — done: gate open since app f2bf8901; in habits-focus

later, with #249. When the gate opens, Focus help gets one line about the island and the off switch.

#### [x] app `claude-reports/claude-reports/2026-11-22/010-focus-live-activity-button.md` — done: habits-focus

later, with #249. When the gate opens, Focus help gets one line about the island, its button and the
off switch.

#### [x] app `claude-reports/claude-reports/2026-11-27/084-move-cards-exercise-flip.md` — done: habits-exercise; new card look = picture only; "tap an exercise row for a demo" left out (word cap)

`exercise (Move) help: routine cards look new; tap an exercise row to see a demo`

#### [x] app `claude-reports/claude-reports/2026-11-27/085-move-session-cheer-next-up-early-end.md` — done: habits-exercise (cheer, Next up, Good start!)

exercise (Move) help: cheer after each exercise; next exercise shown during rest; end screen when stopping early

#### [x] app `claude-reports/claude-reports/2026-11-29/011-focus-island-new-heads-on.md` — done: habits-focus

focus-timer: new — the timer also shows on the iPhone's Dynamic Island and lock screen; switch
"Lock screen & Dynamic Island" in the timer settings

---

## Part 005 — Habits, chores, rewards, buddy, family roles, wall (+ NEW article Archived habits)

### List items

#### [x] #139 Habits game texts — done (005): habits-stars (Game look switch, buddy by +, party), account-preferences (Game sounds row), anywhere-wall-tick (buddy, party, sound button on the board); bubble, "N of M done" and "quiet on silent" left out (word cap)
habits-stars: Game look switch in the buddy sheet · habits-what: buddy next to +, bubble, party, sounds quiet on
silent · settings: Game sounds row · wall-display (web): buddy, N of M done, party, Sound button. From app 004–006
(2026-11-18) and web 001 (2026-11-18).

#### [x] #47 (habits part) habits-new / habits-create, habits-rewards, family-roles, habits-chores — done (005): habits-rewards, habits-create, habits-what, habits-chores, habits-stars (5-a-day), family-roles (email hint), anywhere-wall-tick; web: rewards + chores on the web
- Rewards: only a parent makes, changes or deletes a reward for ONE person (also one a child wants for himself);
  children make family rewards and still ask for their own star rewards; a parent's yes works only while the child
  still has the stars; deleting a reward never gives spent stars back.
- Habits: a child's habit is worth 1 star, only a parent changes it (star button at the top of the habit's page);
  "Together" is offered to parents only.
- habits-chores: a parent can tap a child's finished chore to mark it as not done (asks first; the stars go back).
  A weekly "first one gets it" chore can be done only as often as it is due each week; after that it looks taken for
  everyone until the next week. Habits earn stars for at most 5 ticks a day; a 6th tick still counts but earns no
  star, and the app says so once. Chores have no limit.
- family-roles: each member row has a small email hint under the name.
- WEB: habits-rewards, habits-stars, family-roles, habits-chores on the web; anywhere-wall-tick: under a column a
  non-parent adds only family rewards.
- Check first: the 1.17.0 help commit `40afc548` ("tablets, chores, rewards, buddy, shared notes") may already say
  much of this.

#### [x] #446 (habits part) habits-buddy, habits-chores, NEW habits-archive — done (005): habits-stars (picker, No buddy, just stars); NEW habits-archived + /habits/archived out of "pending"; "starts at 1" needs no help line
habits-buddy: the picker stays open, Done closes it, star circle ("No buddy, just stars") at the end of the grid, a
picked buddy cheers and hops · habits-chores: "A few times a week" starts at 1 · NEW route `/habits/archived`:
write a short article "Archived habits and chores" (bring one back) and remove `/habits/archived` from "pending" in
`help/routes-allowlist.json` in the same commit.

#### [x] #438 (habits part) habit screen, buddy bar, drag sort, turn order — done (005): habits-tick (tick on the habit page, fix a day this week), habits-streaks (chips), habits-what (hold and drag), habits-chores (drag ≡, This month), habits-stars (buddy by +); Habits/Rewards at the bottom already in habits-rewards
From app 2026-11-27/089 "Help impact" (in part 006's list): habit screen shorter + tick on its own screen, buddy
bigger next to +, Habits and Rewards side by side, hold and drag to sort, chores: drag to change who goes first,
chore month view.

#### [x] #490 Buddy moving clips (ON in 1.18.0 — 84 clips are live) — done (005): habits-stars
One line in the buddy article (habits-buddy or habits-what): with the game look on, the buddy picker shows
**Load moving clips** (with the size) — after the download the buddy plays a short clip when you tap it (a random
one of its tap clips), when you tick and at the day's party. Words from `app_en.arb` keys `habitsBuddyClips…`.
The clips need internet once; then they stay on the phone.

### Hints from "none" parts

#### [x] app 2026-11-29/007 — "Your buddy can move: load its clips in the buddy picker." (the help line for #490) — done (005): habits-stars
#### [-] api 2026-11-25/092 — optional, rewards: when you say yes to one ask and the stars no longer cover the child's other asks, those are answered "Not now" by themselves and the stars go back — skipped: optional, and habits-rewards is at the word cap

### Report parts

#### [x] app `claude-reports/claude-reports/2026-11-16/076-reward-ready-to-enjoy.md` — done (005): habits-rewards

`habits-rewards`: after a parent approves a star reward, it waits under "Ready to enjoy" with
**Plan it** and **We did it** (on the parent's and the child's phone). "Later" keeps it there.
Only **We did it** moves it to Enjoyed. The short "Approved" card on "Needs your answer" is gone.

#### [x] app `claude-reports/claude-reports/2026-11-18/002-parents-set-prices-and-stars.md` — done (005): habits-rewards, habits-create, habits-what

- **Rewards / "make a reward"**: a child can now make only FAMILY rewards; rewards for one
  person (also for himself) are made, changed and deleted by a parent. A child still asks for
  his own star rewards.
- **Habits / "stars per habit"**: a child's new habit is worth 1 star and has no Stars row; a
  parent sets it from the habit's page (star button at the top).
- **Habits / "who is it for"**: "Together" is offered only to parents.

#### [x] app `claude-reports/claude-reports/2026-11-18/003-parent-untick-weekly-first-daily-limit.md` — done (005): habits-chores, habits-stars

`habits-chores`: a parent can now tap a child's finished chore to mark it as not done (confirm first; the stars go back). A weekly "first one gets it" chore now looks taken for everyone once its ticks for the week are used up. A child who reaches the daily star limit sees one line that the tick still counts.

#### [x] app `claude-reports/claude-reports/2026-11-18/004-habits-game-look-and-poses.md` — done (005): habits-stars; the greyed "{name} picks the buddy" left out (word cap)

habits-stars: the buddy sheet now has a "Game look" switch at the top. A parent can switch it for anyone, and for a child with a login the parent sees the animals greyed ("{name} picks the buddy").

#### [x] app `claude-reports/claude-reports/2026-11-18/005-habits-game-buddy-next-to-plus.md` — done (005): habits-stars; bubble and tap-jump left out (word cap)

habits-what: with the game look ON, the buddy now sits next to the "+" button (no longer by "Today"), hops when you tick, and says how many are left in a small speech bubble ("2 more to the party!", "Let's go!", "Rest day!"). Tapping it makes it jump. The buddy is changed from the Rewards tab's buddy row.

#### [x] app `claude-reports/claude-reports/2026-11-18/006-habits-game-party-and-sounds.md` — done (005): habits-stars (party), account-preferences (Game sounds)

- habits-what: with the game look ON, finishing every habit for the day opens a big party ("All done, {name}!", confetti, a short tune). It closes with a tap anywhere, with Yay!, or by itself. Ticks make a soft pop and tapping the buddy makes a little "boop". The sounds are quiet when the phone is on silent.
- settings: new row "Game sounds" under Vibration. It turns the Habits game sounds on or off for this phone (ON by default).

#### [x] app `claude-reports/claude-reports/2026-11-26/043-group-a-habits-buddy-focus-switches.md` — done (005): habits-stars (picker); "starts at 1" needs no help line; switch look = pictures only; Focus part done in 004

- `habits-buddy`: the picker stays open, Done closes it, "No buddy" is a star circle at the end of the grid, a picked buddy cheers and hops.
- `focus`: change the buddy in the Focus settings; "Loading your buddy…" shows a spinner.
- `habits-chores`: "A few times a week" starts at 1.
- Switches look different (grey when off) — screenshots in the Help center may be out of date.

#### [x] app `claude-reports/claude-reports/2026-11-26/044-group-a-archived-habits-list.md` — done (005): NEW habits-archived; /habits/archived removed from "pending"

- `new screen /habits/archived`
- `habits-archive: where to find archived habits and bring them back` — at the end of the Habits screen, "Archived (N)", then "Bring it back".
- The website's help check (`daili-website/tools/test-check-help.mjs`, `help/routes-allowlist.json`) reads the app's route list and fails on an app route that has no article and is not in the allow-list. So the help sync must add `/habits/archived` (an article route or an allow-list entry). The website was not edited.

#### [x] app `claude-reports/claude-reports/2026-11-27/086-habit-detail-review.md` — done (005): habits-tick, habits-streaks, habits-chores (This month)

- `habits detail: tick on the habit's screen, no big streak card, year + this week, person switch changes everything`
- `chores: new "This month" card`

#### [x] app `claude-reports/claude-reports/2026-11-27/087-habits-buddy-bar.md` — done (005): habits-stars (buddy by +); "on by default" left out (word cap); pictures owed

`habits-buddy / game look: the buddy is bigger and stands next to "+"; game look is on by default for everyone`.
Also: the Help pictures that use `myBuddy` (`habits-what`, `habits-tick`, `habits-star-toast`,
`habits-all-done` in `tool/help-shots.json`) will now show the big buddy and the party screen
(Lena's game look is ON now) when they are next re-made.

#### [x] app `claude-reports/claude-reports/2026-11-27/088-habits-drag-sort-turn-order.md` — done (005): habits-what, habits-chores

- habits: hold a card and drag it to sort (all views)
- chores form: numbered turn order with a drag handle

#### [x] api `claude-reports/claude-reports/2026-11-18/001-parents-set-prices-and-stars.md` — done (005): habits-rewards, habits-create

The help article ids live outside this repo and I could not find them, so here they are by topic:
- **Rewards / "make a reward"**: only a parent can now make, change or delete a reward for one
  person, also when a child wants one for himself. Children still make family rewards and ask
  for their own star rewards. Any line saying "make a reward for yourself" is now wrong.
- **Star rewards / asking and approving**: a parent's "yes" works only while the child still
  has enough stars. Deleting a reward does not give spent stars back.
- **Habits / "stars per habit"**: a habit a child makes is worth 1 star, and only a parent can
  change that. A parent can change the stars of a child's habit, and nothing else on it.

#### [x] api `claude-reports/claude-reports/2026-11-18/002-parent-untick-weekly-first-daily-limit.md` — done (005): habits-chores, habits-stars

habits-chores article:
- a parent can mark a child's chore as not done (untick);
- a weekly "first one gets it" chore can be done only as often as it is due each week, and after that it shows as taken;
- once a person has 5 stars from habits in a day, a habit tick still counts but earns no star. Chores are not limited. The app will show one short line about it (app side).

#### [x] api `claude-reports/claude-reports/2026-11-27/081-habits-order-turns-game-look.md` — done (005): habits-chores (turn order); "on by default" left out (word cap)

- habits game look: on by default for everyone
- chores: the turn order can be changed (app)

#### [x] web `claude-reports/claude-reports/2026-11-18/001-board-habits-game-look.md` — done (005): anywhere-wall-tick

wall-display: the Habits tab shows a child's buddy, "N of M done", a bubble and a small party, and the rail has a new Sound on/off button.

#### [x] web `claude-reports/claude-reports/2026-11-20/007-rewards-2-stars-you-spend-parent-question.md` — done (005): habits-rewards (web path); the parent question was already in family-roles

- `habits-rewards`: on the web, person rewards cost stars, ask / yes / not now, Ready to enjoy.
- `habits-stars`: parents set a habit's stars on the web too.
- `family-roles`: the owner is asked once whether a new member is a parent.

#### [x] web `claude-reports/claude-reports/2026-11-20/008-chores-on-the-web.md` — done (005): habits-chores

- `habits-chores`: chores can be seen, ticked and made on the web too.
- Related ids found in `../daili-website/help/`: `habits-chores-empty`, `habits-chore-form`,
  `habits-chore-form-once` (media keys). `habits-stars` and `habits-rewards` are unchanged.

#### [x] web `claude-reports/claude-reports/2026-11-21/004-board-reward-subjects-chores-rings-periwinkle.md` — done (005): anywhere-wall-tick

Help impact: anywhere-wall-tick: "**Reward** under a column adds a new one" — a member who is not
a parent now only adds a reward for the whole family there. A reward for one person is a parent's
job. The article should say that.

#### [-] web `claude-reports/claude-reports/2026-11-26/070-board-person-stripes.md` — skipped: optional line for the wall-display guide page (wall/en.json), outside this prompt

wall-display guide: an event with several people shows one line per person (optional line)

#### [=] web `claude-reports/claude-reports/2026-11-26/071-chores-once-a-week.md` — already true: the help names no start number for "A few times a week"

habits-chores: "A few times a week" starts at 1 (same as the app)

---

## Part 006 — Start, Home, Today, Settings, Notifications, Widgets, Account, Family invite, first run (+ NEW article: notifications late on Android)

### List items

#### [x] #188 Home + and long press — done (006): start-home (tap + = new event, hold = Calendar, Shopping, To-dos, Meal plan, Note, Expense with a budget; summary), budget-add
`help/en/budget/add.md` (~line 25) → "On Home, tap + on the Budget tile, or press and hold the round + → Expense."
`help/en/start/home.md` (~line 19 + summary) → tap + = new event, press and hold + = quick add (Calendar, Shopping,
To-dos, Meal plan, Note, Expense). All 25 languages.

#### [x] #465 First run polish (#462, #473) — done (006): (1) notifications-turn-on note; (2) start-home card line (none in the first day, X hides 30 days); (3) pictures owed; (4) already true (6a8ee574)
(1) notifications-turn-on says "daili also asks by itself a little while after you start" — now it asks once on the
first day, right after the welcome steps. (2) The "Verify your email" box left the welcome screen. Home shows at
most ONE reminder card, never in the account's first 24 hours: the notification card first (same look as the email
card), else "Verify your email"; X hides a card for 30 days; Settings unchanged — one line in start-home if wanted.
(3) Pictures of "Create a family or group" / "Join a family or group" are old — picture only, note it. (4) The
checklist has 3 rows (website `6a8ee574`) — already true.

#### [x] #492 Read aloud never says names — done (006): start-read-aloud ("how many birthdays there are, without names")
start-read-aloud says it reads "… meals and birthdays" → "… meals, and how many birthdays there are today (it never
says names)." notifications-spoken: no change.

#### [x] #446 (start/settings part) — done (006): family-invite (Share this code + QR code on one screen, Send by email instead); home-edit "i" not in any article; time-wheel "i" not in any article (cog line in account-preferences); free pop-up skipped; calendar-day "Now" chip and birthdays cake left for 007; switches = pictures
home-edit (no "i" any more) · home · calendar-day weather "Now" chip (part 007 has calendar) · birthdays cake (part
007) · family-invite: code and QR code together on one screen · onboarding: the "free" pop-up moved after the invite
— **write nothing about "free forever"**, only skip · any article that shows the time-wheel "i": it is now a cog
button in the corner of the wheel, no "Go to setting" · switches: OFF is grey now (pictures only).

#### [x] #438 (start/settings part) — app 2026-11-27/089 "Help impact" below — done (006): start-edit-home (Tile size), start-home (week card tap: events / days, open week swipes), start-today (phone sheet, Any time today groups), account-preferences (Minute steps, Time picker, Show Today, cog); notes/meals/Exercise lines left for 008/004
start-edit-home, start-home, start-today, account-preferences (time picker: wheel or round clock), the week card.
Notes, meals and Exercise lines of that report belong to parts 008 / 004.

#### [x] #47 (start/settings part) — done (006): NEW notifications-android (since 1.18.0); anywhere-widgets (4 buttons, offline ticks); anywhere-widgets-settings (all widgets have settings, Show the week, Button 1–4); account-preferences; account-feedback (Copy address / Share); account-download-data (checklist, ZIP, 24 h); account-delete (note field; Email me once was already in 1f391e93); anywhere-tablet (Cmd/Ctrl+Enter, drag events, lists, meals); Also on silent or vibrate already true; notifications-tips (opt-in rules); sign-in/register = pictures owed
- NEW article: **Notifications late or missing on Android** — battery settings per brand + the steps for phones
  without Google services (microG). True in 1.18: phones without Google services get event and to-do reminders —
  Daili plans them on the phone (app 2026-11-20/013); reminders keep coming even if Daili stays closed, no widget
  needed (app 2026-11-25/091 hint). Keep the brand list short and safe (Samsung, Xiaomi, Huawei, OnePlus at most);
  say "the names differ per phone". No new route → `routes:` may be empty or `/settings/notifications`.
- widgets article: To-dos time span, Habits rows, Quick add: Button 1–4, each Event, To-do, Item, Note, Habit or
  Meal; big Calendar widget "Show the week" (Android long-press → Reconfigure, iPhone Edit Widget; hides by itself
  when events would not fit); ticks made offline are kept.
- account-preferences: Minute steps (1 / 5 minutes; an old time like 10:07 stays); clock dial or wheel.
- Contact / help: with no mail app, Send feedback shows our address to copy or share.
- account (Download my data): verify popup, offer on the Delete page, choose what to export, one ZIP with calendar
  file + tables + text + full data.json, links 24 h (check `1329b326` first).
- account-delete: "Something I need is missing" / "Something didn't work" shows a text field under it; "Email me
  once when this gets better" box (check the legal/help commits `432305ef` `1f391e93` first).
- anywhere-tablet: Cmd+Enter saves, mouse drag.
- notifications-spoken + start-read-aloud: "Also on silent or vibrate" (1.17.0 — check, may be done).
- Tips & suggestions: the article `notifications-tips` exists (live since 1.15.0). With app 1.18.0 tips come only
  after a yes (one question "Get short tips about Daili?" Yes / No thanks, once per account, only when notifications
  are allowed); the switch Settings → Notifications → "Tips & suggestions" is OFF at the start, turning it on is a
  yes too; adults only; at most 2 a week; turn off from a tip (iPhone: press and hold → "Turn off tips"; Android:
  press and hold → "Turn off" for the group "Tips & suggestions"). Update the article to these rules — it promises
  LESS than today, so it is safe while tips stay off. Do not say tips are new.
- start-sign-in / start-register: the name has no dot any more — picture only, note it.

#### [x] #248 (help lines) delete your account also on the web — done (006): cycle-privacy, vault-where, account-delete note now say "in the app" — a web delete leaves Cycle, Documents and Photos on the phone (SessionCleanup never erases the vault); terms page described in the 006 report, not touched
help `cycle/privacy.md` (~26) and `vault/where.md` (~22) say deleting your account removes the data "on this phone".
Check in the app what happens to the phone's own data after a delete on the web; fix the words only if they are
wrong now. The terms page is a LEGAL page — do not touch it; say in the report what it would need (Ammar reviews).

### Hints from "none" parts

#### [x] app 2026-11-25/091 — reminders on phones without Google keep coming even if Daili stays closed; no widget needed (for the new Android article) — done (006): notifications-android ("They come even when daili is closed and after a restart")

### Report parts

#### [-] app `claude-reports/claude-reports/2026-11-16/073-help-pictures-1-17-0.md` — skipped (006): picture ids and alt texts of the 1.17.0 shots, already used by the 1.17.0 sync; no text line for this part

Picture ids for the help sync. Alt texts for the new pictures:
- `habits-reward-answer`: The Rewards tab for a parent. "Needs your answer": Emma asks for Ice cream outing (25 stars), with Not now and Approve. The card is circled.
- `habits-create-stars`: The New habit form. Stars: round buttons 0, 1, 2, 3, 5 and 10, "Worth 1 star each day it is done." The Stars buttons are circled.
- `habits-buddy`: The "Pick your buddy" sheet with twelve animals and "No buddy, just stars".
- `habits-all-done`: The "All done for today!" card with the bunny, "4 done · +2 stars today" and Yay!
- `habits-new-chooser`: "What do you want to add?" with Habit and Chore. Chore is circled.
- `habits-chores`: Emma's Habits page with the Chores section: Do the dishes (Emma's turn today), Take out the trash (first one gets it), Tidy your room. The Chores heading is circled.
- `habits-chores-empty`: The Habits screen with "No chores yet — add one" under Chores. The card is circled.
- `habits-chore-form`: The New chore form for Emma and Noah. "How is it shared?" with Take turns picked and the turn order. The card is circled.
- `habits-chore-form-once`: The New chore form with First one gets it and When: Just once, Day: Today. The When card is circled.
- `family-ask-parent`: Home with the sheet "Marco joined your family — Is Marco a parent?" and the buttons "No, keep as member" and "Yes, make admin".
- `lists-edit-in-list`: Groceries with its ⋯ menu open. Edit is the first row and is circled.
- `lists-add-details-button`: The Household to-do list. In the add bar, the tune button before the arrow is circled.
- `lists-add-details`: The "New task" sheet with Name, Private task, Assignee, Category, Due date and Repeat.
- `notes-others-edit`: "Who can see it" with Whole family picked and "Others can edit" switched on. The switch is circled.
- `notes-edited-by`: The note "Grandma's visit" with the line "Edited by Marco · Today" under the title. The line is circled.
- `calendar-stripes`: Today's day sheet. "Family dinner" has three coloured stripes and three faces. The card is circled.
- `meals-week-shopping`: "Add to shopping list" for this week. Vegetable curry says "Dinner · Wed, Nov 18 · for 8" and its amounts are doubled (2 small pumpkin). The "for 8" line is circled.

Changed pictures on re-shoots:
- `habits-rewards` now shows Emma's page: "19 stars to spend", "Asked — waiting" and **Ask for it** (circled). Before: the family reward card was circled.
- `habits-reward-new` now shows Cinema trip for Emma with **Price in stars** circled.
- `habits-what`, `habits-tick`, `habits-star-toast` now show Lena's bunny (by "Today", in the toast).
- `lists-categories` shows Edit as the menu's first row; `account-profile` shows 15 colours and the app colour switch off.

#### [=] app `claude-reports/claude-reports/2026-11-17/080-small-fixes-template-time-arrow-icon.md` — already true (006): no article says "tap the arrow" (the arrow is only on the pinned Home sheet); the lists icon belongs to 008

- Home help (pinned Home / tile sheet): you can now also drag the arrow, not only tap it. Worth one line if the article says "tap the arrow".
- Lists help ("Add with details"): if it describes or shows the button's icon, it is now an up arrow, not the slider icon.
- Habits templates, event form: no help change (bug fixes only).

#### [x] app `claude-reports/claude-reports/2026-11-20/003-feedback-without-mail-app-and-minute-steps.md` — done (006): account-preferences (Minute steps, 10:07 stays), account-feedback (Copy address / Share)

- `account-preferences`: a new row **Minute steps** (1 minute / 5 minutes) under Time format.
  With 5, every time wheel moves in 5-minute steps. An old time like 10:07 stays as it is.
- `account-feedback`: with no mail app, "Send feedback" (and Help's "Write to us") now opens
  a sheet with our address, **Copy address** and **Share**. Before, there was only a short
  message.

#### [x] app `claude-reports/claude-reports/2026-11-20/006-calendar-widget-show-week.md` — done (006): anywhere-widgets-settings (Show the week on the big Calendar widget)

`widgets-settings`: new setting "Show the week" for the big Calendar widget (Android:
long-press → Reconfigure; iPhone: Edit Widget). On = the week strip (default); off =
more events. With the setting on, a small tall widget hides the strip by itself when
events would not fit.

#### [x] app `claude-reports/claude-reports/2026-11-20/007-quick-add-widget-choose-buttons.md` — done (006): anywhere-widgets (4 buttons you choose), anywhere-widgets-settings (Button 1–4: Event, To-do, Item, Note, Habit, Meal)

`widgets-settings`: the Quick add widget now has a setting (Android: long-press →
Reconfigure; iPhone: Edit Widget). "Button 1" … "Button 4" can each be Event, To-do,
Item, Note, Habit or Meal; the default is Event, To-do, Item, Note. Also `widgets` /
Quick add text: Habit opens a new habit, Meal opens the meal plan with "add a meal"
for today.

#### [x] app `claude-reports/claude-reports/2026-11-20/008-home-plus-opens-new-event.md` — done (006): budget-add uses the hold menu of + (021/007 brought it back as press and hold)

`budget/add`: the line "On Home, tap **+** on the Budget tile, or Quick add → **Expense**." must
lose the Quick add part (only the Budget tile's "+" is left). `calendar/add-event` stays right
("the round **+**").

#### [x] app `claude-reports/claude-reports/2026-11-20/010-home-tile-sizes-picker-settings.md` — done (006): start-edit-home (Tile size next to Done and in Settings → Home screen)

`start/edit-home`: a new "Tile size" control next to Done in edit mode (Large / Medium /
Small), and the same choice at the top of Settings → Home screen.

#### [x] app `claude-reports/claude-reports/2026-11-20/012-offline-widget-ticks-outbox.md` — done (006): anywhere-widgets (offline to-do and shopping ticks are sent later)

`anywhere-widgets` (`daili-website/help/en/anywhere/widgets.md`): it says "Tick off to-dos, shopping and habits
right on the widget" and has no line about ticks without internet. New behaviour to add: without internet, a
to-do or shopping tick stays done on the widget and is sent when you are back online (habits still need internet).

#### [x] app `claude-reports/claude-reports/2026-11-20/013-local-reminders-without-push.md` — done (006): notifications-help (no-Google line, related to the new article) + NEW notifications-android; no microG steps (none in the app)

`notifications-help`: needs a line like "Phone without Google services? Daili plans event
and to-do reminders on the phone; changes others make arrive when you open Daili" (+ the
microG steps if Ammar wants them). There is NO microG article yet — help prompt owed. The
new Settings note links to `notifications-help` (web: `notifications/help`).

#### [x] app `claude-reports/claude-reports/2026-11-20/014-download-my-data-delete-screen-verify-popup.md` — done (006): account-download-data (the verify popup comes only when the email is unverified, after the checklist); the delete page offer was already in account-delete ("Want your data? Download it first.")

account (download data / delete account): "Download my data" asks you to confirm your email first in a popup; the Delete account page offers the download first.

#### [x] app `claude-reports/claude-reports/2026-11-20/022-small-looks-and-tablet-keys.md` — done (006): anywhere-tablet (Cmd/Ctrl+Enter saves in most forms; drag events, lists and meals)

`anywhere-tablet` (hidden until its release). The keyboard and mouse table gets these lines:
- "Cmd/Ctrl+Enter: Save, in every form"
- "Mouse drag: lists, meals (and events in Day/Week view)"

#### [x] app `claude-reports/claude-reports/2026-11-20/023-data-export-checklist.md` — done (006): account-download-data

account (download data): before the export you choose what to send; the mail has one ZIP with friendly files and the full copy.

#### [-] app `claude-reports/claude-reports/2026-11-21/001-wordmark-dot-agenda-today-attach-list-icons.md` — skipped (006): pictures only (start-sign-in, start-register owed); calendar lines say none

- `start/sign-in`: its two pictures (`start-sign-in`, `start-register`, all languages) show "Daili"
  with the dot — the text is still true; the pictures are old after this build.
- `calendar/views`: none for the text (it does not say where Agenda starts); no agenda picture.
- `calendar/add-event`: none — it only says "Attach adds a to-do, a shopping item…"; no picture of
  the attach sheet.

#### [x] app `claude-reports/claude-reports/2026-11-21/007-home-plus-long-press-quick-add.md` — done (006): budget-add, start-home

For the RELEASE help sync (help waits for the release):
- `budget-add`: "On Home, tap **+** on the Budget tile, or Quick add → **Expense**." becomes
  "On Home, tap **+** on the Budget tile, or press and hold the round **+** → **Expense**."
- `start-home` line 19 + summary: tap **+** = new event, press and hold = quick add.

#### [x] app `claude-reports/claude-reports/2026-11-21/008-delete-reason-text-list-icon-guess-member-email.md` — done (006): account-delete ("and add a note"); lists line → 008; family-roles email hint was done in 005

- `account/delete` (daili.app/help, step 3 "Pick a reason if you like"): picking "Something I need is missing" or "Something didn't work" now shows a text field right under it.
- `lists/edit-list` and the lists articles that show the new-list screen: a new list now picks its icon from the name until you pick one yourself (the "tap the icon to change it" line is still true).
- `family/roles` (the Members list picture `family-roles`): each member row now has a small email hint line under the name; the picture is outdated.

#### [=] app `claude-reports/claude-reports/2026-11-22/006-delete-page-comeback-box.md` — already true (006): the Email me once box is in account-delete since 1f391e93; tips/follow-ups not added (word cap)

`account-delete: new box, tips and follow-up choices on the delete page; privacy reason renamed`

#### [-] app `claude-reports/claude-reports/2026-11-23/002-small-fixes-254.md` — skipped (006): optional Agenda line belongs to calendar-views (part 007 articles); the rest says none

- `calendar-views` (checked `daili-website/help/en/calendar/views.md`): it names the Agenda
  but does not describe its rows. It could get one sentence: "Today is marked with a Today
  pill and shows even when nothing is planned." Optional.
- The birthday wheel, the Family rows and the Attach colours are only visual. No article
  describes them: none.

#### [x] app `claude-reports/claude-reports/2026-11-25/030-setting-info-quick-edit-310.md` — done (006): the time-wheel "i" became a cog (042); account-preferences says the cog changes the time settings; start-weather hide line updated

none. I checked the Help sources (`daili-website/help/en/…`, read only).
`account/preferences.md` lists Time format and Temperature unit under Settings → Preferences, and
`start/weather.md` says to hide the weather with ⋯ → Hide weather or "Weather on Today" in Settings.
Both are still true. No article says these settings change ONLY in Settings, and none mentions the
"i" or Minute steps. A later Help sync could add "or tap the small i" to both. I did not edit Help.

#### [x] app `claude-reports/claude-reports/2026-11-25/082-today-sheet-open-rules-settings.md` — done (006): start-today rewritten for the phone sheet (opens once a day, close ways, weather line, Show Today when I open Daili); start-weather (no setup on Today on a phone); start-today picture owed

- **Today article** (start-today, daili.app/help + the app's Help screens):
  - On a phone, Today opens as a sheet over Home. It opens by itself the first time you open Daili each day,
    and any time with the Today button (calendar icon) in the Home header. Close it by swiping down, tapping
    Home above it, the X, or Back.
  - New setting: Settings → Preferences → "Show Today when I open Daili" (Once a day / Every time / Never).
    With Never, use the Today button.
  - The weather is now one short line under the title (e.g. "12° · Rain from 13:00"), not a big card. Tap it
    for the Weather screen. It shows only while "Weather on Today" is on.
  - Text or pictures about a big weather card at the top of Today are now true only on tablets.
- **Help picture `start-today`** (`tool/help-shots.json` line 12): it taps `help.home.todayButton` and then
  highlights `help.today.weatherCard`. On a phone that card no longer exists (the sheet's weather line has no
  `help.*` key), so the picture must be taken again with a new highlight, or on a tablet. `tool/ux-shots.json`
  `home-today` will now capture the sheet.
- No app text changed (Req 7). Translator notes only.

#### [x] app `claude-reports/claude-reports/2026-11-26/001-read-aloud-natural-sentences.md` — done (006): start-read-aloud

`start-read-aloud`: optional. The article says it reads "… meals and birthdays". That is still true,
but birthdays are now only counted, never named. Suggested: "… meals, and how many birthdays there are
today (it never says names)." `notifications-spoken`: none (it quotes only the event line, which did
not change; the to-do reminder now says "Don't forget: …").

#### [=] app `claude-reports/claude-reports/2026-11-26/002-cycle-tile-for-new-phones.md` — already true (006): start-edit-home "Cycle works like any tile" (73e6af54); cycle-start is not in this part's scope (done in 73e6af54)

- `cycle-start`: new accounts see a Cycle tile on Home (and the Cycle card ticked in the picker). A tap
  opens the intro, which now has "Not for me — hide Cycle" under Start; it hides the tile and says
  "Cycle is hidden. You find it in Settings."
- `start-edit-home`: in edit mode and in Settings → Home screen the Cycle tile switches like any tile —
  "+" / ON shows it (a plain tile until Cycle is set up), "×" / OFF hides it. It no longer opens the setup.

#### [x] app `claude-reports/claude-reports/2026-11-26/036-tips-ask-sheet-switch-texts.md` — done (006): notifications-tips

`notifications: tips come only after a yes (one-time question, switch off at the start, adults only)`

#### [x] app `claude-reports/claude-reports/2026-11-26/037-tips-push-turn-off-button.md` — done (006): notifications-tips step 3 (iPhone Turn off tips; Android channel = Tips & suggestions)

`notifications: how to turn tips off from a tip (iPhone button, Android channel)`

#### [x] app `claude-reports/claude-reports/2026-11-26/041-group-a-home-today-weather.md` — done (006): home-edit "i" was never in the article; start-home checked; calendar-day "Now" chip and the birthdays cake are part 007 (start-weather now says hour by hour)

- `home-edit`: the info button in Edit Home is gone.
- Check `home` (Small tiles spacing, Today sheet tick + meal icons) and `calendar-day` (the weather hours strip: "Now" chip, more space).
- `birthdays`: the "Next up" card has a cake icon.

#### [x] app `claude-reports/claude-reports/2026-11-26/042-group-a-onboarding-invite-vault-backdrop.md` — done (006): family-invite (code and QR together); time-wheel cog (account-preferences); free pop-up skipped (never write free forever)

- `family-invite`: the code and the QR code are shown together (no switch).
- `onboarding`: the "free forever" pop-up now comes after the invite step (after a join it shows on the feature picker, as before).
- Time wheel: the small "i" in the time sheet's title is now a settings cog in the corner of the time box, and its sheet has no "Go to setting" button. I could not find the app's help article texts here (they come from the server). If an article shows or names the "i" on the time picker, it needs this change. The `[Unreleased]` line from 2026-11-25 ("a small 'i' next to the time wheel … 'Go to setting'") is now partly out of date for the time wheel, so the release step should merge the two lines.
- The delete spinner, the Photo tile border and the backdrop change do not change any help text.

#### [x] app `claude-reports/claude-reports/2026-11-27/080-home-size-switch-small-tiles-pinned-week.md` — done (006): start-home (week card tap, open week swipes); size switch look = picture

- `start-edit-home`: the size switch looks new (no white frame; the chosen size is green).
- `start-home` / week card: the pinned card has no "+" any more and opens the calendar with a link at the top ("Open calendar ›"); the week range sits at the top left.

#### [x] app `claude-reports/claude-reports/2026-11-27/081-today-groups-meal-time-birthday-motion.md` — done (006): start-today (Any time today: Birthdays, To-dos, Habits, Shopping); meals line → 008

- `start-today`: "Any time today" is now split into Birthdays / To-dos / Habits / Shopping. The shopping row says "N things to buy".
- `meals-add-meal`: the time shows as one line with "Change". The meal buttons are one row you can swipe sideways.
- Birthdays: the "Next up" card animates once when you open the screen (no text change).

#### [x] app `claude-reports/claude-reports/2026-11-27/082-time-picker-clock-dial.md` — done (006): account-preferences (Time picker: Wheel / Clock; the cog)

- `account-preferences`: new row "Time picker" (Wheel / Clock).
- The time sheet's settings cog now also switches wheel / clock (sheet title "Picking a time").

#### [x] app `claude-reports/claude-reports/2026-11-27/089-polish-b-final-check.md` — done (006): the start/settings lines (080, 081, 082); notes, meals, Exercise, habits lines belong to 008 / 004 / 005

`none` for this prompt itself. Here are the Help impact lines of 080–088 in one list, for the release help sync:

- `start-edit-home`: the size switch looks new (no white frame; the chosen size is green). (080)
- `start-home` / week card: the pinned card has no "+" any more. It has an "Open calendar ›" link at the top,
  and the week range sits at the top left. (080)
- `start-today`: "Any time today" is split into Birthdays / To-dos / Habits / Shopping; the shopping row says
  "N things to buy". (081)
- `meals-add-meal`: the time shows as one line with "Change", and the meal buttons are one row you can swipe
  sideways. (081)
- Birthdays: the "Next up" card animates once when you open the screen (no text change). (081)
- `account-preferences`: a new row "Time picker" (Wheel / Clock). The time sheet's settings cog also switches
  wheel / clock (sheet title "Picking a time"). (082)
- `notes-list`: no Mine / Shared tabs any more. There is one list, with "Show: All · Private · Shared" in the
  filter. `notes-filter`: a new "Show" part. (083)
- Exercise (Move) help: the routine cards look new, and you can tap an exercise row to see a demo. (084)
- Exercise (Move) help: a cheer after each exercise, the next exercise shown during rest, and an end screen when
  you stop early. (085)
- Habits detail: you tick on the habit's own screen, there is no big streak card, there is a year view + this
  week, and the person switch changes everything. Chores: a new "This month" card. (086)
- Habits buddy / game look: the buddy is bigger and stands next to "+", and the game look is on by default for
  everyone. The help pictures `habits-what`, `habits-tick`, `habits-star-toast`, `habits-all-done` will show the
  big buddy and the party screen when they are next made. (087)
- Habits: hold a card and drag it to sort (all views). Chores form: a numbered turn order with a drag
  handle. (088)

#### [-] app `claude-reports/claude-reports/2026-11-27/090-polish-b-fixes.md` — skipped (006): picture only (notes card), part 008's area

`notes-list` (and any Help picture with a shared note card): a shared card now shows the name and "shared with …" on two lines. The text is the same; only the picture changes. Re-shoot at the release help sync.

#### [-] app `claude-reports/claude-reports/2026-11-28/005-first-run-small-steps.md` — skipped (006): no article shows the welcome-screen verify box; the new first run was parked (bf975bf3), /onboarding/reminder is not in HEAD; the Home card line is in start-home

`onboarding` (the family step / getting started): a new user no longer sees the "Verify your email" card with
"Resend email" and "I've clicked the link" on the first screen — only one small line ("Email not confirmed yet. You
can do it any time." + "Send again", or "Email confirmed"). Confirming later happens in Settings (unchanged). Any
help text or picture that shows the card on the welcome screen needs the new line. New screen
`/onboarding/reminder` (not reachable until 006).

#### [-] app `claude-reports/claude-reports/2026-11-28/006-first-run-switch-on.md` — skipped (006): reverted at HEAD (bf975bf3, tag onboarding-flow-parked-2026-11-28): the feature picker still shows, so start-features / start-create-family / start-join stay true

`onboarding` / Getting started: the first run changed. A new user who creates a family now makes one thing
(event, to-do or habit, with ideas), opens a gift, sees the welcome card, invites the family, may get a
reminder question, then lands on Home with the thing glowing. A joiner sees gift → card → Home. The Home-tiles
question ("What do you want to use Daili for?") is no longer asked at the start — tiles are chosen in
Settings → Home screen. New screens in the first run: `/onboarding/first-thing`, `/onboarding/gift`,
`/onboarding/reminder`. Any help text or picture that shows the tiles step or the old pop-up needs an update.

#### [x] app `claude-reports/claude-reports/2026-11-28/015-welcome-no-verify-box-home-card.md` — done (006): start-home (one card on Home after the first day; X hides it for 30 days)

The verify box moved from the welcome screen to a small card on Home (from the next app open; X closes
it; Settings unchanged). No Help article describes the old box — I searched the app's help code, the
website content (`daili-website/content`) and the API's help sources for "verify/verification" and
found none. So: `none` for existing articles; the release help sync may add one line about the Home
card if wanted.

#### [-] app `claude-reports/claude-reports/2026-11-28/016-create-join-screens-filled.md` — skipped (006): pictures only (start-create-family, start-join owed)

- The help pictures of **Create a family or group** and **Join a family or group** are old now: both
  screens have the family picture and a line on top, and the buttons are lower down. Their help
  anchors are `help.onboarding.createButton` (on the welcome screen, unchanged) and
  `help.onboarding.scanQr` (the Scan QR code button on Join, still there, now in the lower part). The
  article texts live on the server, so I could not see the article ids from here — Planning Claude:
  please check which Help articles show these two screens (getting started / joining a family).
- No change to what a user types or taps.

#### [x] app `claude-reports/claude-reports/2026-11-28/017-first-home-one-thing-notification-ask.md` — done (006): notifications-turn-on note

`notifications-turn-on`: its note says "daili also asks by itself a little while after you start, and
when you set your first reminder." Still true, but now it is on the FIRST day, right after the welcome
steps (not from the second app open). The release help sync could make that line more exact, e.g.
"daili also asks once on your first day, and when you set your first reminder." No other article
describes when Daili asks.

#### [x] api `claude-reports/claude-reports/2026-11-20/012-friendly-data-export-files.md` — done (006): account-download-data (one ZIP, links 24 h)

`account (download data): the export is now one ZIP with a calendar file, tables and text files, plus the full data.json; file links work for 24 hours.`

#### [=] api `claude-reports/claude-reports/2026-11-22/006-delete-comeback-contacts.md` — already true (006): account-delete Email me once line (1f391e93)

account-delete: the delete page can keep a "write to me" yes (phone + web prompts)

#### [x] api `claude-reports/claude-reports/2026-11-26/008-tips-opt-in-consent.md` — done (006): notifications-tips

`notifications: tips come only after a yes; the switch is off at the start; adults only`

#### [=] web `claude-reports/claude-reports/2026-11-22/001-delete-account-dialog.md` — already true (006): account-delete web line (1f391e93); #248 lines fixed

Help impact: account-delete: the account can now also be deleted on the web (Profile → Account → Delete account)

---

## Part 007 — Calendar and Birthdays

### List items

#### [x] #257 Event island — done (007): calendar-reminders + notifications-choose (switch **Next event on lock screen & Dynamic Island**); the code limits it to a reminder up to 1 hour before a timed event (api EventIslands::MAX_MINUTES_BEFORE = 60), so the help says that; the row only shows with iOS 17.2+ and Live Activities on
calendar-reminders + notifications: On iPhone (iOS 17.2+), the next event shows on the Dynamic Island and the lock
screen at its reminder, instead of the banner. Switch: Settings → Notifications → "Next event on lock screen &
Dynamic Island". Live Activities must be allowed for Daili in iPhone Settings, else the normal banner comes.

#### [x] #298 Shift plan (article already open, `e22b4968`) — done (007): calendar-shift-plan step 2 (tick ready shifts + the add button, or Make your own shift) and "New shift offers the ready shifts you don't have yet"; calendar-views gets the Shift plan line + `related: calendar-shift-plan` (e22b4968 had linked it from calendar-add-event only)
Step 2 "tap + on a ready shift" is wrong after #303 — now: tick ready shifts and tap Add, or Make your own shift;
New shift offers the ready shifts you do not have yet. Add `calendar-shift-plan` to `related:` of calendar-views
(en) + one body line in all 25 (views.md is near the word cap — cut elsewhere). Check `e22b4968` first: it added a
related link from calendar-add-event.

#### [x] #335 Meal times (article already open) — the calendar part — done (007): calendar-views "**Meals at their time** shows meals at their hour" + `related: meals-meal-times`; "Pull down on any view to reload it" cut for room
The website report `claude-reports/2026-11-24/003-help-meal-times.md` section "Release sync" names lines for
meal-settings, plan-week (part 008) and calendar-views (here). Each is near the word cap — cut elsewhere.

#### [x] #47 (calendar part) — done (007): up to 3 Google + 3 Outlook accounts (read) in calendar-phone-calendars; day sheet weather row in start-weather (+ new alt text of calendar-day-weather, picture owed); Save to **Make default** / **Default** in calendar-two-way; birthdays-add (Date row with wheels, Share as calendar file / Share all); categories ↔ google-colours already linked in e22b4968; Year view lanes (web) left out — a layout detail, views.md is at the cap
- calendar-linked-event · up to 3 Google and 3 Outlook accounts per person (connect = read; two-way only Google) ·
  calendar-views: Year view lanes (web) · day sheet weather: the weather is now the hour-by-hour row under the date
  (phone day sheet + tablet side panel) — `start/weather` + the alt text of picture `calendar-day-weather` are not
  true any more (alt text: fix the words; the picture itself: note it) · calendar-categories ↔ google-colours (check
  `e22b4968`, done?) · Save to: "Default" pill + "Make default" (calendar-two-way / add-event; WEB: "· Default" +
  "Make default") · birthdays: one "Date" row with wheels; share as a calendar file.

#### [x] #446 (calendar part) — done (007): start-weather (hourly row, today from **Now**); calendar-views "This phone keeps your filters per family"; calendar-import step 3 (**For all events**: one **Category** and who they're **For**); the birthdays "Next up" cake skipped — no article names that card; "more space" needs no help line
calendar-day (weather "Now" chip, more space) · birthdays ("Next up" card has a cake icon — only if the help names
the card) · calendar-filter (People and Category filters are remembered on this phone) · calendar-import step 3
(.ics: pick one category and people for all its events).

### Hints from "none" parts

#### [x] api 2026-11-16/004 — "up to 3 Google / Outlook accounts" plus the known limits (same as the #47 line) — done (007): calendar-phone-calendars "Up to 3 accounts each" (api ConnectedAccount::MAX_PER_PROVIDER = 3); the 10-calendars-per-account limit left out (word cap)

### Hidden — do NOT open, do NOT link

`calendar-two-way-outlook`, `calendar-connect-icloud` stay `since: 99.0.0`. Outlook / iCloud report parts below:
mark them `[-] skipped: hidden feature` unless a line is about something already live (connect Outlook for reading).

### Report parts

#### [x] app `claude-reports/claude-reports/2026-11-16/077-multi-account-list-connect.md` — done (007): calendar-phone-calendars step 3 (Google Calendar or Outlook, up to 3 accounts each); "Add another Google account", per-account Refresh/Remove left out (word cap; the row says it)

`calendar connect articles` (Google / Outlook connect help): a person can connect up to 3 Google and 3 Outlook accounts. Each shows as its own row (email) with its own Refresh / Remove. "Add a calendar" says "Add another Google account". Remove removes only that account; nothing is deleted at Google. The 10-calendar limit is per account. Old app versions (≤ 1.17.0) show only the oldest account per provider (plan §9).

#### [x] app `claude-reports/claude-reports/2026-11-16/078-multi-account-two-way.md` — done (007): calendar-two-way step 3 "allow it once for that account"; "You signed in with …", email in Save to, "Now: …" and per-account "Access expired" left out (word cap)

`calendar-linked-event` / two-way help: two-way works **per Google account**.
- The write permission is asked for each account separately.
- At Google, choose the account the calendar belongs to. Choosing another account shows "You signed in with …".
- "Save to" names the account's email when you have calendars from 2 or more Google accounts.
- Only one "New events save to" default exists across all accounts. The picker shows "Now: …" when it is in another account.
- "Access expired" shows only on the account that lost access.

#### [x] app `claude-reports/claude-reports/2026-11-20/011-birthday-date-wheel-sheet-meal-quick-chips-row.md` — done (007): birthdays-add steps 3–4 (tap **Date**, turn the wheels; **Show year**, then **Date** again for the year)

`birthdays`: the date on the birthday form is now one "Date" row; a tap opens wheels for
month and day (and year when "Show year" is on) with Done — no more month / day / year
boxes. Meals: none.

#### [x] app `claude-reports/claude-reports/2026-11-20/019-celebrations-share-as-calendar-file.md` — done (007): birthdays-add (**Share as calendar file** in a birthday's menu, **Share all as calendar file** via the gear on Birthdays)

`birthdays/add` (or a new short line in the Birthdays help): "⋯ → Share as calendar file, and ⚙ → Share all as calendar file, put birthdays into any calendar app" — in all help languages at the release help sync.

#### [-] app `claude-reports/claude-reports/2026-11-22/012-event-island-look.md` — skipped (007): "later, with the gate" — the gate-open report 2026-11-23/001 carries the help line (done)

Later, with the gate (prompt 013 / the switch-on prompt). Nothing reaches a user yet.

#### [x] app `claude-reports/claude-reports/2026-11-23/001-event-island-gate-open.md` — done (007): calendar-reminders + notifications-choose (see #257)

`calendar-reminders` + `notifications`: "On iPhone (iOS 17.2+), the next event shows on the Dynamic
Island and the lock screen at its reminder, instead of the banner. Switch: Settings → Notifications
→ Next event on lock screen & Dynamic Island. Live Activities must be allowed for Daili in iPhone
Settings, else the normal banner comes." For the release help sync. The website was not edited.

#### [=] app `claude-reports/claude-reports/2026-11-23/018-shift-types-data-and-my-shifts.md` — already true: the article calendar-shift-plan (57496cea, opened in e22b4968)

New help article owed (the website prompt of this run): saving shift types ("My shifts", ready
shifts, short label, night shift "+1 day", reminder, "changes apply to new days only"). New screen
`/calendar/shifts/types` (no way in until 019).

#### [=] app `claude-reports/claude-reports/2026-11-23/019-shift-plan-month-screen.md` — already true: calendar-shift-plan (57496cea); the View-menu line in calendar-views added in 007

New screen `/calendar/shifts` (Calendar → View → Shift plan), with `/calendar/shifts/types` ("My
shifts") behind its pencil. A new help article is owed by the website prompt of this run. It should
cover: the View-menu row, picking a shift and tapping days, "Off", the Save button and the dots,
"Leave without saving?", and that removing a planned day deletes that event even if someone else
edited it.

#### [x] app `claude-reports/claude-reports/2026-11-24/005-shift-ready-pick-several.md` — done (007): calendar-shift-plan step 2 + New shift line (see #298)

`calendar-shift-plan`: step 2 changes — "tick ready shifts and tap Add, or Make your own shift";
"New shift" offers the ready shifts you don't have yet (help sync #298).

#### [-] app `claude-reports/claude-reports/2026-11-24/010-outlook-two-way-app.md` — skipped: hidden feature (Outlook two-way, calendar-two-way-outlook stays since 99.0.0)

`calendar-phone-calendars` / the new two-way article (website 2026-11-24/001): Outlook calendars
can be switched to two-way like Google ones. The permission step says "Continue to Microsoft".
Outlook keeps the days you changed one by one when you change the whole series' title. A day of
an Outlook series cannot be moved past the day before or after it.

#### [=] app `claude-reports/claude-reports/2026-11-24/018-google-colours-app.md` — already true: calendar-google-colours (9138ad23, opened in e22b4968, linked from calendar-categories)

new screen `/family/event-categories/google-colors`; `calendar-categories` gets a "Google colors" part (Google events
keep their own colour; a Google colour can get a category; reached from Event categories and Calendar settings → Other
calendars). The website prompt of this run writes it.

#### [x] app `claude-reports/claude-reports/2026-11-24/021-meal-times-calendar.md` — done (007): calendar-views (Meals at their time); the meal-times article itself is 0535fe01

- `calendar-views`: in the Day, 3-day and Week view a planned meal is a block with a dashed edge at its
  time (its slot emoji + name; the time under it or at the right), next to the events; tap = the meal plan.
  New switch in Calendar settings → "Show on calendar", under "Meals": **"Meals at their time"** — "Show
  meals as blocks at their hour. Off: at the top of the day." In the day sheet, the list view and the Home
  week list, each meal shows its time in front and sits among the events by time.

#### [x] app `claude-reports/claude-reports/2026-11-24/022-day-sheet-weather-hours.md` — done (007): start-weather (hourly row under the date, tablet day panel, today from Now) + alt text of calendar-day-weather; the picture itself is owed

`start/weather` (all languages): the sentence "In **Calendar**, the sheet of today or a coming day shows the
weather top right" and the alt text of the picture `calendar-day-weather` ("… weather at the top right
(16° / 7°) …") are no longer true. The weather is now the hour-by-hour row under the date, on the phone's
day sheet and in the tablet's day panel. The picture `calendar-day-weather` needs a new capture (same
key `help.calendar.dayWeather`, now on the row).

#### [x] app `claude-reports/claude-reports/2026-11-25/020-save-to-make-default.md` — done (007): calendar-two-way step 4 (**Make default** sets the **Default** calendar)

`calendar/two-way`: the "Save to" sheet on a new event now has "Make default" on each row and a "Default" pill; the
default can be changed there as well as in Settings → Calendars.

#### [=] app `claude-reports/claude-reports/2026-11-25/093-private-event-shared-calendar-ask.md` — already true: calendar-two-way (e22b4968); 007 only made the last sentence clearer ("your family sees it")

`calendar-new-event` / `calendar-two-way`: a private event saved to a Google or Outlook calendar the family can see
now asks first — "Save in Daili (private)" keeps it private in Daili; "Save to <calendar>" puts it in that calendar
where the family sees it.

#### [x] app `claude-reports/claude-reports/2026-11-26/038-icloud-texts.md` — done (007): calendar-phone-calendars step 2 now says **Calendars on this iPhone** (a live rename); the iCloud parts skipped: hidden feature

`calendar-phone-calendars`: the iPhone tile, its Settings row and its remove dialog are now "Calendars on
this iPhone" (was "Apple Calendar"), with the line "Only on this iPhone and only for you. You can look, not
change. Nothing is uploaded." Website prompt 2026-11-26/005 prepares the article. Everything else: none
until 039 / 040.

#### [-] app `claude-reports/claude-reports/2026-11-26/039-icloud-connect-app.md` — skipped: hidden feature (calendar-connect-icloud stays since 99.0.0); the iPhone tile rename is done under 038

- **New article "Connect your Apple calendar"** (website 2026-11-26/005): it covers the tile "Apple Calendar (iCloud)" in Add a calendar, the connect screen with steps 1–5, the app-specific password, "Access expired — reconnect", and two-way for iCloud.
- **`calendar-phone-calendars`:** the iPhone tile is now "Calendars on this iPhone" (sheet, Settings row, remove question).

#### [-] app `claude-reports/claude-reports/2026-11-26/040-icloud-shows-twice-sheet.md` — skipped: hidden feature (iCloud)

- `calendar-connect-icloud` (the new article "Connect your Apple calendar", website 2026-11-26/005) may name this sheet. On an iPhone, after you pick iCloud calendars that are also on as phone calendars, Daili asks "So events don't show twice". "Turn off N phone calendars" turns them off in Daili only (nothing is deleted), and "Keep both" keeps them and does not ask again. You can turn them on again in Settings → "Calendars on this iPhone".

#### [x] app `claude-reports/claude-reports/2026-11-26/045-group-a-fast-tap-note-draft-calendar-filter.md` — done (007): calendar-views "This phone keeps your filters per family"

`calendar-filter: People and Category filters are now remembered on this phone`

#### [x] app `claude-reports/claude-reports/2026-11-26/071-ics-import-category-people.md` — done (007): calendar-import step 3 (For all events)

`calendar-import: step 3 — you can pick one category and people for all events before you add them`

#### [x] api `claude-reports/claude-reports/2026-11-22/013-event-island-in-reminders.md` — done (007): calendar-reminders (see #257)

later — one line in the reminders help ("the iPhone shows the next event on the Dynamic Island at its
reminder"), with the app gate.

#### [=] api `claude-reports/claude-reports/2026-11-23/012-shift-types-and-shift-days.md` — already true: calendar-shift-plan (57496cea) says "Removing a day here deletes its event, even an edited one"

New help article owed (the website prompt of this run): saving shift types and planning shift days
in a month. Note for it: removing a planned day deletes that event even if someone edited it.

#### [-] api `claude-reports/claude-reports/2026-11-24/013-outlook-wire-and-guards.md` — skipped: hidden feature (Outlook two-way)

Outlook two-way: help article + privacy (website 2026-11-24/001 in this run). Nothing changes for users of today's
apps (old clients see Outlook exactly as before).

#### [-] api `claude-reports/claude-reports/2026-11-26/013-icloud-wire-and-guards.md` — skipped: hidden feature (iCloud)

Apple Calendar (iCloud): help article + privacy (website 2026-11-26/005 in this run). Nothing changes for users of
today's apps: old clients see iCloud as view-only, and iCloud itself is off on prod.

#### [-] web `claude-reports/claude-reports/2026-11-16/001-multi-account-google-cards.md` — skipped: its help impact is none (the web adds no new door); the "up to 3" line is in calendar-phone-calendars

Help impact: none — the help sync for "up to 3 Google accounts" is planned separately (plan §8 step 5); the web adds no new door.

#### [-] web `claude-reports/claude-reports/2026-11-20/006-board-untick-year-view-lanes.md` — skipped: Year view lanes are a layout detail and calendar-views is at the word cap; the wall-display line is wall/en.json, outside this prompt

- wall-display: put a bought item back from "N done"
- calendar-views: Year view shows up to four lanes on bigger screens

#### [-] web `claude-reports/claude-reports/2026-11-23/006-weather-place-clear-276.md` — skipped: its help impact is none

none. I searched `src/` and `../daili-website/` for "Set your place", "Ort festlegen", "Needs a
place", "Braucht einen Ort" and for help about the Weather card being hidden without a place.
No help text uses them. The only hit, "Every event needs a place…", is a blog headline about
events, not weather. `help/<lang>/start/weather.md` describes the phone app ("At the top of
Today, tap Use my location or Choose a city"), so it is still true. Nothing was changed outside
this repo.

#### [=] web `claude-reports/claude-reports/2026-11-23/008-shift-types-data-and-dialog.md` — already true: calendar-shift-plan (57496cea) "Shift plan is on app.daili.app too"

New article owed (the website prompt of this run): saving shift types and planning shift days. For
the web, one line in that article is enough.

#### [=] web `claude-reports/claude-reports/2026-11-23/009-shift-plan-page.md` — already true: calendar-shift-plan (57496cea)

New web page `/calendar/shifts` (Calendar → View → Shift plan). The website article of this run
covers it.

#### [x] web `claude-reports/claude-reports/2026-11-24/002-shift-ready-pick-several.md` — done (007): calendar-shift-plan step 2 (daili-web ShiftsFirstTime.tsx has the same tick + add flow)

`calendar-shift-plan`: step 2 changes — tick ready shifts and add them; "New shift" offers the
ready shifts you don't have yet (help sync #298).

#### [-] web `claude-reports/claude-reports/2026-11-24/005-outlook-two-way-web.md` — skipped: hidden feature (Outlook two-way)

The new two-way help article (website 2026-11-24/001): the web works the same as the phone. Outlook calendars can be
switched to two-way like Google ones; the permission step says "Continue to Microsoft"; Outlook keeps the days you
changed one by one; a day of an Outlook series cannot be moved past the day before or after it.

#### [=] web `claude-reports/claude-reports/2026-11-24/007-google-colours-web.md` — already true: calendar-google-colours (9138ad23) "On app.daili.app you see the colours and categories. You match them in the phone app."

`google-colours` (the help part the website prompt of this run writes): the web shows the Google colours and the
matched categories; the matching itself is set up only in the phone app.

#### [-] web `claude-reports/claude-reports/2026-11-25/001-web-connect-buttons.md` — skipped: the web button explains it itself, and calendar-phone-calendars is at the word cap

- Web calendars help: on the web you now see "Connect Google Calendar" and "Connect Outlook" (Family page → Calendars,
  and the calendar's gear → Other calendars). For now, connecting is done in the Daili app on your phone (Calendar
  settings → Add a calendar). The web button explains this.

#### [x] web `claude-reports/claude-reports/2026-11-25/020-save-to-make-default.md` — done (007): calendar-two-way step 4 (the web has the same Make default / Default, en.ts saveToMakeDefault)

`calendar/two-way`: on the web, "Save to" on a new event marks the default and has "Make default".

#### [-] web `claude-reports/claude-reports/2026-11-26/004-icloud-two-way-web.md` — skipped: hidden feature (iCloud)

The new article "Connect your Apple calendar" (website 2026-11-26/005): the web shows and edits iCloud calendars
and switches them to two-way; connecting (and reconnecting after "Access expired") is on the phone only.

---

## Part 008 — Lists, Meals and Recipes, Notes, Budget, Documents and Photos, AI apps (+ open TikTok; + the final check)

### List items

#### [x] #284 "Share" is now "Send to another app" — done (008): vault-documents (step 4, the **Send to another app** paragraph, summary) + vault-photos (step 4: **Send to another app** or **Delete** at the top), ARB documentsFileShare / photosPhotoShare; nothing about sharing with the family
vault-documents, vault-photos (all languages): the file action is now **Send to another app** (app 2026-11-23/011,
for everyone). Vault SHARING stays hidden — do not open `vault-sharing`.

#### [x] #335 Meal times — the meals part — done (008): meal-settings (title/summary "times", step 4 "Tap the time next to a meal", new alt text — the Dinner time row is gone) + plan-week ("Each day lists its meals by time. In a meal, **Time** shows **Usual time** or **Own time**." + `related: meals-meal-times`); the snack lines and Just this meal / This and future stay in meals-meal-times (0535fe01)
Lines for meal-settings and plan-week from website report `claude-reports/2026-11-24/003-help-meal-times.md`
"Release sync" (calendar-views is part 007). Near the word cap — cut elsewhere.

#### [x] TikTok article — open it — done (008): `since: 1.18.0`; checked against app 644f100f: step 3 **Create** (**Save** for a website recipe), "Your phone reads the public post" (it never opens the video), "Recipe only in the video?"; one `related: meals-tiktok` from meals-instagram
`help/en/meals/tiktok.md` (`meals-tiktok`, hidden with `since: 99.0.0` by `64b88951` on 2026-11-29). TikTok ships
ON in 1.18.0 → `since: 1.18.0`. Check the text against the app at HEAD (app 2026-11-28/021–024). One `related:`
link from `meals-instagram` or `meals-import-link` if it clearly helps.

#### [x] #47 (lists / notes / meals / budget part) — done (008): lists-todos (due-dated first, hold only undated, steps in step 3, small arrow + alt text), lists-shopping (small arrow, web line), lists-archive-templates (**Make a copy**), lists-edit-list (new list icon follows the name), lists-categories (web, 30 per family), lists-steps (small arrow), notes-find (one list, **Show**), notes-others-edit (web), meals-find (5 sorts), meals-instagram (**Paste text**), budget-bills (**No amount yet**, **How much was it?**, web), notifications-family (**Someone is going shopping**), anywhere-wall-tick ("3 done" put back). Already true: Add with details / Edit in ⋯ / categories per list (1.17), notes autosave + others can edit (1.17), scaled shopping in meals-to-shopping, lists-todos `related: lists-steps` (e22b4968). No "move to another list" sentence for steps. The 2 extra Notes articles skipped: no true detail is missing that needs its own article
- lists-shopping, lists-todos: Add with details, Edit list in the ⋯ menu, categories per list (1.17.0 — check) ·
  lists-todos: to-dos with a due date stand first in every view (overdue, then by date); press and hold moves only
  to-dos without a date · lists-todos: one body line + `related:` to lists-steps (check `e22b4968`, done?) ·
  lists-todos + lists-shopping: "the tune button" → the up arrow (also the alt text of picture
  lists-add-details-button — words only) · lists: Make a copy · lists new-list: the icon follows the typed name
  until you pick one · NO "move to another list" sentence for steps (a to-do still moves only to to-do lists, Ammar
  2026-11-25) · WEB: lists-shopping / lists-categories (categories per list; Recently bought, urgent, going
  shopping), notifications-family (Someone is going shopping), anywhere-wall-tick (put a bought item back from
  "N done").
- notes-*: others can edit, autosave (1.17.0 — check) · notes-others-edit: edit on the web · Notes: all notes in
  one list, Private / Shared in the filter (app 2026-11-27/083). "2 small extra Notes articles" (details the word
  cap cut): write them ONLY if a real detail is missing from the notes articles; else skip and say why.
- meals/plan-week: scaled shopping (1.17.0 — check) · meals/find: sort Recently cooked / Most cooked ·
  recipes-from-instagram: no recipe found → paste the text yourself too.
- budget bills: "No amount yet" (chip under the amount when Bill is on; Paid stays off until there is an amount);
  lists, calendar Bills layer, Repeating and the header ("2 bills have no amount yet") show "No amount yet"; filling
  in the amount of a repeating bill changes only that date; "Mark paid" on such a bill asks "How much was it?".
  Same on the web.

### Report parts

#### [=] app `claude-reports/claude-reports/2026-11-19/006-recipe-file-import-screens.md` — already true: meals-import-file (d168c3d0, opened e22b4968) step 1 names **From another app**; meals-import-link links it; picture still owed

- `meals-import-file`: new article needed (+ the chooser picture; its line is in
  `tool/help-shots.json`, and Ammar makes the picture later).
- `meals-add-recipe`: the "+" menu has a new entry, "From another app".

#### [x] app `claude-reports/claude-reports/2026-11-20/016-recipes-sort-last-cooked-most-planned.md` — done (008): meals-find lists **Newest first**, **Name A–Z**, **Quickest first**, **Recently cooked**, **Most cooked** (app recipe_sort.dart); the web has no sort

`meals/find`: the sort list now has two more orders, "Recently cooked" and "Most cooked" (daili-website
`help/en/meals/find.md` lists only "Newest first / Name A–Z / Quickest first").

#### [x] app `claude-reports/claude-reports/2026-11-20/018-lists-duplicate.md` — done (008): lists-archive-templates "Inside a list, **⋯** → **Make a copy** copies the list with its open items, without ticks, people or dates." (only in the in-list ⋯, to-do and shopping lists)

`lists/archive-templates` (or `lists/edit-list`): add one line — "⋯ → Make a copy makes a new list with the same settings and the open items; ticks, people and dates are not copied." — in all help languages at the release help sync.

#### [=] app `claude-reports/claude-reports/2026-11-21/003-item-steps-sheet.md` — already true: lists-steps (8f80fac6); 008 only changed "the up arrow" to "the small arrow" (the send button is an up arrow too)

new article lists-steps: the Steps block in the to-do sheet, the move question

#### [=] app `claude-reports/claude-reports/2026-11-21/004-item-steps-row-popup.md` — already true: lists-steps (8f80fac6) "the row shows how far you are, like 2/5"

new article lists-steps: the count and the arrow on the to-do row; Home popup shows the count

#### [x] app `claude-reports/claude-reports/2026-11-21/005-budget-no-amount-editor-paid.md` — done (008): budget-bills (**No amount yet** under the amount, **Mark paid** asks **How much was it?**)

budget bills article: "No amount yet" in the editor, "How much was it?" on Mark paid

#### [x] app `claude-reports/claude-reports/2026-11-21/006-budget-no-amount-everywhere.md` — done (008): budget-bills; the list of places (lists, calendar Bills layer, Repeating, header "2 bills have no amount yet") left out — word cap

budget bills article: "No amount yet" in lists and the calendar

#### [x] app `claude-reports/claude-reports/2026-11-21/009-todos-due-first-sort.md` — done (008): lists-todos "To-dos with a due date stand first, earliest first … Press and hold one without a date to move it."; the optional lists-due-reminders line skipped (word cap)

- `lists-todos`: "press and hold to move it" is now true only for to-dos WITHOUT a due
  date. To-dos with a due date always stand first, in date order, in every Group by view
  (Manual order included).
- `lists-due-reminders`: could say that to-dos with a due date stand at the top of the
  list. Optional.

#### [=] app `claude-reports/claude-reports/2026-11-22/007-cook-with-sheet-and-results.md` — already true: meals-cook-with (393b8810)

`new article meals-cook-with (website prompt in this run)` — new screen `/recipes/cook`, the green card on Recipes and the "What do you have?" sheet.

#### [=] app `claude-reports/claude-reports/2026-11-22/008-cook-with-photo-and-ai-ideas.md` — already true: meals-cook-with (393b8810)

new article meals-cook-with (website prompt in this run); consent sheet has one more line

#### [x] app `claude-reports/claude-reports/2026-11-23/011-vault-sharing-words.md` — done (008): see #284 (vault-documents, vault-photos)

`vault-documents`, `vault-photos`: the file/photo action is now "Send to another app" (was "Share").

#### [-] app `claude-reports/claude-reports/2026-11-23/014-vault-sharing-documents-share-on-off.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0)

- New article "Share folders and albums with your family": the share steps (⋮ → "Share with {family}", or the
  "Share with family" switch in the folder sheet → the confirm sheet → "Share with family"; stop the same way).
- `vault-documents`: the "Share with family" switch in the folder sheet, the new ⋮ row ("Share with {family}" /
  "Stop sharing"), the people icon / "Shared" tag, and the new privacy line.

#### [-] app `claude-reports/claude-reports/2026-11-23/015-vault-sharing-documents-inside-waiting.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0)

New article "Share folders and albums with your family", section "Where are the files?". It needs:
- the green / honey card on top of a shared folder and what each status line means;
- "Who has the files" (one row per phone; "Gets them after updating Daili");
- the waiting rows ("Waiting for a family phone to open Daili", "Downloading…", "Waiting for Wi-Fi",
  "Not sent yet…");
- a new phone ("This phone is new here", grey "Shared folder" cards);
- the 25 MB limit ("Too big to share");
- the question before a download of more than 20 MB on mobile data.

`vault-documents`: a shared folder's file rows say who added each file ("· you").

#### [-] app `claude-reports/claude-reports/2026-11-23/016-vault-sharing-documents-deleted-leave-tip.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0); with the switch off a private delete is permanent, so "Recently deleted" does not show

- New article "Recently deleted and leaving the family": the "Recently deleted · n" row under the folders, the
  screen (30 days on every family phone, "Put back", a folder comes back with its files), what happens to shared
  folders when you leave or are removed (they stay as your own private folders, plus the one-time note), and the
  others' "{name} left the family" note.
- `vault-documents`: deleting in a shared folder ("Delete for everyone?", and for a whole shared folder),
  moving a file out of a shared folder ("Move out of …?"), and the first-time tip card with the ring on a folder
  someone shared with you.
- New screen `/documents/deleted`.

#### [-] app `claude-reports/claude-reports/2026-11-23/017-vault-sharing-photos-albums.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0); its "Send to another app in the big photo view" line is done under #284

- New article "Share folders and albums with your family": the album steps ("Share with {family}" in the
  album's ⋮ menu, or the "Share with family" switch in the album sheet). It also needs the album words for:
  - the status card and "Who has the photos";
  - the grey waiting tiles, the "not sent yet" note and dot;
  - "Too big to share" (25 MB) and the mobile-data question;
  - "Added by {name} · {date}" in the big photo view.
- `vault-photos`:
  - the share switch + the ⋮ row ("Share with {family}" / "Stop sharing");
  - the "Shared" tag and the new privacy line;
  - "Recently deleted" (the row under the albums, the screen, "Put back", "Delete for everyone?");
  - the first-time tip + ring;
  - "Send to another app" in the big photo view.
- New screen `/photos/deleted`.

#### [-] app `claude-reports/claude-reports/2026-11-24/003-vault-phone-approval-sync.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0)

`vault-documents` + `vault-photos` (and the hidden "Share folders and albums" article):
- a new phone needs a yes on your other phone or from a family member;
- you can remove one of your phones in "Who has the files".

The switch is off, so the help sync waits for the release.

#### [-] app `claude-reports/claude-reports/2026-11-24/004-vault-merge-and-small-fixes.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0)

`vault-documents` / `vault-photos`:
- the "changed at the same time" question now also asks when you deleted a file someone renamed;
- the question also comes when Daili does not know the other person's name ("Someone …");
- a file that has not arrived yet can be deleted from its ⋮.

The switch is off, so the help sync waits for the release.

#### [-] app `claude-reports/claude-reports/2026-11-24/006-vault-trust-fixes.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0)

`vault-documents` / `vault-photos`: a new phone whose person has no other phone can ask the family right away
("I don't have my other phone" on the "This phone is new here" card) — switch off, help sync with the release.

#### [-] app `claude-reports/claude-reports/2026-11-24/013-vault-round4-screens.md` — skipped: hidden feature (Vault sharing, switch `vault_sharing` off; vault-sharing stays since 99.0.0)

none now (the switch `vault_sharing` is off). The German privacy-line word ("Handy") changes no help article.

Lines the Documents/Photos sharing help article needs at switch-on:
- **Home card:** "When a new phone of yours, or of someone in your family, asks for your shared folders, Home shows a small card: "Is this your new phone?" or "{name} has a new phone". Tap it to open Documents, then say yes or no there. You also get a notification."
- **Comeback question:** "If a folder or album is shared again while your phone has files in it that the family does not have, Daili asks first: "Send {n} files to the family?". "Send" shares them; "Keep only here" moves them to a new private folder "{folder} (only on this phone)". Nothing is sent before you answer."

#### [x] app `claude-reports/claude-reports/2026-11-24/020-meal-times-meals.md` — done (008): meal-settings + plan-week (see #335); the add-sheet and snack lines stay in meals-meal-times (0535fe01)

- `meals-meal-settings`: each planned meal shows its usual time next to its switch ("Breakfast time",
  "Lunch time", "Dinner time", "Snack time" on the wheel); the separate "Dinner time" row is gone; new line
  under the switches: "Tap a time to change it. In the plan, each meal can get its own time. At dinner
  time we warn you when the calendar is busy."
- `meals-plan-week`: the meal sheet's first row "Time" — "Usual time" / "Own time", link
  "Use usual time (18:30)"; changing it offers "Just this meal" ("Only on Sunday 8") or "This and future"
  ("Every dinner from today" / "The usual snack time from today" …) with "Past meals keep their time.";
  the add sheet's "Time" row says "usual" / "own time", and "There is already a snack at 15:30 this
  day." / "There are already 2 snacks this day."; every week row shows its time first, meals sorted by time.

#### [=] app `claude-reports/claude-reports/2026-11-25/040-ai-apps-steps-per-app.md` — already true: anywhere-ai-apps (checked again in 008: Connected AI apps, Disconnect, the ChatGPT/Claude steps); the Open buttons left out on purpose

`anywhere-ai-apps`: the screen now shows one card per app (ChatGPT, Claude, Other AI apps), each with an
open button for ChatGPT and Claude, and with apps connected a folded "Connect another app" row instead of
"How to connect". I checked every sentence of the English article and found none that is now untrue. The
ChatGPT line, the three Claude steps, "Other AI apps that support MCP use the same address", "sign in,
pick the family or group and press Allow" and "To stop, tap Disconnect in Settings → Connected AI apps"
all still match. The article does not mention the open buttons; that is optional.

#### [=] app `claude-reports/claude-reports/2026-11-25/092-paprika-photos-links-memory.md` — already true: meals-import-file (e22b4968) has the import-again sentence

`meals-import-file` (hidden article): it should gain one sentence: "If some photos were not added (for example after Stop or no internet), import the same file again later — Daili adds the missing photos and skips the recipes you already have." Nothing else in the article changes.

#### [x] app `claude-reports/claude-reports/2026-11-27/083-notes-one-list-show-filter.md` — done (008): notes-find "All notes are in one list." + **Show** picks **All**, **Private** or **Shared** (notes you shared and notes shared with you); summary, keywords, alt text of notes-filter

- `notes-list`: no Mine / Shared tabs any more — one list, "Show: All · Private · Shared" in the filter
- `notes-filter`: new "Show" part

#### [x] app `claude-reports/claude-reports/2026-11-28/021-post-sheet-paste-text-button.md` — done (008): meals-instagram "Tap **Choose screenshots** or **Paste text**."

Instagram recipe import article: the "No written recipe found" / "Couldn't read this post" sheet now
offers "Paste text" next to "Choose screenshots"; Paste text opens the Paste recipe text screen and
the recipe keeps the post as its source.

#### [x] app `claude-reports/claude-reports/2026-11-28/022-tiktok-recipe-flow.md` — done (008): meals-tiktok opened; meals-share-sheet "From an Instagram or TikTok post"; meals-import-link note (a TikTok link is read there too); the "TikTok" source pill left out

meals/social-video (and the share article): TikTok post links (and short links) are read now. Paste
them into "From YouTube or Instagram", or share them from the TikTok app → Recipe. No recipe in the
text → the sheet "No written recipe found" / "Couldn't read this post" with the TikTok wording ("Many
creators only say it in the video"), Choose screenshots and Paste text. The recipe screen's source
pill reads "TikTok".

#### [=] app `claude-reports/claude-reports/2026-11-28/023-tiktok-website-link-first.md` — already true: meals-tiktok (64b88951) "If the text links to a recipe website, daili reads it first, for free"

meals/social-video: when a TikTok text links to a recipe website, Daili reads that website first.
It is free (no AI action), and the recipe opens like any imported link. If the website has no
recipe, the text is read with AI as before.

#### [x] app `claude-reports/claude-reports/2026-11-28/024-tiktok-words-and-final-check.md` — done (008): **From YouTube, Instagram or TikTok** in meals-instagram, meals-youtube, meals-import-link, meals-tiktok; field **YouTube, Instagram or TikTok link** in meals-youtube; alt texts; the privacy-page twin is website 2026-11-29/001 (not this prompt)

- meals/social-video (and the website help): TikTok is read now. The chooser row is "From YouTube,
  Instagram or TikTok" and the import sheet title is "Import from YouTube, Instagram or TikTok". The
  field hint is now `https://…`. "Paste recipe text" now says "From Facebook or a message".
- Website privacy page: needs a TikTok twin of its paragraph "Instagram recipes" (website repo, not this
  one).

#### [x] api `claude-reports/claude-reports/2026-11-21/002-item-steps-rules-move-duplicate.md` — done (008): lists-todos step 3 now ends "a **Note** or steps" (the article lists-steps is 8f80fac6, the link e22b4968)

new article lists-steps (steps inside a to-do); lists-todos: one line + link at the release.

#### [x] api `claude-reports/claude-reports/2026-11-21/003-budget-bill-no-amount.md` — done (008): budget-bills

budget bills article: a bill can wait for its amount (one line, at the release)

#### [=] api `claude-reports/claude-reports/2026-11-23/005-plus-ai-actions-50.md` — already true: f5fc118f (50 AI actions everywhere)

The help articles on daili.app say "Daili Plus gives 30" AI actions — the website
prompt `daili-website 2026-11-23/001` changes them to 50.

#### [x] web `claude-reports/claude-reports/2026-11-20/003-categories-per-list.md` — done (008): lists-categories "app.daili.app has them in **⋯** too."

lists-shopping: categories per list now also on the web (⋯ → Categories…)

#### [x] web `claude-reports/claude-reports/2026-11-20/004-shopping-2-look.md` — done (008): lists-shopping "**Recently bought**, urgent and **I'm going shopping** are on app.daili.app too."; the web switch: notifications-family (settings "or on app.daili.app" + the new going-shopping line), notifications-choose has the switch (006)

- lists-shopping: Recently bought, urgent and "I'm going shopping" now also on the web
- settings-notifications: new switch on the web

#### [x] web `claude-reports/claude-reports/2026-11-20/005-edit-shared-notes-member-colours.md` — done (008): notes-others-edit "On app.daili.app, you can switch on **Others can edit** and edit too."

- notes: "Let others edit" now also on the web
- colours: none

#### [=] web `claude-reports/claude-reports/2026-11-21/001-item-steps-data-row.md` — already true: lists-steps (8f80fac6) "On app.daili.app, you can add steps to to-dos you already have."

Help impact: new article lists-steps — the web shows the count and opens steps in the row

#### [-] web `claude-reports/claude-reports/2026-11-21/002-item-steps-panel-move.md` — skipped: the web question only comes when a to-do with steps goes to a shopping list, and the web (like the app) moves to-dos only to to-do lists (daili-web ItemEditForm.tsx:258-264), so it cannot show; no "move" sentence for steps (Ammar 2026-11-25)

Help impact: new article lists-steps — the web panel has the Steps block and asks before moving a to-do with steps to a shopping list

#### [x] web `claude-reports/claude-reports/2026-11-21/003-budget-bill-no-amount.md` — done (008): budget-bills "Same on app.daili.app."

Help impact: budget bills article — on the web too: "No amount yet" and "How much was it?" on Mark paid

#### [=] web `claude-reports/claude-reports/2026-11-22/002-cook-with-window-and-results.md` — already true: meals-cook-with (393b8810) "app.daili.app has it on Recipes too"

Help impact: new page /recipes/cook (help article meals-cook-with comes from the website prompt)

#### [-] web `claude-reports/claude-reports/2026-11-22/003-web-ai-gate.md` — skipped: its help impact is none

Help impact: none yet (004 brings the first AI button; help article meals-cook-with)

#### [=] web `claude-reports/claude-reports/2026-11-22/004-cook-with-photo-and-ai-ideas.md` — already true: meals-cook-with (393b8810)

Help impact: new page /recipes/cook — help article meals-cook-with (website prompt in this run)

#### [=] web `claude-reports/claude-reports/2026-11-23/001-cook-with-mic-and-small-fixes-262.md` — already true: meals-cook-with says "Chrome, Safari, Edge, not Firefox"

`meals-cook-with: "Say it" — no tile in Firefox; works in Chrome, Edge and Safari`. I checked
`daili-website/help/en/meals/cook-with.md:27`: it already says "Chrome, Safari, Edge, not Firefox",
so the text is now true again and needs no change.

#### [=] web `claude-reports/claude-reports/2026-11-24/008-meal-times-web.md` — already true: meals-meal-times (0535fe01) "On app.daili.app, you set the times in the same places", meal-settings has the web ⋯ line; the calendar part is 007

`meals-meal-times` (and the meal settings, plan-week and calendar-views articles at the release help sync). The web
lines are:

- Meal settings (web): each meal you plan shows its usual time next to its switch. Click it to change it. Past meals
  keep their time.
- Meal panel (web): the first row "Time" shows "Usual time" or "Own time". Click the time to change it for "Just this
  meal" or "This and future". "Use usual time" goes back. When you add a meal, you can pick its time.
- Calendar (web): in the day and week view, meals are dashed blocks at their hour, next to your events. A click opens
  the meal plan on that day.
- Calendar ⚙ → "Meals at their time" (under Meals, on by default): off = meals sit at the top of the day as before.
  The List view and the day panel always show each meal's time.

#### [=] web `claude-reports/claude-reports/2026-11-25/040-ai-apps-steps-per-app.md` — already true: anywhere-ai-apps (the web card has the same steps)

`anywhere-ai-apps`: the web card now shows one block per app (ChatGPT, Claude, Other AI apps), each with an open
button for ChatGPT and Claude, and a "Connect another app" summary once something is connected. The article stays
true. I checked `daili-website/help/en/anywhere/ai-apps.md`: its steps are the same as the card's
(ChatGPT: Apps → search Daili → connect; Claude: Customize → Connectors → Add custom connector, name it Daili,
paste, Add, Connect; then sign in, pick the family or group, Allow). The wording differs slightly ("pick" in the
article, "choose" on the card), but the meaning is the same. It does not name the new Open buttons, and it does
not need to.

---

## Final check (prompt 008 fills it)

- [x] No `#### [ ]` left in this file (count per part). — 008: 0 open; part 004 16 headings, 005 27, 006 47, 007 41, 008 46; all ticked
- [x] Every 1.18.0 article has a page only when `LIVE_APP_VERSION` >= 1.18.0, and `dist/help/<loc>.json` carries it. — 008: 12 articles, 25/25 json each; 0 pages at 1.17.0 (115 of 130 on pages), 25/25 pages each in a test build at 1.18.0 (127 of 130, +300 pages, 0 broken help links), then undone
- [x] The three hidden ones (`vault-sharing`, `calendar-two-way-outlook`, `calendar-connect-icloud`) still have `since: 99.0.0` and no `related:` link points to them. — 008: checked, no page folder either (also not at 1.18.0)
- [x] `help/routes-allowlist.json` has no `pending` route left for /move…, /focus, /habits/archived. — 008: `pending` is empty
- [x] `npm run check:help` and `npm run build` green; 25 languages complete; no "older than English" warning. — 008: help OK · 130 articles · 25 locales; build OK · 3759 pages
