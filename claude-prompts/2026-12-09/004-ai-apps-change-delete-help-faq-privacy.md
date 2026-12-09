# AI apps can now change and delete — help "AI apps" (25) + FAQ (28) + privacy line (28) (#555)

## Goal

The api (`familyplanner-api` prompt `2026-12-09/006`, runs right before this one) gives the Daili
connector four new tools: an AI app (ChatGPT, Claude, …) can now **change or delete ONE single
event, to-do or shopping item at a time**. Today the website says the opposite ("It can't edit or
delete." / "It cannot change or delete anything."). Done = the help article `anywhere-ai-apps`, the
FAQ answer about AI apps and the privacy paragraph `id="ai-apps"` say what is true now, in every
language; the build green.

## The facts (checked by Planning Claude on 2026-12-09 in the api plan `MCP-CHANGE-DELETE-PLAN.md` and api prompt 006 — write nothing beyond them)

- The AI app can change or delete **one** event, to-do or shopping item per request, of the family
  or group the person connected — only things the person can see there.
- Event changes: title, time (start, end, all-day), place, details, category, who it is for. Not
  the "private" switch, not reminders. To-dos / shopping items: name, amount (shopping), due date
  (to-dos), note.
- It can also change or delete past events and ticked items.
- **Never:** repeating events and repeating to-dos, shifts, events from Google, Outlook or iCloud
  calendars or from calendar links, other members' private items, stock lists and wish lists, and
  everything else (notes, meals, habits, chores) — those stay read / add only.
- Daili tells the AI app to **ask you first** and to name the exact thing. Daili can't force the
  AI app to ask — the AI app decides how it asks.
- A delete is **for good** (no "Recently deleted" in Daili). The AI app gets every detail back, so
  you can ask it to add the thing again.
- At most 20 deletes per connection per hour.
- Free / Plus: unchanged.

## Scope

- In: `help/<25 locales>/anywhere/ai-apps.md`; the AI-apps FAQ answer in `content/<28>.json`
  (English key: `faq` item "Does Daili work with AI apps like ChatGPT and Claude?", around
  `content/en.json:427`); `<p id="ai-apps">` in `legal/privacy.en.html`, `legal/datenschutz.de.html`
  and every other `legal/privacy.*.html` (28 pages); `tools/check-legal.mjs` (one guard).
- Out: every other article, page, blog, Terms, the home "Ask your AI app" card, the app and the
  api. Do not touch `static/assets/img/photos/` (untracked files of another chat) — do not commit
  them; if Step 0 would stop because of them, go on.

## Requirements

1. **Help article** `anywhere-ai-apps` (25 locales):
   - `summary`: add change and delete (English e.g. "Ask ChatGPT, Claude or another AI app about
     your family's day and let it add, change or delete events, to-dos and shopping items.").
   - `keywords`: add edit, change, delete, remove (and the usual words in each language).
   - Body: replace the sentence "It can't edit or delete." (German "Bearbeiten oder löschen kann
     sie nichts.") with a short part, for example (English, may be polished):
     > It can also change or delete one event, to-do or shopping item at a time. It asks you
     > first — check the name before you say yes: a deleted item is gone for good, but the AI app
     > can add it again. It can't change repeating events or to-dos, shifts, or events from other
     > calendars.
   - Keep everything else (steps, note, Disconnect, Plus line) as it is.
   - `updated:` today in English; in every other locale `translatedFrom:` today (the house rule of
     `tools/check-help.mjs`). The word limits of `tools/check-help.mjs` hold.
   - English and German by hand (German informal "du"); the other 23 translated.
2. **FAQ** (28 `content/*.json`): the answer "… then ask what's on today or tell it what to add." →
   "… then ask what's on today or tell it what to add, change or delete." (German: "… oder sag ihr,
   was sie eintragen, ändern oder löschen soll."). Same change in every locale; keep the link and
   the rest of the answer.
3. **Privacy** (28 pages): in `<p id="ai-apps">` replace "It cannot change or delete anything."
   (German "Ändern oder löschen kann sie nichts.") with:
   > It can also change or delete single events, to-dos and shopping items that you can see in that
   > family or group (not repeating ones, and never events from connected Google, Outlook or iCloud
   > calendars or from calendar links); Daili tells the AI app to ask you first. A deleted item is
   > deleted for good.
   German by hand ("du", authoritative), e.g.: "Sie kann außerdem einzelne Termine, To-dos und
   Einkaufsartikel ändern oder löschen, die du in dieser Familie oder Gruppe siehst (keine
   wiederkehrenden und nie Termine aus verbundenen Google-, Outlook- oder iCloud-Kalendern oder aus
   Kalenderlinks); Daili weist die KI-App an, dich vorher zu fragen. Ein gelöschter Eintrag ist
   endgültig gelöscht." The other 26 translated. The rest of the paragraph stays word for word.
   "Last updated" (text + `datetime`) = the day of this run on all 28 pages.
4. `tools/check-legal.mjs`: add a guard that the `ai-apps` paragraph of `privacy.en.html` contains
   "change or delete single" and the one of `datenschutz.de.html` contains "ändern oder löschen"
   (use your final wording; built the way `MCP_MUST_CONTAIN` works). Keep `MCP_MUST_CONTAIN`.
5. Check every file yourself. You may use sub-agents for the translations (model Opus 5.5,
   foreground); wait for all of them before the build.

## Constraints

- Write nothing the facts do not carry: no "safe", "secure" or "undo" promises, no numbers except
  what the facts give (do not put the 20-per-hour cap on the website).
- Rule file (app repo, read it): `decisions/mcp-connector.md` (v1.1 line) — the text must not
  contradict it. Google / Outlook / iCloud events never reach an AI app: keep saying so.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked"
  unless the run really is blocked.

## Verify

- `npm run build` passes (legal OK for all locales, the help check green, `build OK`). `npm test`
  passes.
- `git diff --stat`: 25 help files, 28 content files, 28 legal files, `tools/check-legal.mjs`.
- `grep -l "can't edit or delete" help/en/anywhere/ai-apps.md` finds nothing; same for "cannot
  change or delete" in `legal/privacy.en.html`.

## Commit & push

- `docs(help,legal): AI apps can change and delete single events and list items — help (25) + FAQ (28) + privacy (28) (#555)`;
  body includes `Prompt: claude-prompts/2026-12-09/004-ai-apps-change-delete-help-faq-privacy.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report

- `claude-reports/2026-12-09/004-ai-apps-change-delete-help-faq-privacy.md` (`mkdir -p`;
  file-write tool; `wc -c` not zero). The English + German help part, FAQ answer and privacy
  sentence word for word, pages that needed a non-copy wording, the build lines, SHA, pushed or not.
- Open items for Ammar: deploy the website right after the api is live (`./deploy.sh`).
