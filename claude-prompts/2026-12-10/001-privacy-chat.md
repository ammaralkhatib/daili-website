# Privacy policy (+ terms if needed): the chat — what is locked, what our server sees (#824 #663) — PUSH, NO DEPLOY

## Why
The chat (a family chat and own groups, end-to-end encrypted, with photos, replies, emoji
reactions and Daili cards) goes ON for everyone with app 1.19.0 (Ammar 2026-12-09; the two-phone
check passed 2026-12-10). Before the switch, the privacy policy must say what the chat does with
data, and Ammar must be able to fill the App Store "App Privacy" and Google Play "Data safety"
answers. Today the policy does not describe the chat at all.

Way of working exactly as in `claude-prompts/2026-12-06/001-privacy-vault-sharing.md` (read it and
its report `claude-reports/2026-12-06/001-privacy-vault-sharing.md` FIRST — the chat is built on the
same phone keys, and the new paragraph should sit next to `id="vault-sharing"` and read the same
way): **you write the sentences** in the style of `legal/privacy.en.html` and
`legal/datenschutz.de.html` (German is the binding one, "du") — **after checking every fact below
against the code** in `/Users/ammarkhatib/Herd/familyplanner-api` and `../familyplanner-app`. A
fact the code does not confirm → do NOT write it; list it under "Facts I could not confirm".
Planning Claude reviews English + German before Ammar deploys.

Where to read (do not read whole plans, they are very long):
- api: `config/chat.php`, `routes/api.php` (the chat routes), `app/Http/Controllers/Api/V1/Chat*`,
  `app/Services/Chat/`, the four chat migrations (`database/migrations/*chat*`),
  `app/Console/Commands/PruneChatFiles.php`, `PruneChatReports.php`, the account purge
  (grep `chat` in the purge job / service), `lang/en/` push + mail texts for chat, `decisions/chat.md`.
- app: `lib/features/chat/`, `lib/core/chat/` (not the crypto math — only WHAT is locked),
  `lib/l10n/app_en.arb` chat keys.
- plan, only these parts of `../familyplanner-app/claude-prompts/CHAT-PLAN.md`: the four sections
  that start with `## Wire contract` (grep -n them), and only their privacy-relevant lines.

## The facts to check, then cover
1. **What the chat is, who is in it:** one chat per family or group for all members with their
   own login, plus own groups with picked members of the same family. Children without a login
   cannot chat. Phones and tablets only — no chat on the web app, wall screens, TRMNL, widgets,
   the watch, the AI apps (MCP) or the mails. Check.
2. **Locked on the phone (end-to-end encrypted):** message texts, photos, replies, emoji
   reactions, cards and group names are locked on the sender's phone with keys only the members'
   allowed phones have (the Vault 2 phone keys; a new phone needs a yes, as for shared folders).
   We cannot read them. Check what exactly is locked, and that no key reaches the server
   unlocked. Say only what is true.
3. **What our server CAN read:** which chats exist and who is in them; for each message who sent
   it, to which chat, when, its locked size and its kind (text, photo, card, reaction, edit,
   delete); the number and size of photos; who reacted to which message (not the emoji); read /
   delivery positions if stored; "is writing" signals (who, when — check if and how long they are
   kept); who hid whom; the parents' "may use chat" switch; that "Be kind" was accepted; reports
   (see 7). Check the columns of the chat tables and write the true list in user words.
4. **How long:** locked messages and locked photos stay on our server **until they are deleted**
   (this is different from shared folders — say it plainly). Locked photos lie in our private
   storage at Hetzner in Germany (folder `chat/`); an upload that is never sent is removed after
   about 24 hours (`file_pending_hours`). Check when a message / photo is deleted (delete for
   everyone, a group deleted, a family deleted, an account purge) and write what is true.
5. **Photos:** made smaller on the sender's phone and sent without their metadata, so without
   the place (GPS). "Save to phone" asks only to ADD photos on the iPhone. Check.
6. **Notifications:** the push goes only to the members of that chat, through Google Firebase
   (and Apple). With "Show message text" ON, the sender's phone adds a short LOCKED copy of the
   text that only the receiving phone can open — our server and the push services cannot read
   it, and the server does not keep it. With it OFF, the push says only "<name> sent a message".
   A card's title or a group name is never in a push or the chat list. Check the exact words in
   `lang/en/` and the app; check whether the family name / sender's first name travel readable.
7. **Reports — the one way Daili sees chat text:** when someone reports a message, THEIR phone
   sends a readable copy of that message and up to 5 before it (a photo only as a mark "Photo",
   never the picture), the reason, the note and the first names. It is kept encrypted for 90 days
   (`report_keep_days`), only the Daili team sees it, and the mail to the team holds no text and no
   name. At an account purge that person's words are blanked in report copies. Check; legal basis
   as the page does it elsewhere (likely legitimate interest in safety, Art. 6(1)(f) GDPR — say
   what the code and the page support).
