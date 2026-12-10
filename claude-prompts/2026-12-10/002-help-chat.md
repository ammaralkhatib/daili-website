# Help: a new topic `chat`, hidden until the 1.19.0 release (25 languages) (#824) — PUSH, NO DEPLOY

Every sub-agent you start MUST use model claude-opus-5-5. Write the report with the file-write tool.

## Why
The chat goes ON with app 1.19.0 (Ammar 2026-12-09). The Help center has no chat article yet.
Write it now, HIDDEN (`since: 99.0.0`) — the release help sync sets the real version and adds
the pictures, exactly as for Contacts (`claude-prompts/2026-11-26/003-*.md` part 1 — read that
part and do it the same way: topic, `_ui.json`, front matter, limits, translations, route check).

Facts come from the app, not from memory: `../familyplanner-app/lib/features/chat/`,
`../familyplanner-app/lib/l10n/app_en.arb` (chat keys — the screen words EXACTLY as the app says
them), `../familyplanner-app/lib/core/routing/route_names.dart` (every `/chat…` path), and the
"Help impact" lines of these app reports: `../familyplanner-app/claude-reports/2026-12-0{6,7}/`
(grep -l "chat" there, read only their `## Help impact` parts) and
`../familyplanner-app/claude-reports/2026-12-09/00{1,2}-*`. The privacy paragraph is written the
same day by prompt 001 (`legal/privacy.en.html` `id="chat"`) — link to it, do not repeat it.

## Requirements
1. **Topic** `chat` in `HELP_TOPICS` (`site.config.mjs`) with an EXISTING icon name from
   `HELP_ICONS` (a new name would need an app change). Place it after `family`. Every help locale's
   `help/<code>/_ui.json` gets `topics.chat.{title, summary}` (en: "Chat" / "Talk with your family
   where your plans are — locked, only your family can read it."; de: "Chat" / "Schreib mit deiner
   Familie dort, wo eure Pläne sind – verschlüsselt, nur ihr könnt es lesen.").
2. **English articles** in `help/en/chat/` — all `since: 99.0.0`, `updated:` today,
   `mediaPending:`, within the limits of `tools/help-lib.mjs`. Easy words, "you". Suggested split
   (merge or split if the limits need it; at most 4 articles):
   - `chat-basics` — where the chat is (the tile / the route), the family chat that exists by
     itself, a new group with picked people of the same family, leave a group, mute, the lock line
     ("only your family's phones can read it"), "Be kind" before the first message, a new phone
     needs a yes on your other phone (link the vault sharing article id if that is where this is
     explained), works only in the app on phones and tablets.
   - `chat-photos-cards` — photos (up to 10, the place is removed, Save to phone; on Android 10
     and older Save opens the share sheet), reply, emoji reactions (one per person), Daili cards
     (an event, a shopping / to-do / stock list, a recipe — not a wish list, not Budget, Cycle,
     Vault or Notes; a private thing shows "You cannot see this" to the others).
   - `chat-edit-delete-report` — edit within 15 minutes, delete for everyone, a parent (admin)
     can delete any message in a chat they are in, report a message (what is sent to the Daili
     team: that message and up to 5 before it — link the privacy anchor `#chat`), hide a person,
     save a copy of a chat, "Show message text" in notifications (Settings → Notifications).
   - `chat-children` — a child needs their own login; parents switch "May use chat" per child
     (Family → the child); parents cannot read groups they are not in.
   - `related:` between them, plus existing article ids that fit (family roles / children,
     notifications, vault sharing) — look them up, never invent an id.
   - **Route check** as in the Contacts prompt: cover EVERY `/chat…` path that `route_names.dart`
     has, spelled exactly; none in `help/routes-allowlist.json`.
3. **Translations:** every article in all `HELP_LOCALES` (25) by
   `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`; the screen words of each language from
   `../familyplanner-app/lib/l10n/app_<tag>.arb` (chat keys). Write EN and DE yourself (German
   "du"); translate the others with sub-agents; wait for all of them before the commit.
4. Do not change any other article, the legal pages, or `content/*.json`.

## Constraints
- 🔴 Nothing becomes visible before the release: every new article `since: 99.0.0`.
- Write only what the app code shows. A behaviour you cannot confirm → leave it out and list it
  in the report.
- No user names, no numbers of users.
- Trap for the report: do not put the word "status" and the word "blocked" on one line unless the
  run really is blocked.

## Build
`npm run build` passes (the help checks included).

## Commit & push
`docs(help): Chat — hidden help topic (25 languages) (#824)`; body includes
`Prompt: claude-prompts/2026-12-10/002-help-chat.md`. **Push now.** Do NOT deploy.

## Report
`claude-reports/2026-12-10/002-help-chat.md` (check `wc -c` is not 0): the English articles as
text, the article ids, the routes covered, what you left out (could not confirm), commit SHA,
push result, `## Open items for the owner` (`./deploy.sh` after review; at the 1.19.0 help sync:
`since: 1.19.0` + pictures), `## Help impact`: new topic `chat` (N articles, hidden).
