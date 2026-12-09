# Report 004 — AI apps can now change and delete: help (25) + FAQ (28) + privacy (28) (#555)

Prompt: `claude-prompts/2026-12-09/004-ai-apps-change-delete-help-faq-privacy.md`
Commit: `4a71c022`, pushed to origin/main together with this report. Not deployed.

Step 0: the only pending planning doc was this prompt file. I committed it as `36943f2c docs(plan): sync planning docs` and pushed it, because no commits were being held. I left the untracked `static/assets/img/photos/` alone and did not commit it.

Sub-agents: 6 translators, all Opus 5.5. I waited for all of them before the build and the commit. Groups: fr/es/it/pt/ro · nl/sv/da/nb/fi · pl/cs/sk/uk/bg · el/tr/id/ru/hi · ja/ko/zh-Hans/zh-Hant · th/ar. They did not edit the repo. Each wrote "old text → new text" pairs into a file in /tmp. My script checked every pair (the old text must appear exactly once, the JSON must stay valid, the privacy change must stay inside `<p id="ai-apps">`, help length limits) and then applied them. After that I checked by script that in all 25 help files only the same 7 lines changed as in English. The steps, the Note, Disconnect and the Plus line are unchanged everywhere. I also read the new text of each locale.

## Help article `anywhere-ai-apps` — one thing differs from the prompt

