# Help impact for 1.19.0 — everything the help sync must check

Written by Planning Claude (chat 79.3) on 2026-12-10, after the cut (`v1.19.0+27`) and the store builds. Input
for the website prompts `claude-prompts/2026-12-10/004` … `008` (this folder) and the app pictures prompt
`familyplanner-app/claude-prompts/2026-12-10/011-help-pictures-1-19-0.md`.

## How this file was made

- Every report in `familyplanner-app`, `familyplanner-api` and `daili-web` (`claude-reports/2026-11-29` and
  later; the 1.18.0 tag is 2026-11-30 11:14) was read for its `## Help impact` part. Plain "none" parts were
  dropped; "none" parts with a hint ("later", "when it ships", "round 2") were kept.
- Each kept part sits in EXACTLY ONE Part below (a script sorted them by keywords — a line can be in the "wrong"
  Part; then handle it anyway, or, if it clearly belongs to an article another Part owns, mark it
  `[>] moved to Part NNN` and write it under that Part's `### Moved here` heading — create it at the end of that
  Part).
- On top: the help items from the list (`#538 #646 #656 #682 #686 #698 #701 #709 #718 #774 #777 #792 #514 #533
  #813 #843 #844`), with their full note, in the Part of their area.

## Rules for the executor (every prompt)

- **Tick each `#### [ ]` heading** of YOUR Part: `[x] done` (you changed a help text), `[=] already true` (the help
  already says it, or a website commit since the tag already did it — name the commit), `[-] skipped: <why>` (not
  true in 1.19.0, a hidden feature, a picture only, …), `[P] picture only` (the text is fine, a picture is owed —
  also list it in your report's "Pictures owed"). Write the mark into this file and commit it with your prompt.
  Prompt 008 checks that no `[ ]` is left anywhere.
- **A report line is a HINT, not the truth.** The truth is the app code at `v1.19.0+27`
  (`../familyplanner-app`, words from `lib/l10n/app_<arb>.arb`; read with `git show v1.19.0+27:<path>`, or at HEAD
  when nothing changed since the tag) and the web code (`../daili-web`, main). Later reports can change what an
  earlier one said.
- **Help PICTURES are not taken in prompts 004–008.** Never take, add or change a picture file. A new article gets
  `mediaPending: <reason>`; a now-wrong picture goes into your report's **"Pictures owed"** list (article id,
  picture id, what it must show). The app prompt 011 takes them after 008.
- **Already done since the 1.18.0 tag — do NOT redo** (website commits; read their reports in
  `claude-reports/2026-1*/` when a line looks done): `268eeda7` Chat hidden topic · `b5beab8e` + `261edc23` pending
  routes `/chat`, `/chat/:id`, `/chat-off` · `8326fcc9` voice commands hidden article + privacy · `5b9b77a0`
  Contacts hidden topic · `ced80aad` stock scan / best-before / places hidden article · `f2f2e9a6` customer cards
  hidden article · `f5a8c6d0` Share Daili, get Plus · `efcc1c2c` time of day for habits and chores · `4a71c022` AI
  apps change and delete · `6430ff74` iCloud live · `359f114a` Outlook two-way article open · `55aad026` Plus on the
  web · `91ca7343` web Plus "Link" receipt · `80000fea` vault files stay on the phone · `ee91affc` chores on the
  wall · `175ef080` ChatGPT Plugins menu · `399a4ca3` Nutrition (hidden — stays hidden).

## What is ON in 1.19.0 (may be written as "you can")

Chat (server switch ON on store day) · Voice commands (ON on store day; Plus: 50 a day) · Contacts · Wish lists ·
Customer cards · stock lists with barcode scan, best-before dates and places · document scan (Documents) ·
Outlook two-way · Apple Calendar (iCloud) for everyone · Month widget + the lock-screen widgets · time of day for
habits and chores · Share Daili gift code · the new Delete account steps · App colour "Pick a colour" · the
Rating sheet after What's new · Snooze buttons on reminders · Today sheet round 2 · Calendar settings without the
"Add a calendar" sheet · side recipes · recipe sideways · the Home invite card · Apple Watch shopping + My to-dos.

## What is NOT on — never write it as live

Nutrition (build switch OFF — its 5 articles keep `since: 99.0.0`) · Tips (server switch OFF) · Siri on the Apple
Watch · "free forever" / the early-family promise (never in help) · iPhone widgets updating in the background ·
Minzi · prices. If a line only makes sense with one of these, mark it `[-] skipped: not on in 1.19.0`.

## Hidden articles that open in 1.19.0 (prompt 004 and 005 set `since: 1.19.0`, was `99.0.0`)

