# Report 002 — Help: new hidden topic `chat` (25 languages) (#824)

Prompt: `claude-prompts/2026-12-10/002-help-chat.md`. Commit: `268eeda7` (help) — the report itself is committed right after. Push: see the end.

## What was done
- Step 0: the tree held no planning docs to commit (only an untracked `static/assets/img/photos/`, which is not mine and was left alone), so no `docs(plan)` commit was made.
- Topic `chat` added to `HELP_TOPICS` after `family`, icon `people` (existing). `topics.chat` is in all 25 `_ui.json` files.
- 4 English articles in `help/en/chat/`, all `since: 99.0.0`, `updated: 2026-12-10`, `mediaPending` set. EN and DE written by me; the other 23 languages by 6 sub-agents, all started with model sonnet (Sonnet 5.5). The prompt text says opus; the run instruction overrode it. I waited for all six before committing.
- `help/routes-allowlist.json`: the three `pending` entries for `/chat`, `/chat/:id`, `/chat-off` removed (the build demanded it, since the articles now cover them).
- Not changed: other articles, legal pages, `content/*.json`.

## Article ids
`chat-basics`, `chat-photos-cards`, `chat-edit-delete-report`, `chat-children` (related between them, plus `vault-sharing`, `notifications-choose`, `family-children`, `family-roles`).

## Routes covered
`/chat`, `/chat/:id` (chat-basics, others) and `/chat-off` (chat-children). These are all the `/chat…` paths in `route_names.dart`. None is in the allow-list now.

## English articles

### chat-basics — Chat with your family
Your family already has a chat called **Family**. Everyone with their own login is in it.
1. On Home, tap **Chat**.
2. Tap **Family**, type in the **Message** field and tap **Send**.

Before your first message you see **Be kind**. Tap **OK, I will**. Only the people in a chat can read it. Daili can't. For a few people, tap **New group**, pick people from your family and tap **Create group**. To go, open **Group info** and tap **Leave group**. To pause a chat, open its info and tap **Mute**. New phone? Open Daili on your other phone and tap **Yes, mine**. Until then the chats stay locked.
> Note: Chat works in the app on phones and tablets, not on the web.

### chat-photos-cards — Photos, replies, emoji and cards in chat
**Photos:** tap **+**, then **Take a photo** or **Choose photos**. Up to 10 at once, with one text. Photos are locked like messages, and the place where a photo was taken is removed. To keep one, open it and tap **Save to phone**. On Android 10 and older, this opens the share sheet. **Reply:** long-press a message, **Reply**. **Emoji:** long-press a message and pick an emoji; one per person per message; tap yours to take it back. **Cards:** share an event, a shopping, to-do or stock list, or a recipe: open the thing, tap **Send to chat** (in the ⋮ menu for lists and recipes), pick a chat. Wish lists, Budget, Cycle, Vault and Notes can't be sent. A private thing shows **You cannot see this** to people who may not see it.

### chat-edit-delete-report — Edit, delete, report and hide in chat
Long-press a message. **Edit** (15 minutes). **Delete for everyone** (a parent/admin can delete any message in a chat they are in). **Report** (pick a reason; Daili gets a copy of that message and the 5 before it; the person is not told; the privacy policy explains it in its Chat part). **Hide messages from …** (show again under **Hidden people** in the chat info). **Save a copy of this chat** (file stays on the phone). **Settings** → **Notifications** → **Show message text**.

### chat-children — Chat and children
A child without a login can't chat. Parents: Home → **Family** → tap the child → switch **May use chat**. Off: no chat, no chat notifications, **Chat is off for you** on an old link; old messages stay. Parents only read chats they are in. Parents can delete any message in a chat they are in.

## Checks
- `npm run build` green: 145 articles per language in all 25 languages, check-help, check-legal, detector and help search OK.
- Hidden: every new article is `since: 99.0.0`.
- Not run: lint/tests beyond the build (the website has no other suite).
- Translations were only skimmed (ja basics, the fr header); they were not re-read against the ARB words by me. The sub-agents took the labels from the ARB files themselves.

## Left out (could not confirm in the app code)
- A label "Place removed" appears in an app report but is not an ARB key, so the article says it in plain words instead.
- "Yes, mine" is the ARB label of the vault yes-card for your own phone; the exact screen path to it was not traced, so the article only says to tap it on the other phone.
- The privacy policy is mentioned in words only. Help bodies cannot hold links, so there is no link to `#chat` (prompt 001's anchor).
- "Family" chat appears for members with their own login; whether a family with only one login sees it was not checked.
- Sub-agents wrote "On Home" as the plain word for the home screen in their languages and did not check it against an ARB key. Please check once at the release help sync.

## Open items for the owner
- Review, then `./deploy.sh` (nothing is visible before the release anyway).
- At the 1.19.0 help sync: set `since: 1.19.0` and add the pictures (`mediaPending`).

## Help impact
New topic `chat` (4 articles, hidden).