8. **Edit, delete, hide, parents:** an edit is possible for 15 minutes and the server keeps only
   the newest locked text; delete for everyone empties the locked bytes; a family admin can
   delete any message in a chat they are in; parents cannot read groups they are not in; a person
   who leaves the family keeps their messages in the chat; at an account purge (after the 30 days)
   that person's messages are deleted on the server and removed on every phone. Check each.
9. **Daili cards — be honest (#663):** a card carries only the kind and id of an event, a list or
   a recipe, locked. But when a phone draws a card it may load that thing from our server
   (`GET /recipes/{id}`, `GET /events/{id}`, `GET /lists` — check which), so from the timing our
   server could link a card to a thing. Write ONE short plain sentence that says this (e.g. "To
   show a card, your phone may load that event, list or recipe from our server, as when you open
   it in the app."). Do not claim the server can never know which thing a card names.
10. **Save a copy:** the readable copy of a chat is made on the phone and shared from there; it
    is never uploaded. Check.
11. **Same limits as shared folders:** the list of a person's phones comes from our server and
    there is no safety number to compare — say it in one short sentence or point to the
    `#vault-sharing` paragraph, if the code confirms it is the same for the chat.

## Where the text goes
- Privacy: ONE new paragraph right after `id="vault-sharing"` with the anchor `id="chat"`, bold
  lead like **"Chat (optional)."**, covering facts 1–11, as short as the facts allow.
- The service-providers list: Hetzner (locked chat photos) and Google Firebase (chat pushes) —
  add only what is new. "Where data lives" (section 7): the locked chat photos and messages.
- The retention part, if the page has one: messages and photos until deleted; reports 90 days.
- `#ai-apps` and `#wall-screens`: add that the chat is never shown there, if these parts list
  what is never shown (they do for the vault).
- The children part of the page (if there is one): children with a login can chat, parents have
  a switch per child. Check `decisions/accounts.md` (api) for the age rules first.
- **Terms** (`legal/terms.*.html`, `nutzungsbedingungen.de.html`): read them. If they have a part
  on user content / acceptable use / reporting, add the chat in 2–4 sentences (be kind, no
  illegal content; anyone can report a message; the Daili team sees only what is reported and can
  act on it, e.g. end the account; admins can delete messages in their family's chats). If the
  terms have no such part, add none and say so in the report — do not invent a new section.

## Requirements
1. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same change in every other
   `legal/privacy.*.html` (28 locales). "Last updated" (text and `datetime`) = the day of this run.
   The terms only if the rule above says so (then all terms locales, same date rule).
2. You write English and German yourself. Other locales: translate from the English (sub-agents
   allowed; wait for all before the commit). Check every file on disk: same diff shape, the date,
   complete `<p>…</p>`, the anchor `id="chat"` in each privacy file.
3. Guard `tools/check-legal.mjs`: a must-contain check that every privacy locale has `id="chat"`,
   with a WHY line pointing to this prompt.
4. No website text outside `legal/` changes here (the help article is prompt 002). If the home
   page or `content/*.json` say something the chat makes false (e.g. "Daili has no chat"), list it
   in the report — do not change it.

## Constraints
- Write nothing the code does not confirm. "We cannot read your messages" only if no chat key
  ever reaches the server unlocked.
- No name of a user, no number of users, nothing about tests or how the feature went live.
- German is binding; "du".
- Trap for the report: do not put the word "status" and the word "blocked" on one line unless the
  run really is blocked — the run script reads that as a stop.

## Build
`npm run build` passes (`legal OK · … 28 locale(s)`). Check that the guard would fail without the
new anchor (on a copy in a temp folder, or by reading the code).

## Commit & push
`docs(legal): the chat — locked on the phone, what our server sees, reports, how long (#824 #663)`;
body includes `Prompt: claude-prompts/2026-12-10/001-privacy-chat.md`. **Push now.** A push does NOT
put the website live — do not deploy.

## Report
`claude-reports/2026-12-10/001-privacy-chat.md` (file-write tool; check `wc -c` is not 0):
- the full new ENGLISH and GERMAN paragraphs as text (and the terms sentences, if any);
- per fact 1–11: confirmed (file:line) or "could not confirm";
- "Facts I could not confirm";
- the terms answer: changed (where) / no user-content part, not changed;
- website texts outside `legal/` that the chat makes false (found, not changed);
- **For the store privacy forms (Ammar fills them):** a short plain list of what the chat
  collects or processes and what not, in the same shape as the vault report's list (user content —
  messages, photos: off the device only locked; device ids; usage / metadata; what is readable
  only in a report; push through Firebase), and for each: linked to the account yes/no, tracking
  no, optional yes/no;
- commit SHA, push result;
- `## Help impact`.