**The English article was already at 150 words, which is the limit.** The prompt's example part (about 45 words) could not fit and "keep everything else" at the same time. Decision: to make room, I cut three things (none of them was on the prompt's keep list):
- the opening example line ("Ask your AI app "What's on this weekend?" or "Put milk on the shopping list"."). The summary sits right above the body as the page's lead line and says the same thing;
- the ChatGPT line, shortened from "open **Plugins**, search for **Daili** and connect it" to "connect **Daili** under **Plugins**";
- "Other AI apps that support MCP use the same address." → "Other MCP apps use the same address."

English is now exactly 150 words. Two facts did not fit in the help (the privacy page has both):
- "events from other calendars" (iCloud, calendar links). The Note still says it never sees Google and Outlook events;
- "the AI app can add it again".

English, word for word:
- summary: "Ask ChatGPT, Claude or another AI app about your family's day and let it add, change or delete events, to-dos and shopping items."
- keywords (the limit is 12, so I took out plugins, mcp, connector and claude code, which the search finds in the text anyway): `ai, artificial intelligence, claude, chatgpt, openai, assistant, chatbot, cursor, edit, change, delete, remove`
- body, new part:
  > It reads your calendar, lists, meals, notes, birthdays and family, adds events, to-dos, shopping items, meals and notes, and ticks items off. It also changes or deletes single events, to-dos and shopping items, except repeating ones and shifts. Daili tells it to ask you first. Deleting can't be undone.
- `updated: 2026-12-09`.

German, word for word (du):
- summary: "Frag ChatGPT, Claude oder eine andere KI-App nach dem Tag deiner Familie und lass sie Termine, To-dos und Einkäufe hinzufügen, ändern oder löschen."
- keywords: `ki, künstliche intelligenz, claude, chatgpt, openai, assistent, chatbot, cursor, bearbeiten, ändern, löschen, entfernen`
- ChatGPT: "**In ChatGPT:** Verbinde **Daili** unter **Plugins**." · "Andere MCP-Apps nutzen dieselbe Adresse."
- body, new part:
  > Die KI-App liest deinen Kalender, deine Listen, Mahlzeiten, Notizen, Geburtstage und deine Familie. Sie fügt Termine, To-dos, Einkäufe, Mahlzeiten und Notizen hinzu und hakt Einträge ab. Sie ändert oder löscht auch einzelne Termine, To-dos und Einkäufe, außer wiederkehrende und Schichten. Daili weist sie an, dich vorher zu fragen. Gelöschtes lässt sich nicht wiederherstellen.

Other 23 locales: `translatedFrom: 2026-12-09`. Sizes: zh-Hans 425/450 characters and zh-Hant 439/450 (tight), ja 577/600, ko 483/600, th 685/900. The biggest word counts are fr 192 and pt 189 (the limit for translations is 210).

## FAQ (28 `content/*.json`)

- EN: "… then ask what's on today or tell it what to add, change or delete." (rest + link unchanged)
- DE: "… oder sag ihr, was sie eintragen, ändern oder löschen soll."
- My first EN/DE edit lost the space after the full stop ("delete.It only sees"). The translators spotted it, and I fixed it before the build. Checked: all 28 answers keep the joining space and the link.

## Privacy `<p id="ai-apps">` (28 pages)

English (binding), replaces "It cannot change or delete anything.":
> It can also change or delete single events, to-dos and shopping items that you can see in that family or group (not repeating ones, and never events from connected Google, Outlook or iCloud calendars or from calendar links); Daili tells the AI app to ask you first. A deleted item is deleted for good.

German (authoritative), replaces "Ändern oder löschen kann sie nichts.":
> Sie kann außerdem einzelne Termine, To-dos und Einkaufsartikel ändern oder löschen, die du in dieser Familie oder Gruppe siehst (keine wiederkehrenden und nie Termine aus verbundenen Google-, Outlook- oder iCloud-Kalendern oder aus Kalender-Links); Daili weist die KI-App an, dich vorher zu fragen. Ein gelöschter Eintrag ist endgültig gelöscht.

(I wrote "Kalender-Links" with a hyphen, the same as the page already does a few words later; the prompt had "Kalenderlinks".)

- "Last updated" was already 9 December 2026 (`datetime="2026-12-09"`) on all 28 pages from today's earlier runs. That is the day of this run, so the date line did not change.
- `tools/check-legal.mjs`: added `MCP_CHANGE_DELETE_MUST_CONTAIN` / `_WHY` plus a loop that reads ONLY `<p id="ai-apps">`. English must contain "change or delete single" and German must contain "Einkaufsartikel ändern oder löschen". I used a longer German phrase than the prompt's "ändern oder löschen", so it is clearly the new sentence. `MCP_MUST_CONTAIN` is kept. Proof: the HEAD (old) English and German paragraphs both fail the new check, and the new ones pass.

Wording the translators had to adapt (it means the same, but is not a literal copy):
- **"shifts" in pl, sk, uk:** the help's word for shift also means "change", which is confusing next to "changes or deletes". So pl says "zmian z grafiku", sk "pracovných zmien" and uk "робочих змін" ("work shifts"). The other locales use their shift-plan article's word.
- **"tells it to ask you first":** several locales say "asks/instructs the AI app to ask you first" (fr "te consulter", zh "要求它先问你"). None promises that the app will really ask.
- **Mixed terms, each kept as its own file has it:** el uses "εκδηλώσεις" in the help but "ραντεβού" on the privacy page; tr uses "yapılacak iş" in the help and "görev" on the privacy page; cs privacy uses formal "you", as that page already does.
- **ru, ar, hi** have no help article, only the FAQ and privacy. A native speaker should check them.

## Verify

- `npm run build`, exit 0:
  - `content OK · 28 locale(s) · 528 keys each`
  - `legal OK · 2 document(s) × 28 locale(s)`
  - `help OK · 141 article(s) · locale(s) en, de, … id · 115 app routes checked`
  - `test-check-help OK · 99 cases`
  - `build OK · 4157 pages · 4127 in hreflang clusters`
  - `detector OK · 32 cases`
  - `help search OK · 48 cases`
- `npm test`, exit 0: detector, test-check-help, help search and test-blog-i18n are all OK.
- `git diff --stat`: 82 files = 25 help + 28 content + 28 legal + `tools/check-legal.mjs` (224+/256−).
- `grep -l "can't edit or delete" help/en/anywhere/ai-apps.md` and `grep -l "cannot change or delete" legal/privacy.en.html` both find nothing.

## Help impact

anywhere-ai-apps: the article, the FAQ and the privacy page now say that a connected AI app can change or delete single events, to-dos and shopping items (not repeating ones or shifts), that Daili tells it to ask first, and that a delete is final.

## Open items for Ammar

- Deploy the website (`./deploy.sh`) right after the api prompt 006 is live. Before that, the site would promise something the connector cannot do yet.
- Your choice: the trimmed English article (no opening example, shorter ChatGPT line). If you would rather have the example back, something else has to go, because the article must stay at or under 150 words.
