# Help sync 1.19.0 (1 of 5): open Chat, Voice commands and Contacts; NEW article Wish lists

Standard lane, website only. Part 1 of the 1.19.0 help sync (release 1.19.0, chat 79.3; list #844 #698).
**Read first:** `claude-prompts/2026-12-10/HELP-SYNC-1-19-0-COMMON.md` (the rules for every part) and
**Part 004** of `claude-prompts/2026-12-10/help-impact-1-19-0.md`.

## Scope
- In: `help/<loc>/chat/*`, `help/<loc>/start/voice-commands.md`, `help/<loc>/contacts/*`, a NEW
  `help/<loc>/lists/wish-lists.md` (25 locales), the articles #844 names (`start-home`, `account-plus`,
  `lists-shopping`, `lists-todos`), `help/routes-allowlist.json`, `help-impact-1-19-0.md` (tick Part 004).
- Out: everything another Part owns, legal pages, marketing pages, pictures, `LIVE_APP_VERSION`.

## Requirements
1. **Open the hidden articles** (`since: 99.0.0` → `since: 1.19.0`, all 25 locales): `chat/basics`,
   `chat/children`, `chat/photos-cards`, `chat/edit-delete-report`, `start/voice-commands`, `contacts/basics`,
   `contacts/from-phone`, `contacts/only-me-and-events`. Remove `/chat`, `/chat/:id`, `/chat-off` and every other
   route these articles cover from "pending" in `help/routes-allowlist.json`.
2. **Make them true for 1.19.0:** read every Part 004 line. The chat articles were written on 2026-12-0x while the
   chat was still changing — check each fact against the tag (edit 15 minutes, delete for everyone, report, hide a
   person, "Be kind" note, parents switch chat off for a child, typing, save a copy as a text file, reply, emoji
   reactions, up to 10 photos, place removed from photos, cards for event / list / recipe, "Not sent" + Try again,
   the notification text switch in Settings → Notifications). Same for Contacts and Voice commands.
3. **#844 Voice commands:** `start-home` (the mic above "+", and "Say it" in the "+" menu — check the real words),
   `account-plus` (50 voice commands a day with Plus — check the number in the api `config/` or app code),
   `lists-shopping` / `lists-todos` (the dictation mic in the add field). Pictures → "Pictures owed".
4. **NEW article "Wish lists"** (#698, full note in Part 004). Topic `lists` unless another fits better (say why).
   Cover, most important first: make a wish list for yourself; add a wish (link, price, note, photo — Add a photo /
   Change / Remove); "+" in a wish list opens a new wish; tick "I got it"; the family marks "I buy this" / "Take
   back" and **the wisher never sees who buys what**; secret gift ideas for a person (that person cannot see the
   list); a list for a child without a login; from a birthday: pick whose birthday it is and jump to their wish list;
   online only; not on widgets, the watch or the wall. Plus the Shopping screen article: the Wishes group and the
   third "+" row (#698). Every fact from the app at the tag.
5. Tick Part 004.

## Verify (on top of the common checks)
- Prove in `dist/` that with `LIVE_APP_VERSION` 1.18.0 none of the opened articles and not the new wish lists
  article has a page, and that `dist/help/<loc>.json` carries all of them with `since: 1.19.0` (25 locales).

## Commit
`docs(help): 1.19 open chat, voice commands, contacts; new wish lists article (#844 #698)`, body: help sync 1.19.0
part 1 of 5, `Prompt: claude-prompts/2026-12-10/004-help-sync-1-19-0-chat-voice-contacts-wishes.md`. Push.
