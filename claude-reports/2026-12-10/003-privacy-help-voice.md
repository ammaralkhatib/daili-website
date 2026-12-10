# 003 — Voice commands: privacy paragraph (28) + hidden help article (25) (#642)

**Result:** done · **Commit:** `8326fcc9` docs(legal,help): voice commands — what goes to Gemini, what is stored, hidden help article (#642). Pushed to origin/main (`a5c052b5..8326fcc9`), 54 files: 28 privacy pages, 25 help articles, `tools/check-legal.mjs`. `./deploy.sh` was NOT run.
**Step 0:** `a5c052b5` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched.

Code read at api `465eae60` and app `fb7d7c4a2` (main; voice is not in the live tag v1.18.0+26). Plan: only the VOICE-PLAN parts the prompt named.

## Privacy — English (`legal/privacy.en.html`)
**Where:** right after the "Speaking a note …" paragraph (`#voice`). It builds on that paragraph's speech-recognition sentence ("as in the previous paragraph"), so it reads better there than after "AI features".

> **Voice commands (optional).** Voice commands are being rolled out with a new app version, so they may not be offered to you yet. On the Home screen of the app, an adult can tap the microphone and say what Daili should do, for example "Add milk and eggs to the shopping list" or "Move the dentist to Friday at 3". Your phone's own speech recognition (from Apple or Google) turns the words into text, as in the previous paragraph; no audio reaches Daili, and none is stored. You see the words while you speak and can switch to typing to correct them before they are sent. The text then goes to our server and, once and only to answer, to Google's Gemini AI (Google Ireland Ltd.), together with the app language, today's date, weekday and time and your time zone, the names of your family's members and children, the names of the shopping and to-do lists you can see, your family's event category names and the four meal times (breakfast, lunch, dinner, snack); the names go along with internal numbers. Gemini never gets your events, notes, list items, recipes or meals, and so nothing from Google, Outlook or iCloud calendars. For a change or a delete, Gemini only says what to look for (for example "dentist" and a day); our server searches, nothing it finds goes to Gemini, and the app shows you what it found and asks before it changes or deletes anything. Google does not use this data to train its models. We do not store the sentence you said or write it to our logs. For each command our server keeps a short record — who, in which family, when, how many things were added, the answer the app showed (which can hold words from what you said, for example the name of a thing that was added, found or not found) and, for a change or a delete, what to do after your "Yes" — so that a repeated request never adds anything twice, and deletes it after one to two days. As for the other AI features, we also note for each command who made it, when and whether it worked, without any text, and keep this for up to 13 months. Each person has 5 voice commands a day, or 50 with Daili Plus; we count them apart from the monthly AI actions, and a command that does nothing does not count. Voice commands ask the same "18 or older" question as the other AI features (see "AI features" above). The microphone in a list's add field, which children can use too, only puts the words into the field as text; nothing goes to Gemini. Voice commands are not in the web app or on wall screens.

**"AI features (optional)." list, changed:** "…suggesting dishes from food you pick or from a photo of your food, in Notes, making events, to-dos or shopping items from a note and writing a short summary of a note's video, web page or text, **and understanding [voice commands](#voice-commands)**." (The "and" before "in Notes" was dropped so the list still reads well.)

**Section 8, new sentence after the chat one:** "The record of a voice command is deleted after one to two days (see ["Voice commands"](#voice-commands) in section 4)."

Service providers: no change (Gemini / Google Ireland is listed already).

## Privacy — German (`legal/datenschutz.de.html`, binding)
> **Sprachbefehle (optional).** Sprachbefehle kommen mit einer neuen App-Version, deshalb werden sie dir vielleicht noch nicht angeboten. Auf dem Startbildschirm der App kann eine erwachsene Person auf das Mikrofon tippen und sagen, was Daili tun soll, zum Beispiel „Milch und Eier auf die Einkaufsliste“ oder „Verschieb den Zahnarzt auf Freitag um 15 Uhr“. Die Spracherkennung deines Handys (von Apple oder Google) macht aus den Worten Text, wie im vorigen Absatz; keine Aufnahme erreicht Daili, und keine wird gespeichert. Du siehst die Worte, während du sprichst, und kannst zum Tippen wechseln, um sie zu korrigieren, bevor sie gesendet werden. Der Text geht dann an unseren Server und einmalig, nur für die Antwort, an die KI Gemini von Google (Google Ireland Ltd.), zusammen mit der App-Sprache, dem heutigen Datum, Wochentag und der Uhrzeit sowie deiner Zeitzone, den Namen der Mitglieder und Kinder deiner Familie, den Namen der Einkaufs- und Aufgabenlisten, die du sehen kannst, den Namen der Terminkategorien deiner Familie und den vier Essenszeiten (Frühstück, Mittagessen, Abendessen, Snack); die Namen gehen mit internen Nummern mit. Gemini bekommt nie deine Termine, Notizen, Listeneinträge, Rezepte oder Mahlzeiten und damit nichts aus Google-, Outlook- oder iCloud-Kalendern. Bei einer Änderung oder Löschung sagt Gemini nur, wonach gesucht werden soll (zum Beispiel „Zahnarzt“ und ein Tag); unser Server sucht, nichts Gefundenes geht an Gemini, und die App zeigt dir, was sie gefunden hat, und fragt, bevor sie etwas ändert oder löscht. Google verwendet diese Daten nicht zum Trainieren seiner Modelle. Den gesagten Satz speichern wir nicht und schreiben ihn nicht in unsere Protokolle. Zu jedem Befehl speichert unser Server einen kurzen Eintrag – wer, in welcher Familie, wann, wie viele Dinge hinzugefügt wurden, die Antwort, die die App gezeigt hat (sie kann Worte aus dem Gesagten enthalten, zum Beispiel den Namen einer Sache, die hinzugefügt, gefunden oder nicht gefunden wurde), und bei einer Änderung oder Löschung, was nach deinem „Ja“ zu tun ist –, damit eine wiederholte Anfrage nie etwas doppelt hinzufügt, und löscht ihn nach ein bis zwei Tagen. Wie bei den anderen KI-Funktionen notieren wir außerdem zu jedem Befehl, wer ihn wann gegeben hat und ob er geklappt hat, ohne jeden Text, und bewahren das bis zu 13 Monate auf. Jede Person hat 5 Sprachbefehle am Tag, mit Daili Plus 50; wir zählen sie getrennt von den monatlichen KI-Aktionen, und ein Befehl, der nichts bewirkt, zählt nicht. Sprachbefehle stellen dieselbe Frage nach „18 oder älter“ wie die anderen KI-Funktionen (siehe „KI-Funktionen“ oben). Das Mikrofon im Eingabefeld einer Liste, das auch Kinder nutzen können, schreibt die Worte nur als Text ins Feld; dabei geht nichts an Gemini. In der Web-App und auf Wandbildschirmen gibt es keine Sprachbefehle.

- **KI-Funktionen list:** "…das du auswählst oder fotografierst, in Notizen … schreiben **und [Sprachbefehle](#voice-commands) verstehen**."
- **Section 8:** "Der Eintrag zu einem Sprachbefehl wird nach ein bis zwei Tagen gelöscht (siehe [„Sprachbefehle“](#voice-commands) in Abschnitt 4)."

## Help article — `start-voice-commands`, topic `start`
File `help/en/start/voice-commands.md`, order 10 (after Read aloud), `since: 99.0.0`, `updated: 2026-12-10`, `mediaPending` set, `routes: /`, `tryIt: /`.
`related: start-home, start-read-aloud, notes-pictures-voice, lists-shopping` (all existing ids).
**Why `start`:** the microphone lives on Home (above +, and "Say it" in the + menu), next to `home.md` and `read-aloud.md`. Voice also adds events, notes and meals, not only list items, so `lists` would be too narrow.
**Body:** 150 words, which is the cap.

**Title:** Voice commands: say what to add or change
**Summary:** Tap the microphone on Home and say it. daili adds it, or shows you first what it will change or delete.

1. On Home, tap the microphone above **+**. Or hold **+** and tap **Say it**.
2. Speak, like "Milk and eggs on the shopping list". To fix words, tap them or **Type it**.
3. Stop talking or tap **Stop and send**.

You can add events, to-dos, shopping items, notes and meals, or tick off an item. Wrong? Tap **Undo**.

Change an event or item, or delete one thing? Say it: "Move the dentist to Friday at 3". First you see a card: tap **Yes, change it** or **Yes, delete it**. Several fit? Pick one. A deleted event, item or meal has no **Undo**. Not for repeating things or Google, Outlook and iCloud events.

> Note: Voice commands are for adults and need internet: 5 a day, 50 with Daili Plus. Children can speak into a list's add field. Only the text goes to Google's Gemini AI, never your voice. See the privacy policy, Voice commands.

- **Privacy pointer:** help bodies cannot hold links (help-lib), so the "what is sent" line names the privacy policy and its "Voice commands" part in words.
- **Route check:** `route_names.dart` has NO voice route; the voice sheet is a bottom sheet over Home. The article lists `/` (Home), as Read aloud does. `help/routes-allowlist.json` is unchanged.

## Facts 1–9
1. **Speech → text on the phone: confirmed.**
   - The phone's recognizer is used, on-device when the phone supports it (`lib/features/voice/application/voice_command_listener.dart:101-102, 194-201`). Otherwise Apple's or Google's service handles it, which is the existing "Speaking a note" wording.
   - Only `{text, locale, timezone, client_id}` is sent (`voice_command_repository.dart:57-63`; api `StoreVoiceCommandRequest.php:32-35`). No audio field exists, and nothing is recorded to a file.
   - The heard words show live. Tapping them or "Type it" stops the auto-send and opens an edit field (`voice_command_sheet.dart:431-447, 464-480`).
2. **What goes to Gemini: confirmed, with corrections.**
   - Sent: the sentence, the app language, date, weekday, time and **time zone**, people (`u<id>` / `c<id>` + display name), shopping and to-do lists only (not stock or wish lists; id + name + type), category names, and the four meal slots (`VoiceContextBuilder.php:36-113`; `GeminiVoiceCommandAiClient.php` `parts()`, `instructions()`, `wrapFamily()`; `MealPlanEntry.php:31`).
   - The names are display names, not "first names", so the text says "the names".
   - The ids are written as "internal numbers".
3. **What never goes to Gemini: confirmed.**
   - The context builder never reads events, notes, items, recipes or meals (`VoiceContextBuilder.php:17-30`).
   - Change and delete: there is ONE AI call (`VoiceCommandController.php:146`), and then the server searches (`VoiceThingFinder.php` header, "nothing it finds ever goes to the AI"; controller :159-160).
   - The "Yes" call runs with no AI call (:275-300).
4. **What is stored: confirmed, with corrections.**
   - The `voice_commands` table holds user, family, client_id, status, result, plan, actions_done and timestamps (migrations `2026_12_07_180200`, `2026_12_08_120000`). The sentence is not stored (`VoiceCommand.php` header; controller `command()`).
   - **But `result` holds the rows' titles**, which come from the AI's words or from the found things, and `plan` holds the new values that were said (`VoiceCommandRunner.php:403-428`; controller :549-556). The text says so.
   - Kept `KEEP_HOURS` 24 (`VoiceCommand.php:64`), but pruned by a **daily** job at 03:37 UTC (`routes/console.php:344-346`, `PruneVoiceCommands.php:21-24`). So the real time is 24–48 h, and the text says "one to two days", not "about 24 hours".
   - Log lines hold ids, counts, ms and tokens only (controller :236-249, :397-404).
   - **Also stored:** an `ai_usages` row per command (outcome, units, ms; no text; `AiUsageRecorder.php:188-198`), kept 13 months (`PruneAiUsages.php:13`). This came from the fact-check and is now in the text.
5. **No training: confirmed.** Voice uses the same shared `GeminiClient` (same `services.gemini.api_key`, same endpoint; `GeminiClient.php:36, 50-57`) as every other Gemini feature, and the page already says "Google does not use this data to train its models" for those.
6. **Adults only: confirmed.**
   - The server runs `AiAdultGate::ensure` before any limit check or AI call (controller :122, :301). An adult is someone with `adult_confirmed_at` set, or an admin of the active family (`AiAdultGate.php` `isAdult`).
   - The app asks "18 or older?" at the tap. "I'm under 18" hides the microphone (`voice_command_availability.dart`; `voice_command_sheet.dart` doc, checks 3–4).
   - Children: the microphone in a list's add field is phone speech only, with no server and no AI, and **everyone** gets it, children included (`list_dictation.dart` doc; `list_detail_widgets.dart:697-703`).
7. **Limit: confirmed.**
   - 5 a day on free and 50 on Plus; both founder rows get 50 (migration `2026_12_07_180100`). The count is per person per local day, in its own counter, never the monthly AI actions (controller header).
   - A unit is used only when something was really done (:178-189, :369-378). A failed, not-understood, "already there" or card-only command is not counted.
   - Not written: a shared cap of about 30 "AI requests that changed nothing" per person per day also applies (`AiUsageRecorder::gate`, controller :135). See below.
8. **Change and delete safety: confirmed, with one correction.**
   - Card first: nothing is written before "Yes" (controller V3/V4).
   - The card has up to 5 options, "Which one do you mean?" (`VoiceThingFinder::MAX_OPTIONS`).
   - Undo exists for adds, ticks and changes (`voice_undo.dart`).
   - Never for repeating events or items, or for anything with `source_subscription_id` (Google, Outlook, iCloud, subscribed calendars) (`VoiceThingFinder.php` header).
   - Only events and list items can be changed. Notes (your own) and meals can only be deleted.
   - **Correction to the prompt:** a deleted NOTE can be undone. It goes to the Trash, and Undo restores it (`voice_undo.dart` doc; `DeleteNoteVoiceWrite.php`; `VoiceCommandRunner.php:76-79, 424-426`). Only a deleted event, item or meal has no Undo, so the article says exactly that.
9. **Where it is: confirmed.**
   - The microphone is a white button 12 pt ABOVE the "+", on Home only (not Today). Holding "+" gives a lowest row **Say it** (`dashboard_quick_add_fab.dart:66-73, 88-91`).
   - The sheet shows "Listening…" (`cookWithListening`) and a stop button labelled **Stop and send** (`voice_command_sheet.dart:1046, 1146-1176`).
   - Offline it shows "Voice needs internet" (:948).
   - The web app has no voice command (no hit in `daili-web/src`). A wall screen gets `403 BOARD_FORBIDDEN`, because the route is not in `config/board.php` (controller header).

## Facts I could not confirm / left out
- **"No log ever holds any text":** not fully proven. If a write throws unexpectedly, `report($e)` logs the exception (`VoiceCommandRunner.php:98-101`; controller :365, :503), and a database error message can include a value such as an item title taken from the sentence. The text says only what is proven: the sentence is not stored and not written to our logs.
- **The shared "nothing changed" AI cap** (about 30 per person per rolling day, `rate_limits.ai_free_outcomes_per_day`) is left out of both texts as a technical detail. Planning Claude may want half a sentence.
- **Left out of help (word cap 150):** ticking a repeating to-do has no Undo; the 18+ question at the first tap; "Already there"; that the sheet sends by itself after a short pause (step 3 says "Stop talking").
- **AI features list:** the item "and understanding voice commands" follows the Notes items, so it could read as a Notes feature (a translator pointed this out). All 28 locales use the same structure; reword in all of them if wanted.

## Texts outside `legal/` + `help/` that voice makes false
None found. `content/*.json`, `site.config.mjs` and the blog make no "no voice" claim. The watch FAQ ("add … by voice") stays true.

Help texts that are now incomplete (NOT false; not changed, because the prompt allows one article only) — for the 1.19.0 help sync:
- `start-home` step 3 lists the + menu without **Say it**, and doesn't mention the microphone above +.
- `account-plus` names only AI actions and cloud, not the 50 voice commands a day.
- `lists-shopping` / `lists-todos`: the dictation microphone in the add field.

## For the store privacy forms (Ammar fills them)
| What | Off the device | Linked to the account | Tracking | Optional |
|---|---|---|---|---|
| Audio | none to Daili; the phone's recognizer may use Apple's or Google's service under their terms | — | no | yes |
| The spoken sentence (as text) | to our server and once to Gemini (Google Ireland) to answer; not stored, not logged | yes while being handled (sent with the signed-in account) | no | yes |
| Command record (who, family, time, counts, the shown answer, which can hold words from the sentence) | stored, deleted after 1–2 days | yes | no | yes |
| Usage count (who, when, ok or not, no text) | stored, 13 months; per-day counter for the limit | yes | no | yes |
| Names sent as context (family members, list names, categories) | to Gemini with the sentence, not stored by Gemini for training | yes | no | yes |

- **Apple:** "Audio Data" is not collected (only text leaves the phone). The text is "Other User Content", used for app functionality, linked. Usage counts are "Product Interaction", linked.
- **Google "Data safety":** "Voice or sound recordings" not collected. The text is "Other user-generated content" (processed, briefly stored). It is shared with Google as a service provider, which usually counts as not "shared".
- **iOS purpose texts** (`ios/Runner/Info.plist:142-145`):
  - Microphone: "…or tell Daili what to add…"
  - Speech: "…for a note, a list of food, or a thing to add. Daili gets only the text."
  - Both name voice commands only as "add". Changing or deleting by voice is not named. Consider adding "or change" in the app's next text pass.
- Please check each answer against the store help texts; I did not open the store consoles.

## Locales
- **Who wrote what:**
  - EN and DE written by me.
  - 24 other locales translated by 6 sub-agents, all model claude-opus-5-5, run in the foreground. I waited for all six before the build and the commit.
  - A seventh Opus agent fact-checked the English before translating. It found 2 misleading claims (the 13-month usage row; the stored answer can hold words from the sentence) and 2 too-broad ones. All are fixed or listed above.
- **Checked on disk myself** (`/tmp/help-voice/check-loc.mjs`, all 27 non-English locales OK):
  - every privacy page has numstat 3/2;
  - one `id="voice-commands"`, two `href="#voice-commands"`, `datetime="2026-12-10"`;
  - the new line comes right after `<p id="voice">`, starts `<p id="voice-commands"><strong>` and ends `</p>`;
  - tags are balanced and there is no raw `&`;
  - the paragraph names Gemini, Google Ireland, 5, 50 and 13;
  - insert edges were printed for all 26 locales and read by eye: no glued sentences.
  - All 25 help files pass `check-help`, with the same bold count and block structure as English.
- **Labels:**
  - All 23 help locales took their labels from `app_<code>.arb` (`voiceSayIt`, `voiceTypeIt`, `voiceStopAndSend`, `notesUndo`, `voiceYesChange`, `voiceYesDelete`), and the shopping example from `voiceExample1`.
  - **ar, hi and ru have no app ARB.** Their privacy wording and examples were translated by the agent, so a native check is worth it.
- **Translator notes:**
  - **Register:** the privacy pages keep each page's own register (cs "vy", tr "siz", id "kamu"). The help articles follow the help rules (tr "sen", id "Anda").
  - **sk, el:** "events" uses the page's word in privacy and the help's word in help.
  - **sv, da, nb:** "There is no **Undo** for a deleted …".
  - **es:** the app's `voiceExample2` says "a las 17:00" where English says "at 3". This is an app ARB oddity and not used here.
  - My English had "…one thing: say it: …" when the translators started. I changed it to "…one thing? Say it: …" afterwards (meaning unchanged). The translators had already avoided the double colon.

## Guard and build
- **`tools/check-legal.mjs`:** `VOICE_COMMANDS_MUST_CONTAIN` = `id="voice-commands"` in every privacy locale. Its WHY line points to `claude-prompts/2026-12-10/003`.
- **Proof that the guard fails:** run on the real files before the translations existed, it exited 1 with 26 errors, one per locale without the anchor. EN and DE passed.
- **`npm run build`:** exit 0, `build OK · 4157 pages`. The help check shows 146 articles per language, and `legal OK · 2 document(s) × 28 locale(s)`.
- **`npm test`:** exit 0.
- **The article is hidden:** it has no page in `dist/`, and it is in `dist/help/en.json` with `since 99.0.0`, as the chat articles are.
- No changelog file in this repo.

## Open items for the owner
- Planning Claude reviews EN + DE (privacy) and the EN help article. Then Ammar runs `./deploy.sh` (this push does not put the site live). Deploy before the 1.19.0 store submit.
- At the 1.19.0 help sync:
  - set `since: 1.19.0` on `start-voice-commands` and add the pictures (`mediaPending`);
  - update `start-home`, `account-plus` and the list articles (see above).
- Native checks for ar, hi and ru.
- Decide on the two left-out details above (the shared "nothing changed" cap; the rare error log).
- The store privacy forms (table above). Consider "or change" in the iOS purpose texts.

## Help impact
`start-voice-commands`: new hidden article (25 languages) — the Home microphone, what you can say, the card for a change or a delete, Undo, 5 / 50 a day, adults only, children's dictation in the list add field.
