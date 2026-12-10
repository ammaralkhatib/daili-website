# 001 — Privacy policy + terms: the chat (#824 #663)

**Result:** done · **Commit:** `b894dcf5` docs(legal): the chat — locked on the phone, what our server sees, reports, how long (#824 #663). Pushed to origin/main (57 files: 28 privacy pages, 28 terms pages, `tools/check-legal.mjs`). `./deploy.sh` was NOT run: Ammar deploys after Planning Claude's review.
**Step 0:** `e0afa89c` docs(plan): sync planning docs (the `claude-prompts/2026-12-10/` folder), pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched, as in earlier runs.

I read the code at api `2b643493` (main) and app `6a6fd7cbb` (main), plus the four "Accepted" lines of the CHAT-PLAN wire contracts (rounds 1, 1b, 2, 3).

## New text — English (`legal/privacy.en.html`, new paragraph `id="chat"` right after `#vault-sharing`)
> **Chat (optional).** Each family or group has one family chat for all members with their own login, and members can start their own groups with other members of the same family; children without their own login cannot chat. The chat works only in the app on phones and tablets — not in the web app, on wall screens, on TRMNL, in widgets, on the watch, in AI apps or in e-mails. Message texts, photos, replies, emoji reactions, Daili cards and a group's name, emoji and colour are locked (end-to-end encrypted) on the sender's phone. The keys that open them are made on the phones and reach our server only locked for one allowed phone at a time — the same phones as for shared folders, and a new phone needs a yes in the same way (see the previous paragraph, also for what we store about each phone). As there, your phone trusts our server's word on which phones belong to a family member, and there is no "safety number" to compare. So we cannot read your messages, photos or group names. What our server can read: which chats a family has, who is in each and since when, and who started a group; for each message, who sent it from which phone, to which chat and when, its locked size, and whether it is a text, a photo, a card, a reaction, an edit or a delete — for the last three also which message it belongs to; who deleted a message; how many photos a message has, how big each one is and which photos a phone loads; how far each person has read and how many messages they have not read yet; the time of a person's last "… is writing" signal, until they stop or send; who has muted a chat or turned off chat notifications, and whether a phone's app shows chat notifications itself; who hides whom; whether a parent has switched chat off for a member; and when a person accepted the chat rules ("Be kind"). Locked messages and locked photos stay on our server **until they are deleted** — unlike shared folders, they are not deleted after 30 days. The locked photos lie in our private storage at Hetzner Online GmbH in Germany; a photo that was uploaded but never sent is deleted after one to two days. Before a photo leaves the phone, the phone makes it smaller and writes it anew without its metadata, so without the place where it was taken; what can be seen in the picture stays. "Save to phone" asks on an iPhone only for permission to add photos. You can edit your own message for 15 minutes, and our server keeps only the newest locked text. "Delete for everyone" empties the locked message on our server and deletes its photos; you can delete your own messages, and a parent with the admin role can delete any message in a chat they are in. Parents cannot read groups they are not in. A group that its maker or a parent deletes, or that nobody is left in, is deleted with all its messages and photos; when a family is deleted, all its chats are deleted. If you leave the family, your messages stay in its chats. When your account is deleted for good after the 30 days, your messages, photos and reactions are deleted on our server and removed from every phone. Chat notifications go only to the people in that chat, through Google's Firebase Cloud Messaging (and Apple's push service for iPhones). They name the family and the sender's first name and say whether it is a message, a photo or something shared ("… sent a message"), never a group name or a card's title. With "Show message text" on, the sender's phone adds a short locked copy of the text that only the receiving phone can open; our server and the push services cannot read it, and our server does not keep it. If you switch it off on a phone, that phone keeps no key for these copies and shows only who wrote. A Daili card carries only the kind and number of an event, a list or a recipe, locked. To show a card, your phone may load that event, list or recipe from our server, as when you open it in the app. "Save a copy of this chat" makes a text file on your phone that you share from there; it is never uploaded. "Hide messages from …" is kept on our server so that no notifications come from that person; they are not told. **Reports:** when someone reports a message, their phone sends us a readable copy of that message and up to 5 messages before it, the reason and an optional note; a photo is never sent, only the words with it and the mark that it was a photo. This is the only way we ever see chat text. Our server adds the senders' first names and the times from its own records. The report is stored encrypted and only the operator of Daili sees it, in an internal overview; the e-mail we get about it holds no text, no note and no name. The reported person is not told. A report is deleted after 90 days. When an account is deleted for good, the reports made by or about that person are deleted, and their words are blanked in the other reports. Your data export lists the chats you are in, how many messages and photos you sent, and the reports you made. Legal basis: performance of the contract with you (Art. 6(1)(b) GDPR); for reports, our legitimate interest in a safe chat for families (Art. 6(1)(f) GDPR).

The smaller English changes:
- **`#wall-screens`:** "…never Notes, Budget, Documents and Photos, **the chat**, the activity list or connected accounts."
- **`#ai-apps`:** "Budget, Cycle, the photos & documents vault, **the chat**, other members' private items, … never reach an AI app."
- **Service providers (Hetzner), section 5:** "…the buddy clips of Habits, the locked files of shared folders and albums while they wait **and the locked chat photos**".
- **Section 7, Hetzner:** the same words are added.
- **Section 7, first sentence:** "The Daili server, **which also holds the locked chat messages**, is hosted by Host Europe GmbH…"
- **Section 8, new second sentence:** "Locked chat messages and photos stay until they are deleted, and chat reports are deleted after 90 days (see "Chat" in section 4)." The link goes to `#chat`.
- **Section 9 (Children), added:** "A child with their own login can use the chat; a parent with the admin role can switch the chat off for each member who is not an admin ("May use chat"). Children without a login cannot chat."
- **Google Firebase list:** no change. FCM is already listed as "delivers our notifications", so the chat paragraph names it there instead.

## New text — German (`legal/datenschutz.de.html`, binding)
> **Chat (freiwillig).** Jede Familie oder Gruppe hat einen Familienchat für alle Mitglieder mit eigenem Login, und Mitglieder können eigene Gruppen mit anderen Mitgliedern derselben Familie anlegen; Kinder ohne eigenen Login können nicht chatten. Den Chat gibt es nur in der App auf Handys und Tablets – nicht in der Web-App, auf Wandbildschirmen, auf TRMNL, in Widgets, auf der Uhr, in KI-Apps oder in E-Mails. Nachrichtentexte, Fotos, Antworten, Emoji-Reaktionen, Daili-Karten sowie Name, Emoji und Farbe einer Gruppe werden auf dem Handy des Absenders verschlossen (Ende-zu-Ende-verschlüsselt). Die Schlüssel dazu entstehen auf den Handys und erreichen unseren Server nur verschlossen, jeweils für ein zugelassenes Handy – es sind dieselben Handys wie bei geteilten Ordnern, und ein neues Handy braucht genauso ein Ja (siehe den vorigen Absatz, auch dazu, was wir zu jedem Handy speichern). Wie dort vertraut dein Handy der Angabe unseres Servers, welche Handys zu einem Familienmitglied gehören, und es gibt keine „Sicherheitsnummer“ zum Vergleichen. Deshalb können wir deine Nachrichten, Fotos und Gruppennamen nicht lesen. Lesen kann unser Server: welche Chats eine Familie hat, wer seit wann in welchem Chat ist und wer eine Gruppe angelegt hat; zu jeder Nachricht, wer sie wann von welchem Handy in welchen Chat geschickt hat, ihre verschlossene Größe und ob sie ein Text, ein Foto, eine Karte, eine Reaktion, eine Bearbeitung oder eine Löschung ist – bei den letzten drei auch, zu welcher Nachricht sie gehört; wer eine Nachricht gelöscht hat; wie viele Fotos eine Nachricht hat, wie groß jedes ist und welche Fotos ein Handy lädt; wie weit jede Person gelesen hat und wie viele Nachrichten sie noch nicht gelesen hat; die Zeit des letzten „… schreibt“-Signals einer Person, bis sie aufhört oder sendet; wer einen Chat stummgeschaltet oder Chat-Benachrichtigungen ausgeschaltet hat und ob die App eines Handys Chat-Benachrichtigungen selbst anzeigt; wer wen ausblendet; ob ein Elternteil den Chat für ein Mitglied ausgeschaltet hat; und wann eine Person die Chat-Regeln („Seid nett zueinander“) angenommen hat. Verschlossene Nachrichten und verschlossene Fotos bleiben auf unserem Server, **bis sie gelöscht werden** – anders als bei geteilten Ordnern werden sie nicht nach 30 Tagen gelöscht. Die verschlossenen Fotos liegen in unserem privaten Speicher bei der Hetzner Online GmbH in Deutschland; ein Foto, das hochgeladen, aber nie gesendet wurde, wird nach ein bis zwei Tagen gelöscht. Bevor ein Foto das Handy verlässt, macht das Handy es kleiner und schreibt es neu, ohne seine Metadaten – also ohne den Ort, an dem es aufgenommen wurde; was auf dem Bild zu sehen ist, bleibt. „Auf dem Handy sichern“ fragt auf einem iPhone nur nach der Erlaubnis, Fotos hinzuzufügen. Deine eigene Nachricht kannst du 15 Minuten lang bearbeiten, und unser Server behält nur den neuesten verschlossenen Text. „Für alle löschen“ leert die verschlossene Nachricht auf unserem Server und löscht ihre Fotos; du kannst deine eigenen Nachrichten löschen, und ein Elternteil mit Admin-Rolle kann jede Nachricht in einem Chat löschen, in dem es ist. Eltern können Gruppen, in denen sie nicht sind, nicht lesen. Eine Gruppe, die ihr Ersteller oder ein Elternteil löscht oder in der niemand mehr ist, wird mit allen Nachrichten und Fotos gelöscht; wird eine Familie gelöscht, werden alle ihre Chats gelöscht. Verlässt du die Familie, bleiben deine Nachrichten in ihren Chats. Wird dein Konto nach den 30 Tagen endgültig gelöscht, werden deine Nachrichten, Fotos und Reaktionen auf unserem Server gelöscht und von jedem Handy entfernt. Chat-Benachrichtigungen gehen nur an die Personen in diesem Chat, über Firebase Cloud Messaging von Google (und für iPhones über den Push-Dienst von Apple). Sie nennen die Familie und den Vornamen des Absenders und sagen, ob es eine Nachricht, ein Foto oder etwas Geteiltes ist („… hat eine Nachricht gesendet“), nie einen Gruppennamen oder den Titel einer Karte. Ist „Nachrichtentext anzeigen“ an, legt das Handy des Absenders eine kurze, verschlossene Kopie des Textes bei, die nur das empfangende Handy öffnen kann; unser Server und die Push-Dienste können sie nicht lesen, und unser Server behält sie nicht. Schaltest du es auf einem Handy aus, hat dieses Handy keinen Schlüssel für diese Kopien und zeigt nur, wer geschrieben hat. Eine Daili-Karte enthält nur die Art und die Nummer eines Termins, einer Liste oder eines Rezepts, verschlossen. Um eine Karte anzuzeigen, kann dein Handy diesen Termin, diese Liste oder dieses Rezept von unserem Server laden, wie wenn du es in der App öffnest. „Kopie dieses Chats speichern“ erstellt eine Textdatei auf deinem Handy, die du von dort aus teilst; sie wird nie hochgeladen. „Nachrichten von … ausblenden“ wird auf unserem Server gespeichert, damit von dieser Person keine Benachrichtigungen kommen; sie erfährt davon nichts. **Meldungen:** Meldet jemand eine Nachricht, schickt sein Handy uns eine lesbare Kopie dieser Nachricht und von bis zu 5 Nachrichten davor, den Grund und eine freiwillige Anmerkung; ein Foto wird nie geschickt, nur der Text dazu und der Hinweis, dass es ein Foto war. Nur auf diesem Weg sehen wir überhaupt Chat-Text. Unser Server ergänzt die Vornamen der Absender und die Zeiten aus seinen eigenen Daten. Die Meldung wird verschlüsselt gespeichert, und nur der Betreiber von Daili sieht sie, in einer internen Übersicht; die E-Mail, die wir dazu bekommen, enthält keinen Text, keine Anmerkung und keinen Namen. Die gemeldete Person erfährt davon nichts. Eine Meldung wird nach 90 Tagen gelöscht. Wird ein Konto endgültig gelöscht, werden die Meldungen gelöscht, die diese Person gemacht hat oder die sie betreffen, und ihre Worte werden in den anderen Meldungen geleert. Dein Datenexport nennt die Chats, in denen du bist, wie viele Nachrichten und Fotos du gesendet hast und die Meldungen, die du gemacht hast. Rechtsgrundlage: Erfüllung des Vertrags mit dir (Art. 6 Abs. 1 lit. b DSGVO); für Meldungen unser berechtigtes Interesse an einem sicheren Chat für Familien (Art. 6 Abs. 1 lit. f DSGVO).

German small changes (the same places as in English):
- **Wall screens:** "…den Chat, die Aktivitätenliste…"
- **AI apps:** "…der Chat, private Einträge anderer Mitglieder…"
- **Hetzner, both places:** "…die Kumpel-Clips von Gewohnheiten, die verschlossenen Dateien geteilter Ordner und Alben, solange sie warten, sowie die verschlossenen Chat-Fotos speichert…"
- **Section 7:** "Der Daili-Server, auf dem auch die verschlossenen Chat-Nachrichten liegen, wird…"
- **Section 8:** "Verschlossene Chat-Nachrichten und -Fotos bleiben, bis sie gelöscht werden, und Chat-Meldungen werden nach 90 Tagen gelöscht (siehe „Chat“ in Abschnitt 4)."
- **Section 9:** "Ein Kind mit eigenem Login kann den Chat nutzen; ein Elternteil mit Admin-Rolle kann den Chat für jedes Mitglied, das kein Admin ist, ausschalten („Darf den Chat nutzen“). Kinder ohne Login können nicht chatten."

The quoted labels are the app's own words (app ARB keys `settingsChatShowText`, `chatMayUseChat`, `chatSaveCopy`, `chatRulesTitle`, `chatDeleteForEveryone`, `chatSaveToPhone`, `chatHideFrom`) and the api's push text `lang/<loc>/reminders.php` `chat_message_body`.

## Terms — changed (section 5 "Fair use", new paragraph `id="chat"`, all 28 locales, date 2026-12-10)
The terms have a content part (section 4) and a fair-use part (section 5). The chat rules went into section 5, right after its paragraph about suspending or closing an account.
- **EN:** "**Chat.** Be kind in the chat: no insults, no threats, nothing that hurts someone, and nothing unlawful. Anyone in a chat can report a message; we then get a copy of that message and up to 5 before it — the only chat text we ever see — and may act on it as described above, for example by closing an account. Family admins can delete any message in a chat they are in."
- **DE:** "**Chat.** Sei im Chat nett zu anderen: keine Beleidigungen, keine Drohungen, nichts, was jemanden verletzt, und nichts Rechtswidriges. Jede Person in einem Chat kann eine Nachricht melden; wir bekommen dann eine Kopie dieser Nachricht und von bis zu 5 Nachrichten davor – der einzige Chat-Text, den wir je sehen – und können wie oben beschrieben handeln, zum Beispiel ein Konto schließen. Familien-Admins können jede Nachricht in einem Chat löschen, in dem sie sind."
- **Not changed:** section 4 says "nobody outside your family can see it". The new section 5 paragraph names the one exception, the report copy, so I left section 4 as it is. Planning Claude may want a short pointer there.

## Facts 1–11: what the code shows
1. **Who; where: confirmed.**
   - The family chat holds every login member (`app/Services/Chat/ChatFamilyChat.php:14-15, 45-48`, `whereHas('user')`).
   - In a group, every member must be a current login member of the same family (`ChatGroupController.php:55, 88-99`).
   - Web: `daili-web/src/api/client.ts:97-98` does not send `chat` in `X-Daili-Supports`, so every chat route answers 404 CHAT_OFF there.
   - Wall screen: `ClientSupports::chat()` is false in screen mode (`app/Support/ClientSupports.php:167-174`), and `routes/api.php:1278` says a wall screen gets 403.
   - MCP: no chat tool (the only "chat" hit in `app/Mcp` is the word "ChatGPT").
   - Mails: the only chat mail is the owner's report mail. Widgets and watch: no chat code in `ios/FamCanvasWidgets` or the watch app.
   - Tablets: `chat_two_pane.dart` exists.
2. **Locked on the phone: confirmed.**
   - What the phone locks: text, reply, card and photo keys (`lib/features/chat/domain/chat_trust.dart:536-604`: `chatTextJson`, `chatImageJson`, `chatCardJson`, `chatReactionJson` with the emoji, `chatEditJson`). The group name, emoji and colour are in the locked meta (`chat_models.dart:38-45`, `lockChatMeta`).
   - Keys are made on the phone (`core/chat/crypto/chat_box.dart:57`, `newChatKey`). They leave it only as a box locked for one phone's public key (`chat_box.dart:61-63`).
   - Opened keys live in memory only (`application/chat_keys.dart:33-36`). The server never opens a box (`app/Services/Chat/ChatKeys.php:14-16`, `ChatKeysController.php` header).
   - Columns: `body`, `meta` and `box` are locked (migration `2026_12_06_120000_create_chat_tables.php:18-20`).
   - New phone: the same Vault approval (`ChatAccess.php:28-30`, `requireApprovedIn`).
   - "We cannot read your messages" is TRUE: no chat key ever reaches the server unlocked.
3. **What the server can read: confirmed, from the migration columns.**
   - `chat_conversations`: family, kind, maker, key generation.
   - `chat_conversation_members`: `last_read_seq`, `unread_count`, `muted_until`, `muted_forever`, `created_at`, `typing_at`.
   - `chat_messages`: kind, sender, `sender_device_uid`, `created_at`, body (locked), `target_seq`, `edited_seq`, `deleted_at`, `deleted_by_user_id`.
   - `chat_files`: size and place.
   - Other tables and columns: `chat_hidden_users`, `family_members.chat_allowed`, `users.chat_rules_accepted_at`, `users.notify_chat`, `devices.chat_push`.
   - Delivery positions are NOT stored. Only the read position is, so the text says "how far each person has read".
   - Typing: one time per member, cleared by "stop" or by sending a text (`ChatMessageController.php:369-381`; `ChatMessageWriter` text path). It shows for 6 s (`config/chat.php:40`).
   - Photo loads: `GET chats/{chat}/files/{file}` hands out a link per photo (`ChatFileController.php:157`).
4. **How long: confirmed.**
   - Nothing expires on a timer. Messages and photos go only when they are deleted: by delete for everyone (`ChatMessageWriter.php:338-410`), a group delete (`ChatGroupController.php:221-224, 260-271` → `ChatMembershipMaintainer::deleteChats` :501), a family delete (`FamilyDeleter.php:88`, `FamilyPurger.php:74`, `familyGone` :66), or an account purge (`AccountPurger.php:224`, `accountErased` :165).
   - Photos: path `chat/<family>/<chat>/<id>` in the attachments bucket (`ChatFileController.php:101`). That bucket is Hetzner, as for vault sharing.
   - Unsent uploads are deleted after `file_pending_hours` 24 by a daily job at 03:55 UTC (`config/chat.php:60`, `PruneChatFiles.php`). So the real time is 24–48 h, and the text says "one to two days".
5. **Photos: confirmed.**
   - The phone shrinks each photo to a longest side of 1600 px and writes a fresh JPEG with every piece of metadata dropped (`data/chat_photo_preparer.dart:5-20`).
   - Save to phone uses `gal`, which on iOS is add-only (`data/chat_photo_picker.dart:182-207`, `NSPhotoLibraryAddUsageDescription`).
   - The plan line "what is in the picture stays" is written too.
6. **Notifications: confirmed.**
   - Who gets them: members of that chat only, not the sender, and not someone muted, hidden, switched off or in quiet hours (`ChatMessagePushNotifier.php:14-25`).
   - The title is the family name and the body is the first name + kind (`Fcm/Concerns/BuildsChatMessageMessage.php:49-74`; `lang/en/reminders.php:41-44`). **The family name and the sender's first name travel readable** (through FCM/APNs).
   - The preview travels as opaque bytes plus `chat_sender_name` (the first name) and is never stored (:100-118; there is no preview column in any migration).
   - Switch "Show message text" (`app_en.arb:12939-12941`): OFF = the phone holds no preview key (`decisions/chat.md` round 1b).
7. **Reports: confirmed, with one addition to the prompt.**
   - The phone sends the texts. The server adds kind, sender and first name from its own rows (`ChatReportController.php:127-175`). At most 6 entries are taken (`StoreChatReportRequest.php:35`), and picture fields are refused (:38).
   - Stored encrypted (`ChatReport.php:90-91`). Kept 90 days, handled or not (`config/chat.php:43`, `PruneChatReports.php`).
   - The owner mail carries only the id, reason, family id, time and count (`ChatReportController.php:186-215`).
   - **Addition:** at the purge, the reports MADE BY or ABOUT the person are deleted, and their words are blanked in the others (`ChatMembershipMaintainer.php:158-160, 214`). The text says both.
   - The data export lists the reports a person made (`ExportUserDataJob.php:636-640, 703-712`).
8. **Edit, delete, parents: confirmed.**
   - Edit: 15 min + 60 s grace (`config/chat.php:36-37`, `ChatMessageController.php:666`). The older text is emptied (`ChatMessageWriter.php:289-306`).
   - Delete: empties the body, deletes the photos and the reactions on it (:338-410). Allowed for the sender or a family admin (`ChatMessageController.php:343`).
   - Parents cannot see groups they are not in (`ChatAccess.php` `visibleChats`, :163-176; `chatParentsLockLine`).
   - Leaving keeps the messages (`memberLeft` :51-56, "Their messages stay").
   - The purge deletes the person's messages, and an `erased` row removes them on the phones (:130-145).
9. **Cards (#663): confirmed and written plainly.**
   - A card carries kind + id (+ family id, private flag, start) only, locked (`chat_trust.dart:574-590`).
   - To draw a card the phone uses its saved data first, then `GET /events/{id}`, `GET /lists` (the whole index, not the id) or the recipe detail `GET /recipes/{id}` (`presentation/chat_card_lookup.dart:102-126, 316-336, 384-418`).
10. **Save a copy: confirmed.** It is built on the phone and shared with `SharePlus` (`presentation/chat_copy.dart:1-5, 134`). No upload route exists.
11. **Same limits as shared folders: confirmed.** Chat uses the vault's one pin book (`features/vault_sharing/application/vault_pin_book.dart:1-17`; `chat_keys.dart:31`), and there is no safety-number code in `lib/features/chat`. The text says it in one sentence and points to `#vault-sharing`.

## Facts I could not confirm (left out)
- **Whether the locked chat photos in the bucket are in any backup.** I found no rule either way, so I did not write it. The database rows (locked messages) are in the 4-week server backups that section 8 already covers.
- **A Hetzner lifecycle rule for `chat/`.** I cannot see the console. The text does not promise one.
- **Left out to keep it short (all true):**
  - a person who joins a chat reads only from then on;
  - at most 20 groups per family;
  - 10 photos per message, each at most 4 MB locked;
  - a reaction or edit sends no push;
  - the silent "chat changed" ping to members' phones.
- **Plan "Accepted" lines not written** (too technical, like the vault ones):
  - a hostile server could add a member or phone, drop or hold back messages, or show a false notification preview;
  - a report's words cannot be proven;
  - a pre-signed photo link works for 15 minutes for anyone holding it;
  - the unlocked photo cache on the phone;
  - a shown notification keeps the old text after an edit.

## Website texts outside `legal/` that the chat makes false (found, NOT changed)
- **`blog/familywall-alternative.en.html:68`:** "daili has **no chat** and **no location sharing**". It is the same in the de, nb, nl, sv and uk copies (and their `.json`).
- **`site.config.mjs:1375-1376`:** the FAQ "Is there a FamilyWall alternative with chat and location sharing?" → "Not daili — it has neither."
- **`site.config.mjs:1386`:** the CTA "And what it does not have: chat and location sharing."
- These become false when the chat goes on with 1.19.0. Location sharing stays true. `content/*.json` has no chat claim. The `chat` icons in `WORKS_ICONS` are the AI-app tiles, so they need no change.

## Locales
- **Who translated:** 26 locales were translated from the English by 4 sub-agents (model Opus 5.5, foreground). I waited for all 4 before the build and the commit. One of the agents split its locales over forks of itself.
- **Checked on disk myself, all 56 files:**
  - numstat is privacy 8/7 and terms 2/1 for every file;
  - exactly one `id="chat"` and one `datetime="2026-12-10"` each;
  - each new line starts `<p id="chat"><strong>` and ends `</p>`;
  - every privacy page has one `href="#chat"`;
  - no raw `&` and no unbalanced `<p>`/`<strong>`/`<a>`/`<span>` in the added lines;
  - every chat paragraph has 15, 30, 90, 5, Hetzner and Firebase Cloud Messaging;
  - no glued sentence joins, except ja/zh, where no space after "。" is normal.
- **Labels:**
  - every locale with an app ARB used the ARB words, and the api's `chat_message_body`;
  - **ar, hi and ru have no app or api strings**, so the agent translated their labels — a native check is worth it;
  - the agents also used `chatTypingOne` for "… is writing".
- **Translator notes worth a look:**
  - **nl, fi, tr:** the word for "report" clashes with the word for "notification", so other words were picked (nl "Berichten melden", fi "Ilmoitukset viesteistä", tr "Şikâyetler").
  - **ru, uk:** section 8's "if you delete" was made "if you delete your account" so it still points at the account.
  - **ar:** "a parent" was fixed from a dual form.
  - **Terms "Be kind" sentence:** written in the singular in es, it, pt, ro and fi, and in the plural (as the app) in pl, cs and sk.
  - **da, nb:** these copy the file's own way of citing the GDPR.

## Guard and build
- **`tools/check-legal.mjs`:** `CHAT_MUST_CONTAIN` = `id="chat"` in every privacy AND terms locale, with the WHY line pointing to this prompt.
- **Proof that it fails:** on a temp copy of `legal/` + `tools/`, I removed the anchor from `datenschutz.de.html` and `terms.fr.html`. The guard exited 1, naming both files.
- **`npm run build`:** exit 0, `build OK · 4157 pages`. Running `node tools/check-legal.mjs` alone gives `legal OK · 2 document(s) × 28 locale(s)`.
- **`npm test`:** exit 0.

## For the store privacy forms (Ammar fills them)
| What | Off the device | Linked to the account | Tracking | Optional |
|---|---|---|---|---|
| Messages, photos, replies, reactions, cards, group names (user content) | only locked, end-to-end; we cannot read them; kept until deleted | yes (who sent it) | no | yes — chat is optional |
| Photo location / EXIF | no — removed on the phone before upload | — | no | — |
| Device IDs | the same Vault phone key + random id as shared folders; plus per phone "can draw chat pushes" | yes | no | yes |
| Usage / metadata (who wrote when, kind, size, read position, typing time, mute, hide, parents' switch, "Be kind" yes) | yes, readable on our server, for app functionality | yes | no | yes |
| Readable text — only in a report | the reported message + up to 5 before, the reason, a note, first names; encrypted, 90 days, only the operator | yes (reporter and reported) | no | yes (only if someone reports) |
| Push | through Google FCM (+ Apple APNs): the family name and the sender's first name readable; the text only as a locked preview | yes | no | yes (switches "Chat" and "Show message text") |
| Contacts, location, health, ads ID | not collected by the chat | — | — | — |

- **Apple, "App Privacy":** user content that only the people in the conversation can read (end-to-end) usually does not have to be declared as collected. The readable report copy IS collected: "Other User Content", linked, app functionality and safety. Usage metadata is "Product Interaction" / "Other Usage Data", linked.
- **Google, "Data safety":** "Messages: Other in-app messages" and "Photos". Data that only passes through end-to-end encrypted is usually not "collected", but the report copy is. Encrypted in transit: yes. Users can ask for deletion: yes.
- **Export compliance:** also check the store's "uses encryption" answer.
- Please check each answer against the store help texts; I did not open the store consoles.

## Changelog
No line: only the legal pages and the guard changed.

## Open items for Ammar
- Planning Claude reviews EN + DE (privacy and terms). Then Ammar runs `./deploy.sh` (this push does not put the site live). Deploy before chat goes on for everyone.
- A follow-up prompt for the FamilyWall texts that say Daili has no chat (list above), timed with the switch-on.
- Native checks for ar, hi and ru (labels translated by the agent) and for the "report" word in nl, fi and tr.
- Side note: privacy section 12 says "if they differ, the English version applies". The prompt calls German binding. I did not change it.
- The store privacy forms (table above).

## Help impact
none (legal pages only; the chat help article is prompt 002).
