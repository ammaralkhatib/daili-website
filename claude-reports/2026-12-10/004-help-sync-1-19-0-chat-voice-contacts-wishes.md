# 004 — Help sync 1.19.0 (1 of 5): open Chat, Voice commands, Contacts; new article Wish lists (#844 #698)

**Result:** done · **Commit:** `43322913` docs(help): 1.19 open chat, voice commands, contacts; new wish lists article (#844 #698). Pushed to origin/main. 281 files: 13 English, 268 translations (11 per language, 12 for id / zh-Hant / th), and the ticked `help-impact-1-19-0.md`. `./deploy.sh` was NOT run. `LIVE_APP_VERSION` stays 1.18.0.
**Step 0:** `3092976c` docs(plan): sync planning docs (the 2026-12-10 prompts 004–009, COMMON, help-impact). Pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched.

Truth used: app tag `v1.19.0+27` (lib/ at HEAD = tag; ARB read with `git show` at the tag), api main (voice limits: migration `2026_12_07_180100`: 5 free, 50 Plus or founder, per person per day), daili-web main (wish lists are on the web; no chat on the web). One fresh Opus sub-agent fact-checked the English before translating. It found 1 misleading sentence and 4 notes, and all 5 were fixed (see "Fact-check").

## New article — `lists-wish-lists` (topic `lists`), word for word
Topic `lists`: a wish list is a fourth list type inside Shopping (`decisions/wish-lists.md`). It is not a feature area of its own. Front matter: `since: 1.19.0`, `updated: 2026-12-10`, `mediaPending: pictures come with the release help sync`, `routes: /lists/new, /lists/:id`, `tryIt: /lists/shopping`, `order: 14`, `related: lists-shopping, birthdays-add`. Body: 146 words.

> **Title:** Wish lists and gift ideas
> **Summary:** Write down your wishes. Your family marks what they buy, and you never see what they buy.
>
> 1. On Home, tap **Shopping**, then **+** and **Wish list**.
> 2. Keep **Me** under **For whom?**, check the **Name** and tap **Create**.
> 3. Type a wish in **Add a wish**. Or tap **+** in that field for a **Link**, a **Price**, a **Note** and **Add a photo**.
> 4. Got the gift? Tick it.
>
> Tap a wish to change it, or to **Change** or **Remove** its photo.
>
> Only you add wishes to your own list. Your family taps **I buy this**; **Take back** undoes it. You never see what anyone buys.
>
> Gift ideas for someone? Pick them under **For whom?** They can't see that list. For a child without a login, everyone adds wishes and marks them.
>
> On a birthday, pick the person under **Whose birthday?** The birthday then shows their wishes.
>
> Note: Changes need internet. Wish lists are on app.daili.app too. They don't show on widgets, the watch or wall screens.

## Hidden articles opened (`since: 99.0.0` → `1.19.0`, all 25 locales)
`chat-basics`, `chat-children`, `chat-photos-cards`, `chat-edit-delete-report`, `start-voice-commands`, `contacts-basics`, `contacts-from-phone`, `contacts-only-me-and-events`. `since` is an English-only key: translations take it from English, so the change is in the 8 English files, and every `dist/help/<loc>.json` now carries `since: 1.19.0` (proof below).

**Routes removed from "pending":** none were left. `help/routes-allowlist.json` already had `"pending": {}`. `268eeda7` (Chat hidden topic) removed `/chat`, `/chat/:id` and `/chat-off` when the hidden chat articles came, because a hidden article already covers its routes for the route check. The Contacts and voice routes were never pending.

## Changed articles (English + all 24 translations, `updated` / `translatedFrom: 2026-12-10`)
- `chat-basics`: new lines "Under the chat's name you see who is writing." and "Not sent? Tap **Try again**, or long-press the message and tap **Delete**."; the brand is written lowercase "daili".
- `chat-edit-delete-report`: the copy is a text file that opens the share menu, and daili never uploads it. It used to say "the file stays on your phone", which was wrong: the file is temporary and shared. The notification text is ON by default, so the line now says to switch off **Show message text** on each phone to see only who wrote. It used to say "Turn it on". "After that, **Edit** is gone." was cut (word cap). Brand lowercase.
- `contacts-basics`: **Message** is SMS only and **WhatsApp** is its own button (it needs the country code). Favourites now sit on top with any number of contacts.
- `contacts-from-phone`: on Android 16 and older, Android asks once for access. Said no → **Try again** / **Open settings** / **Type it in**. The note no longer says "daili never asks for your whole address book", which is no longer true on older Android. The intro line was cut (cap).
- `contacts-only-me-and-events`: step 1 adds the **Contact** chip under **Add** on the event sheet. "Events from Google, Outlook, iCloud, a calendar link or your phone can't have a contact."
- `start-voice-commands`: the result bar (tap to open, **Undo**); change and delete now name to-dos too; "After a delete, only a note has **Undo**" (it used to say event, item or meal, and missed to-dos); "Not for repeating things or events from other calendars" (the fact-check found that calendar-link events and shifts are refused too). The pointer "See the privacy policy, Voice commands." was cut for the 150-word cap.
- `start-home`: step 3 has **Say it** in the hold menu and "Above it: a microphone for voice commands." To make room: "with times", "like **Shopping** or **Notes**" and "for good" were cut. `related` gained `start-voice-commands`.
- `account-plus`: "Voice commands: 50 a day each, not 5." To make room, "It opens when free actions run out." was cut. `related` gained `start-voice-commands`.
- `lists-shopping`: step 1 is now "New list? Tap **+**: **Shopping list**, **Stock list** or **Wish list**." (the third row); step 2 has the microphone; the swipe line is shorter; new last line "Wish lists sit under **Wishes**. See **Wish lists and gift ideas**." `related` now starts with `lists-wish-lists`.
- `lists-todos`: step 2 has the microphone.
- Unchanged text: `chat-children` and `chat-photos-cards` (opened only). In id, zh-Hant and th, `chat-children` had a sentence in bold by mistake, and the translators removed the bold. id also had "kamu" there, now "Anda".

**`related:` links to the new article:** from `lists-shopping` (1 of the allowed 2). I left `birthdays-*` alone because it belongs to Part 006. A Part 006 "Moved here" note suggests that link.

## Counts per language (files in the commit)
en 13 · de 11 · nl 11 · sv 11 · da 11 · nb 11 · fi 11 · fr 11 · it 11 · es 11 · pt 11 · pl 11 · cs 11 · sk 11 · ro 11 · tr 11 · el 11 · uk 11 · bg 11 · ja 11 · ko 11 · zh-Hans 11 · zh-Hant 12 · th 12 · id 12.
English words (cap 150): chat-basics 140 · chat-edit-delete-report 149 · contacts-basics 149 · contacts-from-phone 150 · contacts-only-me-and-events 150 · start-voice-commands 149 · start-home 149 · account-plus 150 · lists-shopping 150 · lists-todos 148 · lists-wish-lists 146.

## Translation
Eight foreground Opus sub-agents (model opus = claude-opus-5-5), 3 locales each, used `/tmp/hs004/` (BRIEF, `labels.mjs` = the ARB at the tag, `check-loc.mjs` = guard + labels + translatedFrom + bold count + brand + glued sentences). I waited for all of them before committing. All 24 locales printed `OK`. I then made "you never see what anyone buys" (the fact-check's stronger wording) the same in tr, uk, bg, ja, ko, zh-Hans, zh-Hant and th, which had kept "who buys what", and re-ran their checks: OK. Two English wording fixes came after translation, both with the same meaning ("To see only who wrote, switch off … on each phone"; "and tap **Add another**"). The translators had already written that meaning.
**ARB spot-check:** `check-loc` checked every bold label against the ARB for all 24 locales, not only 5. I also read de, ja, nl, fr and el by hand against their ARB words (e.g. de **Für wen?**, **Das kaufe ich**, **Zurücknehmen**; ja **誰の誕生日？**). fr uses the app's no-break spaces before "?".

## Build proof
- `npm run check:help` green: 147 articles, 25 locales, 115 app routes checked. `npm test` green. `npm run build` green: 4157 pages; "help: 130 of 147 article(s) on pages (live 1.18.0)".
- `/tmp/hs004/proof.mjs` checked 25 locales × 9 articles (the 8 opened + `lists-wish-lists`). Pages found: 0. None is in `sitemap.xml`. Every `dist/help/<loc>.json` carries all 9 with `since: 1.19.0`, and `liveAppVersion` is 1.18.0.

## Part 004 ticks
`[x]` 24 · `[=]` 15 · `[-]` 2 · `[P]` 0 · `[>]` 2. No `[ ]` is left in Part 004.
- `[>]` app 2026-12-07/071 (birthdays-import) → Part 006 "Moved here"; web 2026-12-01/007 (anywhere-wall exercise) → Part 008 "Moved here". A third block was added to Part 006: the Birthdays article's "Whose birthday?" field, the birthdays half of #698 / app 2026-12-08/007 / web 2026-12-08/001, because `birthdays/*` is Part 006's scope.
- `[-]` app 2026-12-10/001 (replaced the same day by 007); api 2026-12-08/001 (left out for the cap, see below).

## Pictures owed
Format: article id · picture id · what it must show · route.
- chat-basics · new · chat list with **Family** and one group, then a chat with the **Message** field and "Anna is writing…" under the name · /chat, /chat/:id
- chat-children · new · a member's sheet from Family with the **May use chat** switch · /family
- chat-photos-cards · new · the photo preview after **+** (Take a photo / Choose photos), and an event card in a chat · /chat/:id
- chat-edit-delete-report · new · the long-press menu: emoji pill, Reply, Copy text, Edit, Report, Hide messages from …, Delete for everyone · /chat/:id
- start-voice-commands · new · Home with the microphone above **+**, the voice sheet with heard words, the "Change this event?" card · /
- contacts-basics · new · contact list with ★ Favourites on top, and a contact with Call · Message · WhatsApp · Mail · Route · Share · /contacts, /contacts/:id
- contacts-from-phone · new · the import check list with Type, **Only me** and the save button · /contacts/import
- contacts-only-me-and-events · new · an event sheet with the **Contact** chip under **Add**, and an event showing its contact · /calendar (event sheet)
- lists-wish-lists · new · own wish list (rows with price/link/photo thumb, "Got it" section); someone else's list with **I buy this** / **You buy this** + **Take back**; New wish list with **For whom?** faces · /lists/:id, /lists/new?type=wish
- lists-shopping · new (or re-shot `lists-shopping`) · the Shopping screen with the **Wishes** group, and the **+** sheet with its three rows · /lists/shopping
- lists-shopping · lists-shopping-amount · the add bar now has the microphone; re-shoot and keep the alt · /lists/:id
- lists-todos · lists-add-details-button · the add bar is now lock · details · microphone · arrow; the alt "small arrow button before the send arrow" is no longer exact; re-shoot and fix the alt · /lists/:id
- start-home · start-home · Home now has the microphone above **+** (voice on, adult) · /
- account-plus · plus-sheet · check whether the Plus sheet now lists voice commands; re-shoot if it does · /settings

## Facts left out or not confirmed
- Left out for the 150-word cap: a child who gets a login stops seeing the wish lists made for them (api 2026-12-08/001); the wish-row variants "No wishes yet · Add a gift idea" and "Your wishes"; on the web the wish photo is added in the wish editor; chat: a failed photo message keeps the preview open, a card of an archived list opens the list, a moved day of a repeating event shows that day, the Mute durations, "Chat rules" in Chat info, a reply's small box jumps to the old message; voice: the privacy-policy pointer; account-plus: "It opens when free actions run out"; lists-shopping step 1 no longer names **Name** / **Create** for a new list.
- The fact-check could not confirm "Our privacy policy explains it in its Chat part". I checked: `legal/privacy.en.html` has `id="chat"`.
- **For Ammar:** `account-plus` (Part 005's article) still says "€9.99 a year". The COMMON rules say "never prices in help texts". It was already there; I did not touch it. Part 005 or Ammar should decide.
- **Deploy timing:** live articles (`start-home`, `account-plus`, `lists-shopping`, `lists-todos`) now mention voice commands and wish lists. The engine has no per-paragraph version gate, so deploy only on store day, as planned.
- Korean: the app uses 위시리스트 both for "Wish list" and the "Wishes" group, so the ko pointer line repeats the word (app wording).

## English issues the translators raised
Fixed: the awkward "switch off, on each phone" line; "and **Add another**" had no verb. Kept as is: wish-lists step 2 continues after **For whom?** with a comma (several locales start a new sentence there, which is fine); the summary says "they buy" twice.

## Help impact
`lists-wish-lists` (new); `chat-basics`, `chat-children`, `chat-photos-cards`, `chat-edit-delete-report`, `start-voice-commands`, `contacts-basics`, `contacts-from-phone`, `contacts-only-me-and-events` (opened, since 1.19.0; text changes as listed); `start-home`, `account-plus`, `lists-shopping`, `lists-todos` (voice lines, wish-list pointer).

DONE
