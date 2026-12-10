# Voice commands: privacy paragraph (28) + hidden help article (25) (#642) — PUSH, NO DEPLOY

Every sub-agent you start MUST use model claude-opus-5-5. Write the report with the file-write tool.

## Why
Voice commands go ON for everyone with app 1.19.0 (Ammar 2026-12-09). An adult taps the
microphone on Home and says one sentence ("Add milk and eggs to the shopping list", "Move the
dentist to Friday at 3"); Daili adds it, or — for a change or a delete — shows a card and asks
first. The sentence is sent as TEXT to Google's Gemini AI. Today the privacy policy says nothing
about voice commands (its "AI features" list and its "Speaking a note" paragraph do not cover
them), and the Help center has no article. Both must exist before the store submit.

Way of working exactly as in `claude-prompts/2026-12-10/001-privacy-chat.md` (privacy) and
`claude-prompts/2026-12-10/002-help-chat.md` (help) — read both prompts and their reports FIRST:
**you write the sentences** in the style of the page — **after checking every fact below against
the code**. A fact the code does not confirm → do NOT write it; list it under "Facts I could not
confirm". Planning Claude reviews English + German before Ammar deploys.

Where to read (do not read whole plans — they are long):
- api `/Users/ammarkhatib/Herd/familyplanner-api`: `app/Services/Voice/` (above all
  `VoiceContextBuilder.php`, `VoiceContext.php`, `GeminiVoiceCommandAiClient.php`,
  `VoiceThingFinder.php`, `VoiceConfirmPlanner.php`), `app/Http/Controllers/Api/V1/VoiceCommandController.php`,
  `app/Http/Requests/Voice/`, `app/Models/VoiceCommand.php`, the `voice_commands` migration,
  `app/Console/Commands/PruneVoiceCommands.php` (+ its schedule in `routes/console.php`),
  the voice limit in `entitlements` / `config/`, `decisions/ai-and-meals.md` (adults-only AI).
- app `../familyplanner-app`: `lib/features/voice/`, `lib/core/media/voice_capture.dart`,
  `lib/l10n/app_en.arb` (voice keys — screen words EXACTLY as the app says them),
  `ios/Runner/Info.plist` (microphone / speech purpose texts).
- plan, only these parts of `../familyplanner-app/claude-prompts/VOICE-PLAN.md`: grep -n for
  "What the AI gets", "What is stored", "Safety", "Adults-only", "Free / Plus" and read only those.

## The facts to check, then cover
1. **Speech → text on the phone:** the phone's own speech recognition (Apple or Google) turns the
   words into text; Apple or Google may process the audio for this under their own terms (same as
   "Speaking a note"). **No audio** reaches Daili's server and none is stored. The heard text is
   shown and can be fixed by typing before it is sent. Check.
2. **What goes to Gemini (Google Ireland Ltd.), once, only to answer:** the sentence, the app
   language, today's date / weekday / time in the phone's time zone, the first names of the
   family's members and children, the names of the lists this person can see, the event category
   names, the meal slots. Check the exact list in `VoiceContextBuilder` and write the TRUE list in
   user words (ids that go along = "internal numbers", if any).
3. **What never goes to Gemini:** events, notes, list item texts, recipes — and so nothing from
   Google, Outlook or iCloud calendars. For a change or a delete, Gemini only says what to look
   for ("dentist", this week); **our server** searches, and you pick the match. Check that no
   found event / item title or text is sent to Gemini in the change / delete path.
4. **What our server stores:** a short record of the command (who, which family, the answer for
   a replay, counts, times) — **not the spoken sentence** — deleted after about 24 hours; the
   logs hold no text. Check the columns, the prune time and the log lines.
5. **Google does not use it to train** — only if the page already says so for the other Gemini
   features AND the voice client uses the same Gemini setup (same key / API). Check.
6. **Adults only:** the smart command is for adults (the same 18+ confirmation as the other AI
   features; an admin parent needs none). Children get only plain dictation into the normal add
   field — phone speech only, nothing to Gemini. Check.
7. **Limit:** 5 commands a day free, 50 a day with Daili Plus (and founders); it does NOT use the
   monthly AI actions; a command that fails does not count. Check the numbers in code — if they
   differ, write the code's numbers.
8. **Change / delete safety (help only):** a change or delete always shows a card first; if
   several things fit, you pick one; an add can be undone ("Undo"); a delete cannot be undone by
   voice, a deleted note goes to "Recently deleted"; not for repeating things, not for Google /
   Outlook / iCloud events. Check each in the app + api code.
9. **Where it is (help only):** the microphone on Home (above +) — check the exact place and the
   new listening sheet (app `2026-12-10/006`: big "Listening", a stop button with a label); offline
   it says it needs internet; on the web app and wall screens: check if there is a voice command
   (plan: not yet) — write only what is true.

## Where the text goes
- **Privacy:** ONE new paragraph with the anchor `id="voice-commands"` and a bold lead like
  **"Voice commands (optional)."**, placed right after the "Speaking a note …" paragraph (or right
  after "AI features (optional)." if that reads better — say which in the report), covering facts
  1–7, as short as the facts allow. Add "voice commands" to the list of features in the
  "AI features (optional)." paragraph in one short phrase that links to `#voice-commands`. Add
  nothing to the service-provider list unless something new is used (Gemini is there already).
  If the page has a retention part: the command record ~24 hours.
- **Help:** ONE English article, `since: 99.0.0` (hidden until the 1.19.0 help sync), `updated:`
  today, `mediaPending:`, in the topic that fits best (`start` next to `home.md`, or `lists` —
  say why), id like `start-voice-commands`, within the limits of `tools/help-lib.mjs`. Easy words,
  "you". Cover facts 6–9: where the microphone is, what you can say (add events, to-dos, shopping
  items, notes, meals; tick an item; change and delete with the card), Undo, the limit, adults
  only / children dictation, internet needed, and one line "what is sent" that links to the
  privacy anchor `#voice-commands`. `related:` existing ids only (Home, read aloud, notes voice,
  shopping) — look them up, never invent one. **Route check** as in prompt 002: if the app has a
  route for voice in `route_names.dart`, cover it exactly; if none, say so.
- Translations: the article in all `HELP_LOCALES` (25) by
  `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`, screen words from
  `../familyplanner-app/lib/l10n/app_<tag>.arb`. Privacy in all 28 `legal/privacy.*.html` +
  `legal/datenschutz.de.html`. Write EN and DE yourself (German binding for privacy, "du");
  translate the others with sub-agents; wait for all before the commit.

## Requirements
1. Privacy in every locale; "Last updated" (text and `datetime`) = the day of this run. Check every
   file on disk: same diff shape, the date, complete `<p>…</p>`, the anchor `id="voice-commands"`.
2. Guard `tools/check-legal.mjs`: a must-contain check that every privacy locale has
   `id="voice-commands"`, with a WHY line pointing to this prompt.
3. The help article (25 locales), hidden (`since: 99.0.0`).
4. No other article, no terms, no `content/*.json` change. If the home page or another text says
   something voice makes false, list it in the report — do not change it.

## Constraints
- Write nothing the code does not confirm. "No audio reaches Daili" only if the code proves it.
- No name of a user, no number of users, nothing about tests or how the feature went live.
- German is binding; "du".
- Trap for the report: do not put the word "status" and the word "blocked" on one line unless the
  run really is blocked — the run script reads that as a stop.

## Build
`npm run build` passes (legal + help checks). Check that the new guard would fail without the
anchor (on a copy in a temp folder, or by reading the code).

## Commit & push
`docs(legal,help): voice commands — what goes to Gemini, what is stored, hidden help article (#642)`;
body includes `Prompt: claude-prompts/2026-12-10/003-privacy-help-voice.md`. **Push now.** A push
does NOT put the website live — do not deploy.

## Report
`claude-reports/2026-12-10/003-privacy-help-voice.md` (file-write tool; check `wc -c` is not 0):
- the full new ENGLISH and GERMAN privacy paragraph + the changed "AI features" phrase, as text;
- the English help article as text, its id and topic;
- per fact 1–9: confirmed (file:line) or "could not confirm"; "Facts I could not confirm";
- texts outside `legal/` + `help/` that voice makes false (found, not changed);
- **For the store privacy forms (Ammar fills them):** a short plain list in the same shape as the
  chat report's list — audio (none to Daili?), the spoken text (to our server + Gemini, not
  stored?), what is stored and how long; for each: linked to the account yes/no, tracking no,
  optional yes/no; and whether the iOS microphone / speech purpose texts name voice commands;
- commit SHA, push result;
- `## Open items for the owner` (`./deploy.sh` after review; at the 1.19.0 help sync:
  `since: 1.19.0` + pictures); `## Help impact`.