`chat/basics`, `chat/children`, `chat/photos-cards`, `chat/edit-delete-report` (004) · `start/voice-commands` (004) ·
`contacts/basics`, `contacts/from-phone`, `contacts/only-me-and-events` (004) · `lists/stock-scan`,
`lists/customer-cards` (005). Also remove their routes from "pending" in `help/routes-allowlist.json` in the same
commit (else the build goes red). Never bump `LIVE_APP_VERSION` (Ammar's store-day step).

## Part 004 — Chat, Voice commands, Contacts, Wish lists

### List items

#### [x] #844 Release 1.19.0 help sync: voice commands - unhide start-voice-commands + pictures, update start-home, account-plus, lists-shopping, lists-todos

→ done: start-voice-commands opened (since 1.19.0) and fixed (bar + Undo, to-dos, only a note has Undo after a delete); start-home (Say it + the microphone above +), account-plus (50 voice commands a day per person, not 5), lists-shopping + lists-todos (the microphone in the add field). Pictures → report "Pictures owed".

From website report 2026-12-10/003 (#642, chat 79.3). start-voice-commands: since 1.19.0 + pictures. start-home: the mic above + and 'Say it' in the + menu. account-plus: 50 voice commands a day with Plus. lists-shopping / lists-todos: the dictation mic in the add field. These are incomplete now, not false.

#### [x] #698 Help: new article 'Wish lists' (Lists - Wishes) + the Shopping screen article gets the Wishes group and the third '+' row

→ done: NEW lists-wish-lists; lists-shopping has the + rows Shopping list / Stock list / Wish list and the Wishes group. The Birthdays field "Whose birthday?" → moved to Part 006 (birthdays/* is Part 006's).

From the Help impact lines of app 021-025 and web 003 (#634). Article: make a list for yourself, add a wish with link, price, note; tick 'I got it'; the family marks 'I buy this' / 'Take back' and the wisher never sees it; secret gift ideas for a person; a list for a child without login; online only; not on widgets, watch, wall. Write it when the app release with wish lists is cut.
ROUND 2 (Help impact of app 2026-12-08/006-007 and web 2026-12-08/001, added by chat 53.6 on 2026-12-09):
- Wish lists article: a wish can have a photo (Add a photo / Change / Remove in the wish; the others see it small on the row and big when they open the wish). '+' in the add bar opens a new wish with name, link, price, note and photo (phone app; on the web the photo is added in the wish editor).
- Wish lists article: a birthday with a person shows 'See <name>'s wishes' (or 'No wishes yet - Add a gift idea'; on your own birthday 'Your wishes', only your own lists).
- Birthdays article: the new field 'Whose birthday?' on a birthday (Nobody / a member / a child without login; birthdays only; the name stays free text).

### Report lines

#### [=] app 2026-12-06/013-chat-entry-and-list.md

→ already true (268eeda7 chat-basics); opened here.

New screens `/chat` and `/chat/:id` (the help article comes in round 4).

#### [=] app 2026-12-06/014-chat-screen.md

→ already true (268eeda7 chat-basics); opened here.

The chat screen `/chat/:id` (round 4 writes the article; its words: "Private chat").

#### [=] app 2026-12-06/015-chat-groups-and-mute.md

→ already true (268eeda7 chat-basics: New group, Group info, Mute); opened here.

New sheet "New group", new screen "Group info" (and "Chat info" for the family chat), new sheet
"Mute this chat", new long-press menu in the chat list, new settings row "Chat" in Notification
settings. Round 4 writes the article.

#### [=] app 2026-12-06/016-chat-new-phone.md

→ already true (268eeda7 chat-basics "Yes, mine"); the vault articles quote no yes-card words.

- New: the new-phone state in the chat list ("This phone is new here", the grey rows, "Locked
  until this phone is allowed", the Home tile line "Waiting for a yes"). Round 4 writes the
  chat help article.
- `vault-documents` / `vault-photos`: the yes-cards ("Is this your new phone?", "{name} has a
  new phone") now name the chats — but only for families with chat on. Families without chat
  see the old words.

#### [x] app 2026-12-06/017-contacts-whatsapp-button.md

→ done: contacts-basics — Message (SMS), WhatsApp its own button.

`help/en/contacts/basics.md` (website) line 23 says: write a **Message** (SMS or WhatsApp). The new wording for the
website help sync should be "**Message** (SMS), **WhatsApp**". As the prompt says, the website is not changed here.
This only matters once Contacts is switched on.

#### [x] app 2026-12-06/019-fixup-contacts-event-icons-and-add-chip.md

→ done: contacts-only-me-and-events step 1 — Contact under Add.

`help/en/contacts/basics.md` (or the calendar article that lists the event sheet's Add chips): there is now a
"Contact" chip under Add when an event has no contact; it opens the Edit form at Contact. For the website help
sync, after the Contacts switch goes on. Website not changed here.

#### [x] app 2026-12-06/025-chat-push-keys-and-the-switch.md

→ done: chat-edit-delete-report — the text shows by default; switch off Show message text for only who wrote.

Notification settings: a new switch "Show message text" right under "Chat" ("The notification shows what a chat
message says. Off: only who wrote."). The chat hint changed to "New messages." (it said "never shows the text").

#### [x] app 2026-12-06/026-chat-push-android-draws-the-text.md

→ done: chat-edit-delete-report (same line).

Chat notifications on Android show the message text (switch in Settings → Notifications).

#### [x] app 2026-12-06/027-chat-push-iphone-extension.md

→ done: chat-edit-delete-report (same line).

Chat notifications on the iPhone show the message text ("Anna: Dinner is ready"). The switch is
Settings → Notifications → "Show message text". Off: only who wrote, as before.

#### [=] app 2026-12-06/039-chat-round-2-edit-and-delete-screens.md

→ already true (268eeda7 chat-edit-delete-report); opened here.

Chat — new: edit a message (15 minutes), delete a message for everyone, parents can delete any message. A deleted message shows "… deleted this message"; an edited one shows "edited". Copy text also works on a big emoji message.

#### [=] app 2026-12-06/040-chat-round-2-be-kind-report-hide.md

→ already true (268eeda7 chat-basics Be kind, chat-edit-delete-report Report / Hide); opened here.

Chat — new: the "Be kind" rules (shown before the first message, again under Chat info → "Chat rules"); Report a message (5 reasons, an optional note; Daili gets a copy of that message and the 5 before it — the only time Daili can read chat text; the sender is not told); Hide messages from a person (a grey line in their place, "Show" for now; show again for good by a long press on the line or Chat info → "Hidden people").

#### [=] app 2026-12-06/041-chat-round-2-parents-switch.md

→ already true (268eeda7 chat-children); opened here.

- Family screen, a member's row: new switch "May use chat" (parents only, for members with a login who are not parents). A tap on the row or the ⋯ item "May use chat" opens it. OFF = that member sees no chat and gets no chat notifications. The old messages stay. The line "You can't read groups you are not in." sits under it.
- What the child sees while it is off: no Chat tile on Home, no Chat in the tablet rail, and on a chat link or old notification a screen "Chat is off for you" with "Back".
- New screen `/chat-off`.

#### [x] app 2026-12-06/042-chat-round-2-is-writing-and-chat-copy.md

→ done: chat-basics (who is writing); chat-edit-delete-report (the copy is a text file made on the phone, never uploaded).

Chat — the bar's second line shows "… is writing" (e.g. "Anna is writing…") while someone types. Chat info — new row "Save a copy of this chat" (a text file made on this phone, shared through the share sheet, never uploaded).

#### [x] app 2026-12-07/019-voice-home-button-and-result-bar.md

→ done: start-voice-commands (the bar: tap to open, Undo), start-home.

`new: Voice commands`. A new Help article is owed (list #635). It should cover:
- the Home microphone above "+" and "Say it" in the Quick add menu (long press on "+");
- what you can say (shopping / to-do items, an event, a note, a meal, ticking an item off);
- the result bar with Undo (6 s), and a tap on it opens the new thing;
- 5 a day free, 50 with Plus;
- adults only (hidden after "I'm under 18").

#### [x] app 2026-12-07/020-voice-dictation-in-list-add-bar.md

→ done: lists-shopping, lists-todos (the microphone in the add field).

`lists`: a microphone in the add field — speak the item instead of typing.

#### [x] app 2026-12-07/022-wish-lists-shopping-screen-group-and-create.md

→ done: lists-shopping (+ rows, Wishes group), lists-wish-lists.

New screen `/lists/new?type=wish` ("New wish list"). The Shopping screen has a "Wishes" group,
and the "+" sheet has a third row "Wish list" (the "New" pill moved there from Stock). The
article comes in 025.

#### [x] app 2026-12-07/023-wish-lists-my-own-list-and-wish-sheet.md

→ done: lists-wish-lists.

New screen: the wish list (`/lists/:id` for your own wish list) and the wish sheet. The article comes in 025.

#### [x] app 2026-12-07/024-wish-lists-i-buy-this-ideas-and-child-lists.md

→ done: lists-wish-lists.

- The wish list for other members: "I buy this" / "You buy this" + "Take back" / "{name} buys
  this", the quiet line "Only {name} adds wishes here.", and the wish detail with "Open link".
- Ideas lists: the "{name} cannot see this list" pill and "Add an idea".
- Children's lists: everyone adds, ticks and marks.
- The article comes in 025.

#### [x] app 2026-12-07/025-wish-lists-deep-links-languages-full-suite.md

→ done: lists-wish-lists + lists-shopping.

- **NEW help article "Wish lists"** (Lists → Wishes):
  - make a list for yourself, and add a wish with a link, a price and a note; tick "I got it";
  - what the family sees: "I buy this" / "Take back". You, the wisher, never see who buys what;
  - secret gift ideas for someone: that person cannot see the list;
  - a list for a child without login: everyone adds and marks;
  - online only; not on widgets, the watch or wall screens.
- **Shopping screen article:** the "Wishes" group, and "Wish list" as the third kind in "+".

#### [=] app 2026-12-07/028-chat-round-3-reply-and-reactions-screens.md

→ already true (268eeda7 chat-photos-cards); opened here.

Chat — new: reply to a message (a tap on the small box jumps to the old message); react with one of 6 emoji, one per
person per message; a tap on the chip removes it; a long press on a chip shows who reacted.

#### [=] app 2026-12-07/029-chat-round-3-photo-screens.md

→ already true (268eeda7 chat-photos-cards); opened here.

Chat — new: send photos. A "+" button left of the text field opens "Take a photo" / "Choose photos" (up to 10 at
once). A preview lets you take one out, add more and write ONE text for all of them. "Locked" means the photos are
end-to-end encrypted like messages. "Place removed" means the phone removes where a photo was taken before it
sends it. A tap on a photo opens it full screen (swipe, zoom). "Save to phone" puts it into the phone's photos (on
old Android phones it opens the share sheet). Photos are free for everyone.

#### [=] app 2026-12-07/030-chat-round-3-daili-cards-full-suite.md

→ already true (268eeda7 chat-photos-cards); opened here.

Chat — new: "Send to chat" on an event (the third button on the event sheet), in a list's ⋮ menu (shopping, to-do and stock lists) and in a recipe's ⋮ menu. You pick one chat and can add a message. A tap on the card opens the thing. Others who may not see a private thing see "You cannot see this · It is private."; a deleted thing shows "No longer there · This … was deleted."

#### [=] app 2026-12-07/045-chatgpt-plugins-wording-full-suite.md

→ already true (175ef080 anywhere-ai-apps "Plugins").

anywhere-ai-apps: the app's ChatGPT card now says **Plugins** and its button opens chatgpt.com/plugins (the help
itself is changed in `../daili-website` 003 in the same run).

#### [>] app 2026-12-07/071-birthday-import-picker-screen-full-suite.md

→ moved to Part 006 (birthdays-import is Part 006's).

`birthdays-import`: on Android 17+ the import opens the phone's contact picker, no permission;
pick people, "Pick more people".

#### [=] app 2026-12-08/001-fixup-voice-phase-1.md

→ already true (8326fcc9 start-voice-commands: "tap them or Type it").

voice commands (article owed, #642): "Type it" also when the microphone is off

#### [x] app 2026-12-08/006-wish-lists-photo-new-wish-sheet-and-leftovers.md

→ done: lists-wish-lists (photo: Add a photo / Change / Remove; + opens a new wish).

#698 "Wish lists": a wish can have a photo (Add a photo / Change / Remove in the wish sheet; others
see it big when they open the wish), and "+" in the add bar opens a new wish with name, link, price,
note and photo.

#### [x] app 2026-12-08/007-celebrations-whose-birthday-and-wish-row.md

→ done: lists-wish-lists (Whose birthday? → the birthday shows their wishes). The Birthdays-article half → moved to Part 006 ("Moved here").

- `#698` "Wish lists" article: a birthday with a person shows "See <name>'s wishes" (or "No wishes yet ·
  Add a gift idea"; on your own birthday "Your wishes", only your own lists) — a tap opens the list, a
  small sheet when there are several, or a new wish list for that person.
- Birthdays article: the new field "Whose birthday?" on the birthday form (Nobody / a member / a child
  without login; birthdays only; the name stays free).

#### [x] app 2026-12-08/010-voice-confirm-card-and-result-bar.md

→ done: start-voice-commands (a card asks first; several fit → pick one; after a delete only a note has Undo; not for repeating or Google/Outlook/iCloud).

New: the voice help article (list #642) must say:
- change and delete by voice always ask first (a card with "Yes");
- if several things fit, you pick one;
- no Undo after a delete, except a note, which goes to Recently deleted and can be undone;
- not for repeating events and to-dos, and not for events from Google, Outlook or iCloud.

#### [x] app 2026-12-09/001-chat-outbox-give-up-after-a-day.md

→ done: chat-basics ("Not sent? Tap Try again …").

none — there is no chat article in the Help center yet (no chat help strings in the app), so nothing
describes "sending".

#### [x] app 2026-12-09/002-chat-delete-unsent-and-lock-waiting-phone.md

→ done: chat-basics (long-press an unsent message → Delete). The waiting-phone line is covered by "Until then the chats stay locked".

none — the Help center has no chat article yet (chat is behind the server switch). When one is written, it
should say: "A message that was not sent can be deleted: long-press it → Delete (or ✕ on a photo). A new
phone that waits for a yes cannot write yet — it shows why."

#### [x] app 2026-12-09/023-contacts-switch-on-by-default.md

→ done: the three Contacts articles opened (since 1.19.0).

`contacts` help: Contacts is now in every build — the Help center's Contacts pages (if any are planned
for 1.19.0) describe a live feature. The welcome screen row and the feature picker now show a Contacts tile/card.

#### [-] app 2026-12-10/001-contacts-older-android-phone-number-pick.md

→ skipped: replaced the same day by app 2026-12-10/007 (Android 16 and older ask for access, then all details come over).

`contacts`: on Android 16 and older, "From your phone" now picks a phone number. Only the name
and that one number come over (no email, address, birthday or photo), and people without a
number cannot be picked there. iPhone and Android 17+ are unchanged.

#### [=] app 2026-12-10/005-chat-round3-leftovers-before-switch-on.md

→ already true for "Save to phone" on Android 10 (268eeda7 chat-photos-cards); the photo-preview-stays-open and archived-list-card lines are left out for the 150-word cap (listed in the 004 report).

- chat help article (photos): on Android 10 and older, "Save to phone" opens the share sheet (pick Photos / Gallery there); Android 11+ and the iPhone save directly.
- chat help article (photos): if a photo message cannot be sent, the preview stays open with your photos and text, so you can try again.
- chat help article (cards): a card of an archived list opens the list; a card of a moved day of a repeating event shows that moved day.
- iPhone permission texts for Camera and Photos now name the chat (privacy text / store review notes may quote them).

#### [x] app 2026-12-10/007-contacts-older-android-asks-permission.md

→ done: contacts-from-phone (Android asks once; Try again / Open settings / Type it in; the note no longer says daili never asks).

`contacts`: on Android 16 and older, "From your phone" now asks once for access to your contacts (Android's
own question), then you pick one person and all their details come over. If you say no, a note offers
"Try again" / "Open settings" or "Type it in". iPhone and newer Android: unchanged, no question.

#### [-] api 2026-12-08/001-fixup-wish-lists-child-gets-a-login.md

→ skipped: left out of lists-wish-lists for the 150-word cap (a child who gets a login stops seeing the lists made for them); listed in the 004 report.

wish lists article: when a child gets their own login, the wish lists made for them become hidden
from them (the family still sees and edits them).

#### [>] web 2026-12-01/007-board-exercise-sound-wall-rules.md

→ moved to Part 008 (anywhere-wall is Part 008's).

`anywhere-wall` (daili-website) for all of phase 6: the tab list says **"Focus & Exercise"** — a hub with two cards,
the Focus timer and Exercise (one at a time); a new part **Exercise with the sloth**: three routines (Wake up, Full
body, Calm yoga), Easy / Medium / Hard, Pause / Back / Skip, "Show me how", "Well done!", nothing is saved (only the
level on this tablet); the **Sound** line adds the routine's beeps, voice and music (same Sound switch, never at
Night or in quiet hours); the **Night** line says automatic Night waits while a Focus timer or a routine runs.
Website not changed.

#### [=] web 2026-12-03/003-web-plus-rows-delete-csp.md

→ already true (55aad026 / 91ca7343: account-plus Manage billing; account-delete "cancel it first … Manage billing").

- account/plus: buy on the web; the row says where Plus was bought; Manage billing cancels, changes
  the card and gets invoices.
- account/delete: a web buyer must cancel the web subscription first, in Manage billing.
- Website part 5 writes them.

DONE

#### [x] web 2026-12-06/001-fixup-contacts-favourites-on-top.md

→ done: contacts-basics ("Favourites sit on top under Favourites").

`contacts-basics`: the help article does NOT match any more. `daili-website/help/en/contacts/basics.md:25`
says "With 6 or more contacts, favourites sit on top under **Favourites**." After this fix (and app
`2026-12-06/001`) favourites sit on top with any number of contacts. Suggested wording: "Favourites sit on
top under **Favourites**." (all languages). Not changed here — the website is another repo.

#### [x] web 2026-12-07/003-wish-lists-i-buy-this-ideas-child-push.md

→ done: lists-wish-lists ("on app.daili.app too"), lists-shopping.

New help article **"Wish lists"** — the same as the app's. On the web: the "Wishes" group on the
Shopping page, "New list" → "Wish list", "I buy this" / "Take back" on someone else's list, and
secret ideas lists that the person never sees.

#### [=] web 2026-12-07/009-chatgpt-plugins-wording.md

→ already true (175ef080 anywhere-ai-apps "Plugins").

anywhere-ai-apps — the web's ChatGPT block now says **Plugins** (help is changed in `../daili-website` 003 in the
same run).

#### [x] web 2026-12-08/001-wish-lists-photo-whose-birthday-and-leftovers.md

→ done: lists-wish-lists (photo, Whose birthday?). The Birthdays-article half → moved to Part 006.

- Wish lists article (#698): a wish can have a photo (Add a photo in the wish; others see it on
  the row and big in the wish); a birthday with a person shows "See Anna's wishes" / "No wishes
  yet · Add a gift idea" / "Your wishes".
- Birthdays article: the new "Whose birthday?" field on a birthday ("Nobody" by default).

## Part 005 — Lists (shopping, to-dos, stock, customer cards), Share & gift, Plus, Account

### List items

#### [x] #813 Help: 'Share Daili, get Plus' - the gift code is in the message; type it on Create family or in Settings in the first week (#571, app 2026-12-09/022)

(no note — the title says it)

#### [x] #656 Release: help 'Delete your account' rewritten for the new steps (6 answers, 3 steps, goodbye screen, hand over inside)

Article account-delete (daili-website/help/<lang>/account/delete.md, 25 languages). The app part is built and verified (app 2026-12-07/033-035, 8fd40f4d). What changed for the user: Delete account is now three steps (reason, a screen for that reason, confirm); 6 answers instead of 9; Skip this question; the owner of a family with other members sees First hand over your family before the steps; the end is a goodbye screen (signed out today, back until the date, deleted after). Goes live with the app release that carries the steps, not before.
Round 2 (#738, app 2026-12-08/011, cadf68b6): the owner hands over the family right inside Delete account (button 'Choose the new owner'); a plain member is made admin first, then owner. 'Go to {family}' stays as a text button. Step 3: 'Download my data' now sits in a bordered box (same words).

#### [x] #777 Release 1.19.0: help - App colour has a third choice 'Pick a colour' (any of the 15 family colours, this phone or this browser only, member colour unchanged) (#748)

Article help.account.appColour (app and web Help). From the Help impact lines of app 026 and web 002.

#### [x] #843 Release 1.19.0: Help account-feedback - one sentence about the new Rating sheet after an update (app 2026-12-10/009)

After an app update Daili may show a Rating sheet with Rate Daili / Send feedback / Not now, at most once every 120 days. Settings steps unchanged.

### Report lines

#### [=] app 2026-12-03/003-plus-web-store-texts.md — already true (55aad026: account-plus web purchase + one subscription per person; account-delete "cancel it first … Manage billing")

account/plus — website part 5: the help must say that Plus can be bought in the app or on the web; one subscription per person; a web subscription is managed and cancelled on app.daili.app. The delete-account help needs "cancel a web subscription first".

#### [x] app 2026-12-07/034-delete-account-steps-flow.md

account-delete: Delete account is now three steps (reason → a screen for that reason → confirm); 6
answers instead of 9; "Skip this question" (list #656).

#### [x] app 2026-12-07/036-share-reward-data-links-gift-code-field.md

new field on the create family screen ("Got a gift code from a friend?"). It opens a field for a friend's 8-letter gift code, and a snackbar says whether the code was saved, does not work, or is your own.

#### [-] app 2026-12-07/038-share-reward-happy-sheet-reward-screen-full-suite.md — skipped: account-share-gift is at the 150-word cap; the "Love Daili?" sheet and the "Great!" reward screen explain themselves (listed in report 005)

new — happy-moment share sheet "Love Daili?" (Share / Not now; at most once in 30 days, never on the rating day); new — full-screen reward screen when a friend's family counted ("Great!" closes; also opens from the reward push). Help article "Share Daili, get Plus" should mention both.

#### [x] app 2026-12-08/027-customer-cards-data-and-till.md

new screen `/customer-cards/:id` (the big card at the till: drawn barcode, full brightness, photo
one tap away). The help article is written by the website prompt of this run.

#### [x] app 2026-12-08/028-customer-cards-add-sheet-and-scan.md

new sheet "New customer card" / "Edit card" (scan, photo or typed number; colour; photo of the card;
"Only me"; delete) and the scan screen "Scan the card". The website help article of this run
describes them.

#### [x] app 2026-12-08/029-customer-cards-way-in-and-grid-full-suite.md

new screen `/customer-cards` (the cards grid) · new Shopping-screen row "Customer cards" (0 cards:
"Add a customer card"; cards: tap = the big card, "All" = the grid) · new wallet button in the top
bar of every shopping and stock list (→ the grid). The website help article "Customer cards" of
this run covers them.

#### [x] app 2026-12-09/016-stock-barcode-list-dates-item-sheet.md

`lists-stock`:
- the list is sorted by place, with "Use soon" on top;
- dates on the rows, and the "Add date" button;
- Place + Best before in the item sheet;
- "use soon" on the list card.

#### [x] app 2026-12-09/017-stock-barcode-scan-full-suite.md

`lists-stock`: the Scan button in the stock add bar; the scan flow ("Save · next", "n added", unknown code → type the name, the code is kept); a code already in the list → "Used up" / "Bought again" + a new best-before date.

#### [x] app 2026-12-09/022-fixup-share-gift-code-easy-to-find.md

`account-share-gift` ("Share Daili, get Plus"): the share message now contains the gift code as well as the link. Where to type a friend's code:
- on "Create family", in the gift card under the name;
- or later, in the family's first week, in Settings → "Got a gift code?" at the top (the share page's card still works too).

#### [x] app 2026-12-10/003-share-gift-waiting-sheet.md

Article "Share Daili, get Plus" (list #813): after a good gift code, a sheet now shows who the gift is from and the 3 days ("Open Daili on 3 different days", Day 1 ✓ · Day 2 · Day 3 · Gift, "2 more days"). The old "Gift code saved — the gift comes after 3 days" message is gone.

#### [x] app 2026-12-10/004-share-gift-waiting-home-card-settings-row.md

Article "Share Daili, get Plus" (#813): while the gift waits, a card at the end of Home and the "Got a gift code?" row in Settings show the days left ("Gift from Lena · 2 more days"; at 3 of 3 "Comes tomorrow morning"). Tapping either one opens the gift sheet. If the gift did not count, a note says so once, then both go away.

#### [x] app 2026-12-10/009-whats-new-sheet-and-rating-sheet.md

`account-feedback`: after an app update, Daili may now also show a Rating sheet with **Rate Daili** / **Send feedback** / **Not now** (at most once every 120 days). The article could add one sentence. The steps in Settings did not change.

#### [=] api 2026-12-07/020-share-reward-count-job-push-dashi.md — already true (f5a8c6d0, account-share-gift)

new — "Share Daili, get Plus" (the website article comes in its own prompt). Nothing changes in the apps yet.

#### [=] web 2026-12-06/002-web-plus-link-wording-ai-card.md — already true (91ca7343, account-plus "Link")

none. No help article quotes "Secure payment by Stripe". The help/legal texts in daili-website (#558)
already say that Stripe's checkout may show "Link".

#### [-] web 2026-12-07/006-gift-page-aasa-gift-plus-row.md — skipped: the report has no Help impact part; nothing in account-share-gift depends on the gift page or the web Plus row

(no section)

## Part 006 — Calendar, Today, Home, reminders & notifications, Family, Birthdays

### List items

#### [x] #538 Help at the release help sync: start-today - gear opens Today settings (#529) + round 2 new look of the Today sheet (#288) + new picture

From app 2026-12-02/007 Help impact. Article start-today: a gear next to the X on the Today sheet opens Today settings: how often Today shows, weather on Today, temperature unit. Each saved at once; 'All settings' opens the big Settings screen.
2026-12-09 (chat 73.10) - round 2, Help impact of app 2026-12-09/018-020 (rides 1.19.0, only if phone check #814 passes): the Today sheet has a new look. Today's birthdays are a line on top, above the day. Free time shows between plans ('1 h 30 min free', from 30 min) and 'Free now · 50 min' when nothing is on. What is on now says how long it still lasts ('Now · 1 h 20 min left'). Meal rows show a picture (the recipe photo, or the meal drawing). To-dos without a time are chips in one row you swipe sideways: tap the circle = done, tap the words = open. Habits stay a group; Shopping is one row 'Shopping · N things to buy'. No 'Any time today' heading any more. The start-today PICTURE must be shot new.

#### [x] #686 Help: reminder notifications have Snooze buttons (15 min, 1 hour) - calendar-reminders + to-do reminders articles; on Android also with the app closed (#633, at the release help sync)

Calendar reminders article: an event reminder notification has two buttons, Snooze 15 min and Snooze 1 hour; a snoozed reminder can come after the event has started, until it ends; on iPhone the countdown island has no Snooze yet (#641). To-do reminders article: Done, Snooze 15 min, Snooze 1 hour. Both: on Android the buttons show with the app closed too. On iPhone: long-press the notification to see the buttons.

#### [x] #774 Release: help for Lucas fixes - drag to sort calendar categories, celebration chips + holiday row in the month view (#745 #746 #744)

Articles: calendar-categories (drag a category by its handle into your own order; same order for the whole family; it is the order in the event form's picker and the calendar filter). calendar-views (month view: birthdays, anniversaries and other celebrations show as a chip with emoji + name in their colour, no small cake next to the date; a long event keeps its line on a public holiday). birthdays-add (if it says where a birthday shows: a chip with the name in the month view).

#### [x] #792 Help: Calendar settings has no 'Add a calendar' sheet any more - re-shoot 3 help shots + new steps in the help articles

From app 2026-12-09/005 (#765). Re-shoot help shots calendar-link-only-me, calendar-other-calendars, calendar-phone-calendars. Articles (connect Google, Outlook, Apple iCloud, link 'Only me', .ics import, phone calendars): steps now 'Calendar settings > scroll to Add a calendar > tap the row'. Row names: 'Add from a link' (was 'Subscribe with a link'), 'Import from a file (.ics)'. Release help sync.

#### [x] #701 Help at the release help sync: Home invite card 'Still only you in …?' in the family-invite article + help shot for help.family.homeInviteCard (#648)

Help impact (app 044): family-invite gets the new Home card 'Still only you in …?' with Invite (opens the invite screen) and 'I use Daili alone' (stays away for this family on this phone; X = away 7 days). New anchor help.family.homeInviteCard on the Invite button. Its shot needs a new help-shots state 'admin alone in a family older than 24 h'; then drop the key from _waitingForShots in test/tool/help_shots_keys_test.dart.

### Report lines

#### [x] app 2026-12-02/007-settings-in-place-today-gear.md

`start-today`: a gear next to the X opens Today settings: how often Today shows, weather on
Today, temperature unit (each saved at once; "All settings" opens the big Settings screen).

#### [x] app 2026-12-07/011-reminder-snooze-buttons.md

- calendar reminders article: a reminder notification has Snooze buttons (15 min, 1 hour)
- to-do reminders article: a reminder notification has Snooze buttons (15 min, 1 hour)

#### [x] app 2026-12-07/013-reminders-android-draws-them.md

- Calendar reminders article: on Android the buttons (Snooze 15 min, Snooze 1 hour) show with
  the app closed too.
- To-do reminders article: on Android the buttons (Done, Snooze) show with the app closed too.

#### [=] app 2026-12-07/035-delete-account-owner-first-and-goodbye.md — already true (e9e6cde4: account-delete "First tap Choose the new owner", goodbye screen with the dates)

account-delete: the owner of a family with other members now sees "First hand over your family" before the
steps; the end is a goodbye screen (signed out today, back until <date>, deleted after) (list #656).

#### [x] app 2026-12-07/044-starter-alone-card-home-card-full-suite.md

`family-invite`: a new Home card "Still only you in …?" with **Invite** (opens the invite screen)
and **I use Daili alone** (the card stays away for this family on this phone; ✕ = away for 7
days). New help anchor `help.family.homeInviteCard` (on the Invite button). It has no screenshot yet
(see Open items).

#### [-] app 2026-12-07/060-home-ask-cards-seen-and-take-turns-full-suite.md — skipped: optional; start-home stays true and is at 149 of 150 words

`start-home`: still true ("After your first day, a card says so. X hides it for 30 days."). It
could add one sentence: "A card you leave alone for 3 app opens steps aside for 7 days, so the
next one gets its turn." Optional.

#### [-] app 2026-12-07/070-birthday-import-picker-plugin-and-gateway.md — skipped: its Help impact is "none" (no screen changed; 071 carries the line)

none. No screen changed. The import screen switches in 071, and that report carries the Help line.

#### [-] app 2026-12-07/091-shift-types-24-hours-no-double-save-reorder-heals.md — skipped: its Help impact is "none"; calendar-shift-plan never says start and end must differ

none — the article `calendar-shift-plan` (`daili-website/help/<loc>/calendar/shift-plan.md`) never
says start and end must differ, so it stays true. It could later mention 24-hour shifts, but nothing
in it is wrong now.

#### [=] app 2026-12-08/011-delete-account-hand-over-inside.md — already true (e9e6cde4: account-delete, Choose the new owner inside Delete account)

account-delete: an owner hands over the family right inside Delete account ("Choose the new owner"); a plain member is made admin first (list #656).

#### [x] app 2026-12-08/016-month-grid-holidays-and-celebration-chips.md

`calendar-views`: in the month view, birthdays, anniversaries and other celebrations now show as
a chip with their emoji and name (in the celebration's colour), no longer as a small cake next to
the day number. A long event keeps its line on a public holiday. `birthdays-add`: if it says where
a birthday shows in the calendar, it now appears as a chip with the name in the month view.

#### [x] app 2026-12-08/017-event-categories-drag-to-sort.md

`calendar-categories`: new — on the Categories screen you can drag a category by its handle (⋮⋮ at
the end of the row) into your own order; the order is the same for the whole family and is the
order in the event form's category picker and the calendar filter.

#### [=] app 2026-12-08/026-app-colour-pick-a-color.md — already true (e9e6cde4: account-preferences, Pick a color)

`help.account.appColour` (Appearance → App color): a third choice "Pick a color" — any of the 15 family
colours, only on this phone; it does not change your member colour.

#### [x] app 2026-12-09/005-calendar-settings-add-rows-with-icons.md

- `calendar-link-only-me` (help shot): its tap is now `["add-calendar-link"]` (the runner scrolls to the row by itself). **Re-shoot it.** The row is now called "Add from a link" (was "Subscribe with a link").
- `calendar-other-calendars` and `calendar-phone-calendars` (help shots on `/calendar/settings`): the screen layout changed (two cards, tiles), so **re-shoot them** too.
- Help articles whose steps say "tap Add a calendar, then …" need new steps: now "Calendar settings → scroll to Add a calendar → tap the row". By topic: connect Google Calendar, connect Outlook, Apple Calendar (iCloud), subscribe to a calendar link ("Only me" link), import an .ics file, show phone calendars. The link row's new title is "Add from a link"; the file row's is "Import from a file (.ics)".
- New UX shots in `tool/ux-shots.json`: `calendar-settings-add`, `calendar-settings-add-dark`. No `calendar-settings-add-linked`: no harness variant has a linked Google account (`otherCalendars` only offers Google, nothing connected).

#### [=] app 2026-12-09/015-stock-barcode-data-places-switch.md — already true (e9e6cde4: lists-stock-scan places card, ⋯ Places, Best-before reminders switch)

`lists-stock`: places (starter card, ⋯ Places, the sheet); new switch row in Notifications.

#### [x] app 2026-12-09/018-today-sheet-free-time-and-time-left.md

`start-today`: the Today sheet now shows free time between things ("1 h 30 min free", "Free now · 50 min") and
how long the running thing still lasts ("Now · 1 h 20 min left").

#### [x] app 2026-12-09/019-today-sheet-birthday-line-todo-chips-shopping-row.md

`start-today`: birthdays now show as their own line at the top of the Today sheet, above the day.
To-dos without a time are chips in one row that you swipe sideways: tap the circle = done, tap the
words = open the to-do. Shopping is one row "Shopping · N things to buy". There is no "Any time today"
heading any more.

#### [x] app 2026-12-09/020-today-sheet-meal-picture-full-suite.md

Today help article (and its picture): the Today sheet has a new look — today's birthdays as a line on top,
"… free" rows between plans and "Free now · …", "Now · … left" on what is on now, a picture on meal rows
(recipe photo or meal drawing), to-dos as chips (tick the circle, tap the words to open), Habits as a group,
Shopping as one row, and no "Any time today" label any more.

#### [=] api 2026-12-09/006-mcp-change-delete-tools.md — already true (4a71c022: AI apps change and delete)

`AI apps (daili.app help) + FAQ: the AI can now change or delete one event, to-do or shopping item at a time (it asks first); repeating things, shifts and synced calendars stay untouched` — the website prompt (004) covers it.

#### [x] web 2026-12-07/005-invite-page-tap-the-link-again.md

family-invite: the invite page now says to tap the link again after the install

#### [-] web 2026-12-07/015-tips-switch-adults-only-new-hint.md — skipped: its Help impact is "none"; notifications-tips stays true

none. `notifications-tips` (`../daili-website/help/en/notifications/tips.md`) does not quote the old hint and does not
say the web shows the switch to everyone. Its line "On app.daili.app, it's in the notification settings too." is still
true for adults. Optional later: add "Only adults see this switch."

#### [=] web 2026-12-07/017-delete-account-dialog-three-steps.md — already true (e9e6cde4: account-delete web line)

account-delete (list #656 rewrites it with the app release): on the web, Profile → Account → Delete account is the
same three steps as the phone (reason or skip → a screen for that reason → confirm with the typed word). An owner of
a family with other people sees "First hand over your family" first. Help and feature links open in a new tab. A
web Plus buyer is reminded to cancel in Manage billing. The end is a goodbye with the date the account is gone for
good, and OK signs out.

#### [=] web 2026-12-08/002-app-colour-pick-a-colour.md — already true (e9e6cde4: account-preferences "on app.daili.app too")

`help.account.appColour`: a third choice "Pick a colour" — any of the 15 family colours, only in
this browser; it does not change your member colour.

### Moved here

#### [x] (from Part 004) app 2026-12-07/071-birthday-import-picker-screen-full-suite.md

`birthdays-import`: on Android 17+ the import opens the phone's contact picker, no permission;
pick people, "Pick more people".

#### [x] (from Part 004, #698 round 2 + app 2026-12-08/007 + web 2026-12-08/001) Birthdays article: "Whose birthday?"

The birthday form has a new field "Whose birthday?" (Nobody by default / a member / a child without login; birthdays
only; the name stays free text). A birthday with a person shows "See <name>'s wishes" (or "No wishes yet · Add a gift
idea"; on your own birthday "Your wishes", only your own lists). Part 004's new article `lists-wish-lists` already
says "On a birthday, pick the person under **Whose birthday?** The birthday then shows their wishes." A `related:`
link from a birthdays article to `lists-wish-lists` would fit (Part 004 left birthdays/* alone).

## Part 007 — Widgets, Apple Watch, Documents & photos (vault), welcome screen, Weather, Nutrition (stays hidden), anything not in another Part

### List items

#### [x] #709 Release: widgets help article (new look, Month, scroll lists, calendar Show filter), store shots, Android picker PNGs (#455 #402 #80 #429)

Home widgets got a new look (13 sizes) and the lock screen got 3 new widgets (Today, Dinner, Birthday) + box sizes for To-dos and Shopping. Help impact lines are in reports 2026-12-07/047-059 and 099-103. Android preview PNGs: calendar, habits, shopping, todo, meals in drawable-nodpi + drawable-night-nodpi. Do it after Ammar's phone checks say the look is right.
2026-12-09 (#402 Month widget, app 2026-12-08/018-021): help article gets the Month widget - iPhone Large (iPad also Extra Large); Android 4x4, resizable down to 3x3 (dots on a narrow tile); '<' '>' switch the month inside the widget (last month ... 3 ahead), 'Today' or the month name goes back; tap a day opens it in the calendar; '+' adds an event; Android only: 'Background' 100/75/50/25/0 % in the widget settings. Exact text: report 021 'Help impact'. Also: Android 8-11 picker preview PNG for the Month widget + store shots of it.
2026-12-09 (#80 scroll lists, app 2026-12-09/008-012, chat 73.6): on Android the medium and tall Calendar, To-dos, Shopping, Habits widgets (and the narrow tall To-dos, Shopping, Habits) and the medium Next up widget now scroll - swipe through every item, no '+N more'; tick right in the list in To-dos, Shopping, Habits. Small widgets do not change. iPhone: nothing changes (Apple widgets cannot scroll). Exact text: report 012 'Help impact'. Picker previews (XML + PNG) of Calendar, To-dos, Shopping, Habits, Next up still show the old fixed look - redo them.
2026-12-09 (#429 calendar filter, app 2026-12-09/013-014): the Calendar widget hides events that are over, and has a 'Show' setting (Everyone / Mine + no one assigned / Only mine) - iPhone: touch and hold the widget, Edit widget; Android: long-press the widget, settings. Exact text: report 014 'Help impact'. Do it after phone check #799.

#### [x] #682 Help at the release help sync: Apple Watch - shopping page lists all shopping lists, My to-dos shows mine + nobody's with any date (#649) + new watch pictures (tool/watch-shots.sh)

(no note — the title says it)

#### [x] #533 Help pictures: new shots for vault-photos and vault-documents (glass folders), alt text 'folder cards' becomes 'glass folders' — alt texts now say "glass folders" (vault-documents, vault-photos), all locales; pictures owed

The texts stay true. Only the pictures show the old white cards. Do it at the next release help sync. Optional text: 'All photos is the first folder and shows ...'.

### Report lines

#### [x] app 2026-11-30/007-welcome-floating-tiles.md

none (nothing shipped). When the screen ships: first start: 4 slides → one welcome screen.

#### [x] app 2026-11-30/009-welcome-floating-tiles-own-tilt.md

first start: 4 slides → one welcome screen (tap a tile to see what a feature does; "Get started"
and "I already have an account").

#### [=] app 2026-11-30/010-welcome-old-slides-cleanup.md — already true (no article describes the tablet sign-in panel)

tablet sign-in panel picture → still feature tiles (no article text changes).

#### [=] app 2026-11-30/012-welcome-all-tiles-scroll.md — already true (its Help impact is "none")

none (no Help article talks about the welcome screen; Planning Claude checked this on 2026-11-30)

#### [x] app 2026-12-02/003-glass-folders-photos.md

`vault-photos`: the text stays true ("All photos shows the photos of every album together";
⋮ → Edit / Delete), but its picture `vault-photos` shows the old white album cards — it needs a
new screenshot at the release help sync. Optional text tweak: "**All photos** is the first
folder and shows …".

#### [x] app 2026-12-02/004-glass-folders-documents.md

`vault-documents`: the text stays true (folders, ⋮ → Edit / Delete), but its picture shows the
old white folder cards and its alt text says "folder cards" — new screenshot (and alt text
"glass folders") at the release help sync. `vault-photos` needs its new picture too (report 003).

#### [P] app 2026-12-02/006-fixup-glass-folders.md — picture only (#533)

pictures only (#533). The help text stays true: `vault-photos` / `vault-documents` say "A small
tag marks albums / folders shown only in this one" and never say where the tag sits. Their
pictures (and the alt texts "album cards" / "folder cards") are already owed in #533. The new
shots should show the tag inside the folder and a document picture.

#### [P] app 2026-12-02/009-fixup-glass-folders-front-line.md — picture only (#533)

pictures only (#533) — the new folder shots should show the thin line on the front photo. No
help text changes.

#### [x] app 2026-12-06/002-vault-share-from-inside.md

`vault-sharing`: "Share with family" and "Stop sharing" are also in the ⋮ menu inside the folder / album.

#### [x] app 2026-12-06/003-vault-loading-sign.md

`vault-sharing`: a shared file shows a loading sign while this phone loads it; the clock means "waits for a family phone".

#### [x] app 2026-12-06/004-vault-sync-on-open-and-pull.md

`vault-sharing`: pull down in a shared folder / album to check for new files.

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-06/031-nutrition-setup-entry-points.md

- new screen `/nutrition` (the setup, Welcome back, the simple Today) — hidden behind the release switch
- new screen `/nutrition/settings` — hidden behind the release switch
- Settings → Home screen: a new "Nutrition" row (only while the switch is on)
- Onboarding picker: a new "Nutrition" card (adults, only while the switch is on)
- The help rows link to the article ids `nutrition-scan` (web `nutrition/scan`) and
  `nutrition-support` (web `nutrition/support`). These articles must exist before the release.

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-06/032-nutrition-today.md

- new screen `/nutrition` (the diary day: week strip, ring, meals, + sheet, quick add, care card).
  Hidden behind the release switch.

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-06/033-nutrition-camera-barcode.md

new screen `/nutrition/scan` (hidden behind the release switch).

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-06/034-nutrition-result.md

new screen `/nutrition/entry/:id` (hidden behind the release switch). The help article
`nutrition-scan` should explain: the range and "Changed by you", the swap chips, "Often
forgotten", and "Report this result" (sends what the AI answered, never the photo).

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-06/035-nutrition-meal-plan-recipes.md

recipe page — a "Nutrition per portion" card; meal plan — a "Log" button on today's meals; both only on a phone with Nutrition on (hidden behind the release switch).

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-06/036-nutrition-polish.md

- new screens `/nutrition`, `/nutrition/scan`, `/nutrition/entry/:id`, `/nutrition/settings`;
- a "Nutrition per portion" card on the recipe page;
- a "Log" button on today's meals in the meal plan.

All of them are hidden until the release switch is on. Help articles: website prompt `005-nutrition-help`. The app's Nutrition `help.*` keys have no help shots yet. They are listed in `test/tool/help_shots_keys_test.dart` `_waitingForShots`, and the release that turns the switch on must add the shots and remove that entry.

#### [-] skipped: not on in 1.19.0 (Nutrition stays hidden, its 5 articles keep `since: 99.0.0`) app 2026-12-07/006-fixup-nutrition-round-1.md

`nutrition-estimates`: the Nutrition settings row "How the estimates work" now opens the estimates
article (web `nutrition/estimates`) instead of the scan article.

#### [x] app 2026-12-07/008-documents-scan-document.md

`vault-documents`: the Add sheet has a new 4th row, "Scan document". It opens the phone's scanner and
saves all pages as one PDF in the folder. The article needs one line about it.

#### [x] app 2026-12-07/031-watch-todos-mine-and-nobodys-any-date.md

watch / to-dos help (if an article describes the watch's "My to-dos"): the page now also shows to-dos
without a date that belong to nobody, and to-dos due later than a week (with a short date), up to 50,
then "+N".

#### [x] app 2026-12-07/032-watch-shopping-list-of-lists.md

- Apple Watch help article: the shopping page now starts with all your shopping lists — tap one to
  open it, "‹ Shopping" goes back; the list opened last has a dot; Siri's "Add to my Daili list"
  adds to the list you opened last. My to-dos (031): shows to-dos that are mine or belong to nobody,
  with or without a date, up to 50, the rest as "+N".
- Store / help watch pictures: re-run `tool/watch-shots.sh` to show the list of lists (the
  `shopping` shot is now level 1; `-DailiWatchDemoPage shopping-list` shows an opened list if a
  picture of level 2 is wanted — it is not in the script's shot list).

#### [=] app 2026-12-07/048-widgets-ios-calendar.md — already true (no article describes the "Today / Coming up" columns or a widget size)

`none` for the in-app Help screens — the widget look changed (one list in the medium size, green bar
for the running event), but nothing a user does is different. If the Help center has a widget
picture or describes the "Today / Coming up" columns, that text is now out of date.

#### [=] app 2026-12-07/049-widgets-ios-habits.md — already true (no article describes the Habits widget look)

`widgets` (Habits widget article, if it describes the look): medium now shows a big ring on the
left and one list of habits on the right; when all habits are done the widget shows a full ring
with a check and confetti; the words "All done for today!" are no longer on the iPhone widget.

#### [-] app 2026-12-07/050-widgets-ios-shopping-todos.md — skipped: optional "Family" group line; anywhere-widgets-settings is at the 150-word cap (listed in report 007)

`none` for the in-app Help screens: nothing a user does is different (ticks, "+", settings all
work as before). New for the user to see: the large To-dos widget on a "Mine" setting now also
shows the family's to-dos in a "Family" group. If the Help center describes what the To-dos
widget shows, add that line.

#### [=] app 2026-12-07/051-widgets-ios-nextup-dinner.md — already true (its Help impact is "none")

`none` — only the widget look changed; nothing a user does is different.

#### [=] app 2026-12-07/052-widgets-android-calendar.md — already true (no article describes the columns)

`none` for the in-app Help screens — the widget looks different (one list in the medium size, green
bar for the running event), but nothing a user does is different. If the Help center shows a widget
picture or describes the "Today / Coming up" columns, that text is out of date (same note as 048).

#### [=] app 2026-12-07/053-widgets-android-habits.md — already true (no article describes the Habits widget look)

`widgets` (Habits widget article, if it describes the look): on Android too, the medium size now
shows a big ring on the left and one list of habits on the right, and when all habits are done
the widget shows a full ring with a check and a little confetti.

#### [-] app 2026-12-07/058-widgets-android-shopping-todos.md — skipped: same optional "Family" line as 050 (word cap)

`none` for the in-app Help screens: ticks, "+" and settings all work as before. New for the user
to see: the large To-dos widget set to "Mine" now also shows the family's to-dos in a "Family"
group (on both phones now). If the Help center describes what the To-dos widget shows, add that
line.

#### [P] app 2026-12-07/059-widgets-android-nextup-dinner-full-suite.md — picture only (anywhere-widgets hand-made home-screen shot, new look)

For the whole series 047–059: no Help article shows a picture of a widget size. `anywhere-widgets`
only has a planned picture (`mediaPending: hand-made screenshot of the phone home screen with daili
widgets`) — take it with the new look. No article text describes how a size looks, so nothing is
wrong now. One new thing users can see (from 050 / 058): the large To-dos widget set to "Mine"
also shows the family's to-dos in a "Family" group — `anywhere-widgets` or
`anywhere-widgets-settings` could add one line about it. Everything users DO (ticks, "+",
settings) is unchanged.

#### [=] app 2026-12-07/090-weather-texts-unused-keys-sheet-x-save-to-row.md — already true (start-weather checked sentence by sentence at the tag)

none — no help article quotes the weather setting; the texts only appear in Settings, the Today
settings sheet, the setting's info sheet and the Weather screen.

#### [x] app 2026-12-07/100-lock-widgets-circles-and-signed-out.md

`widgets` help article: the lock-screen circles look different — To-dos shows a small list and
the number, Shopping a cart and the number, Habits a ring with "4/9"; signed out they show a dash.
If the article describes or shows the old circles, it needs the new look.

#### [x] app 2026-12-07/101-lock-widgets-next-up-box-and-line.md

`widgets` article (lock-screen part): the Next up box now shows the time big on the left and the
name on two lines; the Next up line by the date starts with a calendar icon and the time.

#### [x] app 2026-12-07/102-lock-widgets-boxes-today-todos-shopping.md

`widgets` article (lock-screen part): three new lock-screen boxes — Today (next three events of
today), To-dos (how many are due + the first two names) and Shopping (the list, the number, the
things). To-dos and Shopping now come in two sizes in the lock-screen gallery (circle and box).

#### [x] app 2026-12-07/103-lock-widgets-boxes-dinner-birthday-full-suite.md

`widgets` article (lock-screen part): five new lock-screen boxes on the iPhone — Today, To-dos,
Shopping, Dinner (tonight's dinner) and Birthday (the next birthday, how many days, "turns 8") —
and the new look of the circles (To-dos list sign, Shopping cart, Habits ring; dimmed with "–"
when signed out). To-dos and Shopping come in two sizes (circle and box).

#### [x] app 2026-12-08/021-month-widget-android-background-full-suite.md

widgets help article: add the Month widget — iPhone Large (and Extra Large on the iPad);
Android 4×4, resizable down to 3×3 (dots on a narrow tile); "<" ">" switch the month inside the
widget (last month … 3 ahead), "Today" or the month name goes back; tap a day to open it in the
calendar; "+" adds an event; Android only: "Background" (100 / 75 / 50 / 25 / 0 %) in the
widget's settings (long-press → settings / Reconfigure).

#### [x] app 2026-12-08/030-documents-scan-buttons-and-edge-cut-xml-ok.md

`vault-documents`: Scan buttons on the Documents screen (it asks for the folder after the scan)
and inside a folder (above +); scanned pages are trimmed a little at every edge.

#### [x] app 2026-12-09/008-widgets-scroll-data-helper-calendar.md

widgets article: on Android the medium and tall Calendar widget scrolls — swipe through every event of
the next two weeks; no "+N more" on those sizes.

#### [x] app 2026-12-09/009-widgets-scroll-todos.md

widgets article: on Android the medium and tall To-dos widget scrolls — swipe to your last to-do; ticking a to-do works right inside the list.

#### [x] app 2026-12-09/010-widgets-scroll-shopping.md

widgets article: on Android the medium and tall Shopping widget scrolls — swipe to the last item; tick items right in the list. The medium Shopping widget shows one column now (it had two).

#### [x] app 2026-12-09/011-widgets-scroll-habits.md

widgets article: on Android the medium and tall Habits widget scrolls — swipe to your last habit; ticking a habit works right inside the list.

#### [x] app 2026-12-09/012-widgets-scroll-nextup-full-suite.md

widgets article: on Android the medium and tall Calendar, To-dos, Shopping and Habits widgets (and
the narrow tall ones for To-dos, Shopping and Habits), plus the medium Next up widget, now scroll:
swipe through every item instead of "+N more". In To-dos, Shopping and Habits you can tick right in
the list without opening the app. The small widgets do not change. On the iPhone nothing changes:
widgets there cannot scroll, so they still show what fits and "+N more".

#### [x] app 2026-12-09/013-calendar-widget-filter-data-android.md

widgets article (Android part): the Calendar widget hides events that are over, and has a "Show"
setting (Everyone · Mine + no one assigned · Only mine) in its settings (long-press → settings /
"Reconfigure").

#### [x] app 2026-12-09/014-calendar-widget-filter-iphone-full-suite.md

widgets article: the Calendar widget hides events that are over, and has a "Show" setting (Everyone ·
Mine + no one assigned · Only mine) — iPhone: touch and hold the widget → Edit widget; Android:
long-press the widget → settings.

#### [=] api 2026-12-07/040-shift-types-allow-24-hours.md — already true (calendar-shift-plan never says start and end must differ)

none — no help text in this repo says start and end must differ (searched `resources/` and
`lang/`). The help center on daili.app lives in another repo; Planning Claude should check its
shift article for a line like "end must be after start".

## Part 008 — Habits, chores & rewards, time of day, Exercise, Focus, buddy, Meals & recipes, Notes, the wall screen

### List items

#### [x] #514 Help: wall articles - Settings button, the '+' in the Habits head, the tick card (anywhere-wall, anywhere-wall-tick)

→ done: anywhere-wall (Focus & Exercise tab, Settings with Sound / Language / Leave the family board, Night = the pairing parent's quiet hours, Cook with sides), anywhere-wall-tick (Your turn / First one, Undo not on repeating to-dos, later rows lighter "from 17:00", long columns scroll, the + in the column head, limited rewards, party once a day, Settings → Sound), NEW anywhere-wall-focus (Focus timer + Exercise with the sloth, sounds, Night waits, nothing saved).

Wall display phase 2 (#508, web f732179) moved Sound and the way out into one Settings button at the bottom of the left bar. Two help articles (repo daili-website) still speak of the old buttons:
- anywhere-wall (help/en/anywhere/wall.md line 29): "tap the exit icon at the bottom left, hold Hold to leave" -> now: tap Settings at the bottom left, then "Leave the family board", then hold.
- anywhere-wall-tick (help/en/anywhere/wall-tick.md line 22): "The sound button at the bottom left mutes the game sounds" -> now: the Sound switch inside Settings.
Phase 3 (#508, web b40b99a + eb58626) adds two more lines in anywhere-wall-tick:
- line 20: "**Reward** under a column adds one" -> now: the round "+" in the column's head adds one.
- line 16: "**Undo** shows for 5 seconds" is still true; it could add: on Habits it shows inside that person's column, above the buddy.
All languages of both articles. Only after the web deploy of phase 3.
2026-11-30 (chat 12.10): phase 4 (web 005, the moving clips) adds no new help line - the articles never say the buddy uses only still pictures. The wall-tick.md line 22 sound line above is still the one to fix.
2026-12-01 (chat 12.12): phase 5 (web 2026-12-01/001-003, the Focus tab) adds to anywhere-wall: the list of the wall's tabs (Home ... Habits) gets Focus - a timer with a buddy picked on the timer, nothing saved about a person; while it runs, the Focus item in the left bar shows the time. Sound line (wall-tick or wall): the end of a Focus round plays a soft sound (same Sound switch, quiet at Night). Night line: automatic Night waits while a Focus timer runs. Only after the web deploy of phase 5. Phase 6 (Exercise + the Focus and Exercise hub) will change the same tab line again - doing both at once after phase 6 is fine.
2026-12-02 (chat 12.14): phase 6 (web 2026-12-01/004-007) changes anywhere-wall again - do P5 + P6 together, after the web deploy: the tab list says 'Focus & Exercise' (not 'Focus') - a hub with two cards, the Focus timer and Exercise, one at a time. New part 'Exercise with the sloth': three routines (Wake up, Full body, Calm yoga), Easy / Medium / Hard, Pause / Back / Skip, 'Show me how', 'Well done!'; nothing is saved (only the level, on this tablet). Sound line: the routine's beeps, voice and music follow the same Sound switch, never at Night or in quiet hours. Night line: automatic Night waits while a Focus timer or a routine runs. Source: web report 007 'Help impact'.
2026-12-02 (chat 26.4, #545): website ee91affc added chores to anywhere-wall-tick + habits-chores, but the 150-word cap made it CUT these old English facts (the translations still have them) - put them back in short form when you redo wall-tick: '(not for repeating to-dos)' after Undo; 'Put bought items back with "3 done" on the shopping card'; 'Pick who is adding first' for the round +; tick 'for its person'. In habits-chores: 'Only parents add and change them' (now 'Parents add them') and 'Chores work on the web too'. The article is at the cap: maybe move the sound/game line to anywhere-wall.
2026-12-07 (chat 60, #651): web 6d78b37 adds a third row to the wall Settings popup - Language. Add to anywhere-wall, after the web deploy: the wall speaks the language of the parent who paired it; Settings > Language picks another one for this tablet only ('Automatic' = back to the paired language).
2026-12-09 (chat 76.4, #806, web 2026-12-09/005-006): anywhere-wall-tick (or anywhere-wall, the article is at its word cap): on the wall a Habits column now SCROLLS when rows do not fit; '↓ N more' at the bottom shows there are more (tap = one page down); the column jumps back to the top after 2 minutes. Habits and chores for later today sit in the column, lighter, with 'from 17:00', and can be ticked early (the time is a reminder). No 'later' box, no 'Nothing now'. 'N of M done' and the party count all of today; the party comes once a day. Any wall line that says '+N more' for Habits or names the 'later' box is no longer true. Only after the web deploy (#715).

#### [x] #646 Help: side recipes - new article + recipe screen / Cook mode + shopping (headings no longer added) (#613)

→ done: NEW meals-side-recipes; meals-cook-mode (sideways layout + sides with own title, steps from 1); meals-recipe-screen (sides follow the servings); meals-to-shopping (sides in their own group, headings like "For the sauce:" not added).

From app report 2026-12-07/005 Help impact. NEW article Side recipes: what it is; how to add (edit, Side recipes, Add a side recipe, pick, Save); one servings number scales all parts; the Not scaled line when a side has no servings; the Used in row; Add to list = one group per part; limits: up to 6, one level. Recipe screen / Cook mode article: sides with own title row, steps from 1 per part. Shopping article: typed headings (For the sauce:) are no longer added as items. Ships with the app release.

#### [x] #718 Help at the release help sync: phone Habits screen + Home 'N later today - Show' fold, 'All done for now!' once per part of the day (#553, app 041 + 042)

→ done: habits-tick ("2 later today" with Show / Hide, Home's Habits left today and Today the same), habits-chores ("1 later today" until the part starts), habits-stars (party / All done for now! once per part of the day), start-today (Habits group with the later line).

Articles habits-tick (Habits screen), habits-chores (end of Chores) and Home Today. The Help impact lines are in reports 041 and 042. The website help (website 002) already has the form row and the wall box.

### Report lines

#### [=] app 2026-11-29/007-buddy-clips-picker-button.md — already true (cb568b48: habits-stars, Load moving clips in the buddy picker)

none in this release (the row shows only once clips exist). Later, with the clips: one line in the buddy
help article — "Your buddy can move: load its clips in the buddy picker."

#### [=] app 2026-11-29/011-focus-island-new-heads-on.md — already true (812dd8e4: habits-focus, lock screen and Dynamic Island + the switch)

focus-timer: new — the timer also shows on the iPhone's Dynamic Island and lock screen; switch
"Lock screen & Dynamic Island" in the timer settings

#### [=] app 2026-11-29/012-habits-clips-auto-on-wifi.md — already true (cb568b48: habits-stars, clips load by themselves on Wi-Fi)

`habits-stars`: the clips now load by themselves on Wi-Fi; on mobile data tap **Load moving clips**
at the top of the buddy picker (under **Game look**).

#### [-] app 2026-11-30/003-move-info-text-and-no-google-help-link.md — skipped: no text to change; notifications-android stays true (Learn more only opens it), no article quotes the Exercise info sheet

`notifications-android`: on a phone without Google services, "Learn more" in Settings → Notifications
now opens this article in the app (help 1.18.0+), with `notifications/help` on the web as the fallback.
The Exercise info sheet text changed (onboarding feature picker), but no help article quotes it.

#### [x] app 2026-12-06/028-recipe-sideways-two-halves.md

`meals-recipe-screen` / the Cook mode article: a phone turned sideways shows the ingredients on the left
and the steps on the right, each scrolling on its own. Cook mode, Plan and the menu are in a thin bar on
top. Picture, notes and "Who likes it" show only upright.

#### [x] app 2026-12-07/005-side-recipes-fresh-screens-languages-full-suite.md

- **NEW help article "Side recipes"** (website help + the app's Help screens). It should explain:
  - what a side recipe is (a sauce, rice or a salad linked to a main recipe);
  - how to add one: edit the recipe → "Side recipes" → "Add a side recipe" → pick, then Save;
  - one servings number scales all parts;
  - "Not scaled. This recipe has no servings." when a side has no servings;
  - the "Used in" row on a side;
  - "Add to list" puts in one group per part;
  - the limits: up to 6 sides, and only one level (a side cannot have sides itself).
- **Recipe screen / Cook mode article:** a recipe can show side recipes, each with its own title
  row and its own steps from 1.
- **Shopping article:** typed headings in a recipe (like "For the sauce:") are no longer added
  as items.

#### [=] app 2026-12-07/037-share-reward-settings-card-share-page.md — already true (f5a8c6d0 + e9e6cde4: account-share-gift, the gift card at the top of Settings, Got a gift code?)

new screen `/settings/share`; new Settings gift card at the top of Settings, and a new row "Invite friends" in the Daili Plus card; a family whose Plus is a friend's gift sees "Gift from a friend · Plus until …"; new line "Or invite a friend's family — you both get 1 month Plus" in the AI limit sheet.

#### [=] app 2026-12-07/040-time-of-day-model-rule-form.md — already true (efcc1c2c: habits-create and habits-chores, Time of day)

- Habit form ("How often?" card) and chore form ("When?" card): new row **"Time of day"** with four chips — Any time · Morning · Afternoon · Evening. Any time is the default.
- Hint under the chips:
  - Any time: "Shows all day."
  - Morning, Afternoon and Evening: "Shows from {time} and stays until the day ends." — {time} is 05:00 / 12:00 / 17:00, shown in the phone's 12 / 24 h format.
- Habit rows (cards view): a timed habit's grey line ends with a small coloured mark ("· ☀ Afternoon").
- Hiding rows before their part ("N later today") is NOT in this step (041 / 042).

#### [x] app 2026-12-07/041-time-of-day-habits-screen-fold.md

- `habits-tick` (Habits screen):
  - a habit or chore with a time of day waits in a "{count} later today" line until its part starts (Morning 05:00,
    Afternoon 12:00, Evening 17:00);
  - "Show" opens the rows (they can be ticked early), "Hide" folds them;
  - "N of M done" counts only what is shown.
- `habits-chores`: the same line at the end of the Chores section.
- All-done pop-up: now once per part of the day. It says "All done for now!" while rows still wait later today, and
  "All done for today!" when nothing waits.
- Checklist rows, compact cells and chore rows show the small part mark.

#### [x] app 2026-12-07/042-time-of-day-home-today.md

- Home Today: later habits fold.
  - The "Habits left today" card and the Today sheet's Habits group show only the habits for this part of the day.
  - Later ones wait in "N later today · Show" at the end of the card. They can be opened and ticked early.
  - "N of M done" counts only what is shown.
  - Habits with a time of day show the part ("☀ Afternoon") under their name.

#### [=] app 2026-12-07/092-calendar-meal-week-import-family-save-to-filter-clipboard.md — already true (calendar-connect-icloud step 5 only says "Paste it")

none. The iCloud help article (`help/en/calendar/connect-icloud.md`, step 5) only says "Paste it…". It never says the password stays on the clipboard, so it stays true.

#### [x] app 2026-12-09/006-reward-limits-data-and-form.md

Written by 007.

#### [x] app 2026-12-09/007-reward-limits-card-line-full-suite.md

`habits-rewards`: needs one line — "A reward that costs stars can have a limit (per day or per week). The child sees how many are left; a parent can still give it anyway." (Planning Claude adds it to the list at Verify.) The Help picture key `help.habits.askForIt` stays on the "Ask for it" button (not on the off button at the limit).

#### [=] api 2026-12-07/017-habits-time-of-day-field.md — already true (server only; the visible parts are app 040–042: efcc1c2c and this prompt)

none yet — the field is server-only in this step. The app / web prompts (app `040–042`, web `007–008`)
bring the visible change (the "later today" fold, the time picker on the habit form).

#### [=] api 2026-12-07/021-icloud-writer-fixes-false-gone-series-title-mail-403.md — already true (6430ff74: calendar-connect-icloud "Events with guests or e-mail alerts stay view-only"; the mailto refusal explains itself)

`calendar-connect-icloud`: Apple events with a mail alarm (or a mail link in their text) are now view-only in Daili.
Saving a title, place or notes with "mailto:" to an Apple calendar is refused with a message asking to remove
the mail link.

#### [=] api 2026-12-07/026-recipe-import-full-needs-ingredients-and-steps-social-hosts.md — already true (meals-import-link: a page without recipe data gives the title and photo, add the rest yourself)

none — no screen, button or label changed. (A website recipe with only a name now gives the "add the rest by hand"
hint, like a page without a recipe already did; worth a glance if a Help article promises a full recipe from any
recipe website.)

#### [x] web 2026-11-30/002-board-settings-popup.md

`anywhere-wall` (repo `daili-website`, `help/en/anywhere/wall.md` line 29): "Or on the tablet, tap the exit icon at
the bottom left, hold **Hold to leave**…" — now: tap **Settings** at the bottom left, then **Leave the family
board**. Also `anywhere-wall-tick` (`help/en/anywhere/wall-tick.md` line 22): "The sound button at the bottom left
mutes the game sounds" — now the Sound switch inside **Settings**. Website not changed.

#### [x] web 2026-11-30/003-board-habits-plus-buddy-size.md

`anywhere-wall`: no line speaks of the "+ Reward" row. The line is in `anywhere-wall-tick`
(`daili-website/help/en/anywhere/wall-tick.md`, line 20): "**Reward** under a column adds one" — it should now
say the "+" in the column's head. Website not changed.

#### [=] web 2026-11-30/004-board-habits-tick-card-in-column.md — already true (anywhere-wall-tick "Undo shows for 5 seconds"; the optional "inside the column" was left out for the word cap)

`anywhere-wall-tick` (`daili-website/help/en/anywhere/wall-tick.md`, line 16): "**Undo** shows for 5 seconds"
is still true, and no line says the Undo sits at the bottom. It could add "on Habits it shows inside that
person's column, above the buddy". `anywhere-wall`: no line about Undo. Website not changed.

#### [x] web 2026-12-01/002-board-focus-page.md

new page /board?view=focus (the wall's Focus timer: buddy picker, Timer popup, Stop question)

#### [x] web 2026-12-01/003-board-focus-wall-rules.md

`anywhere-wall` (daili-website): the part that lists the wall's tabs (Home … Habits) should add **Focus** — a timer
with a buddy, nothing saved; the Sound line should say a round's end plays a soft sound; the Night line should say
automatic Night waits while a Focus timer runs. Website not changed.

#### [x] web 2026-12-01/005-board-focus-exercise-hub.md

`anywhere-wall` — the tab list says "Focus & Exercise" (a hub with two cards: the Focus timer and Exercise with the
sloth) instead of "Focus". Website not changed.

#### [x] web 2026-12-01/006-board-exercise-session.md

`anywhere-wall` — Exercise on the wall: routines with the sloth (step times, Pause / Back / Skip, "Show me how",
"Well done!"), nothing saved. Website not changed.

#### [x] web 2026-12-02/002-board-chores-fold-refused.md

- `anywhere-wall-tick`: on the wall, each child's Habits column has a "Chores" part. Children tick their
  chores there and get the stars.
- `habits-chores`: on the wall, "take turns" shows only for today's person ("Your turn"), and "first one"
  shows for everyone until somebody takes it.
- `habits-chores`: if somebody else got a chore first, the wall row shows their face and "… got it" for a
  moment, then the row goes.
- `anywhere-wall-tick`: a very full column folds its done rows into one "✓ N done" line at the top.

#### [-] web 2026-12-03/001-move-new-stills.md — skipped: its report has no Help impact part

(no section)

#### [-] web 2026-12-06/003-side-recipes-detail-and-list.md — skipped: no help article describes the web recipe page; meals-side-recipes (new) covers the feature

`recipes` (web): a main recipe shows its side recipes — their ingredients and steps under their own
titles, "Add all" takes every part, a side says where it is used, and the list names the sides.

#### [x] web 2026-12-06/004-side-recipes-wall-and-range.md

`board` (wall screen cook mode) + `meal-plan` ("add ingredients of these days"): side recipes are
included. Their ingredients and steps show under their own titles, and their lines go on the list.

#### [x] web 2026-12-07/004-wall-screen-language.md

`anywhere-wall`: add one line — the wall speaks the language of the parent who paired it; Settings →
Language picks another one for this tablet (Automatic = back to the paired language).

#### [=] web 2026-12-07/007-time-of-day-forms-and-habits-page.md — already true (efcc1c2c: Time of day in habits-create and habits-chores; the web Habits page folds like habits-tick says)

- `habits-create` + `habits-chores`: the new "Time of day" row in the habit and chore forms (Any time / Morning /
  Afternoon / Evening, with the "Shows from …" hint), and on the Habits page the "{n} later today · Show" line that
  holds rows until their time comes.

#### [x] web 2026-12-07/008-time-of-day-wall.md

- `anywhere-wall-tick`: the wall's Habits columns show only what fits the time of day. The rest waits in a "later"
  box ("2 this evening"), and a tap on it lists what comes and from when (read only). A column with nothing to do
  yet says "Nothing now". The party comes once per part of the day (morning, afternoon, evening).

#### [=] web 2026-12-07/016-notes-one-list-show-all-private-shared.md — already true (notes-find uses All · Private · Shared)

`notes-find` (`help/en/notes/find.md`): none. No web help article says "Mine / Shared with me". `notes-find` already
uses All · Private · Shared, which are the web's new words. It describes the phone's filter sheet. One line about
the web's top row could be added later.

#### [x] web 2026-12-09/001-reward-limits-habits-page.md

Rewards help: a reward that costs stars and repeats can have a limit per day or per week; the child
sees how many are left; at 0 it comes back the next day or Monday; a parent can still give it anyway.

#### [x] web 2026-12-09/002-reward-limits-wall-line.md

wall-screen help (Habits on the wall): a star reward with a limit shows how many are left today (or
this week), and "Again tomorrow" / "Again on Monday" when none are left.

#### [x] web 2026-12-09/005-wall-habits-later-rows-in-column.md

`anywhere-wall-tick`: later habits and chores now show faded in the column with "from 17:00" and can be
ticked early; the party is once a day. Any wall help text that names the "later" box or "Nothing now"
must lose it.

#### [x] web 2026-12-09/006-wall-habits-column-scrolls.md

(no section)

### Moved here

#### [x] (from Part 004) web 2026-12-01/007-board-exercise-sound-wall-rules.md

`anywhere-wall` (daili-website) for all of phase 6: the tab list says **"Focus & Exercise"** — a hub with two cards,
the Focus timer and Exercise (one at a time); a new part **Exercise with the sloth**: three routines (Wake up, Full
body, Calm yoga), Easy / Medium / Hard, Pause / Back / Skip, "Show me how", "Well done!", nothing is saved (only the
level on this tablet); the **Sound** line adds the routine's beeps, voice and music (same Sound switch, never at
Night or in quiet hours); the **Night** line says automatic Night waits while a Focus timer or a routine runs.
Website not changed.

## Final check

Done by website prompt 2026-12-10/008 after its own Part, on the built tree (`npm run build` green, LIVE_APP_VERSION
1.18.0).

- **Open ticks:** no `#### [ ]` is left in any Part. Counts: Part 004 [x] 24 · [=] 15 · [-] 2 · [>] 2 — Part 005 [x] 15
  · [=] 3 · [-] 2 — Part 006 [x] 18 · [=] 7 · [-] 4 — Part 007 [x] 26 · [=] 9 · [-] 9 · [P] 3 — Part 008 [x] 24 · [=] 12
  · [-] 3. Left open by earlier prompts: none.
- **[>] moved lines:** 004 app 2026-12-07/071 → ticked [x] under Part 006 "Moved here"; 004 web 2026-12-01/007 → ticked
  [x] under Part 008 "Moved here". The Birthdays halves ("Whose birthday?") moved out of 004 [x] lines → ticked [x]
  under Part 006 "Moved here".
- **since: 1.19.0 (16 English articles):** chat-basics, chat-children, chat-photos-cards, chat-edit-delete-report,
  contacts-basics, contacts-from-phone, contacts-only-me-and-events, start-voice-commands, lists-stock-scan,
  lists-customer-cards, lists-wish-lists, account-share-gift, anywhere-widgets-month, anywhere-widgets-lock-screen,
  anywhere-wall-focus, meals-side-recipes. Each one is in all 25 `dist/help/<loc>.json`; none has a page
  (`dist/help/…` and `dist/<loc>/help/…` checked) while LIVE_APP_VERSION is 1.18.0.
- **Nutrition:** the 5 articles (nutrition/start, scan, estimates, settings, support) still have `since: 99.0.0`.
- **"Never in help texts" grep over help/** (25 locales):** free forever 0 · Minzi 0 · Siri 0 · iPhone widgets updating
  in the background 0 · Nutrition only in its 5 hidden articles and the topic name in `_ui.json` (hidden with them).
  Two hits that are older than this sync, NOT changed here (they sit in other Parts' articles; Planning Claude decides):
  - **price:** `account-plus` step 2 "it costs €9.99 a year in the euro area", in all 25 locales (added on purpose in
    93b37e7f "pricing finds Daili Plus").
  - **Tips:** `notifications-tips` (since 1.15.0) and `account-tips` (since 1.7.0) describe tips as on, while the Tips
    server switch is OFF in 1.19.0. Part 006 kept notifications-tips as true (web 2026-12-07/015).
- **help/routes-allowlist.json "pending":** empty — nothing left.
