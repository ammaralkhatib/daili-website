# 004 — Privacy: the Instagram recipes paragraph also says the app's language goes to the AI (#475)

**Result:** done · **Commit:** `3cf446d9` docs(legal): privacy — Instagram recipes: the app's language goes to the AI too (#475). 28 legal files, +56 −56. Pushed to origin/main together with this report's commit. **Not deployed:** `./deploy.sh` was not run.
**Step 0:** `claude-prompts/ALTERNATIVE-PAGES-PLAN.md` was the only pending planning doc; committed as `20ebd74d` docs(plan): sync planning docs and pushed (no push was being held: nothing was ahead of origin/main). `static/assets/img/photos/` stayed untracked and is in no commit.
**Sub-agents:** none. One Node script (outside the repo) took each page's own TikTok Gemini sentence, checked that it is the Instagram sentence plus exactly one inserted phrase, and put that sentence into the Instagram paragraph. No fresh translation.
**CHANGELOG:** this repo has none, so no line.

## The final sentences

- English: "Our server sends only the text, with the language of your app, to Google's Gemini AI to read a recipe from it, as described above (adults only; it counts as one AI action only if a recipe is found)."
- German: "Unser Server sendet nur den Text, mit der Sprache deiner App, an die KI Gemini von Google, um daraus ein Rezept zu lesen, wie oben beschrieben (nur für Erwachsene; es zählt nur dann als eine KI-Aktion, wenn ein Rezept gefunden wird)."

## Phrase used on each page (copied from that page's TikTok sentence)

- de (datenschutz.de): ", mit der Sprache deiner App,"
- ar: "، مع لغة تطبيقك،"
- bg: ", заедно с езика на приложението ти,"
- cs: ", spolu s jazykem vaší aplikace,"
- da: ", med sproget i din app,"
- el: ", μαζί με τη γλώσσα της εφαρμογής σου,"
- en: ", with the language of your app,"
- es: ", con el idioma de tu app,"
- fi: "ja sovelluksesi kielen" (the sentence now reads "vain tekstin ja sovelluksesi kielen")
- fr: ", avec la langue de votre application,"
- hi: ", आपके ऐप की भाषा के साथ,"
- id: ", beserta bahasa aplikasimu,"
- it: ", con la lingua della tua app,"
- ja: "アプリの言語とともに"
- ko: "앱의 언어와 함께"
- nb: ", med språket i appen din,"
- nl: ", met de taal van je app,"
- pl: ", razem z językiem Twojej aplikacji,"
- pt: ", com o idioma do seu app,"
- ro: ", împreună cu limba aplicației tale,"
- ru: ", вместе с языком вашего приложения,"
- sk: ", spolu s jazykom tvojej aplikácie,"
- sv: ", med din apps språk,"
- th: " พร้อมภาษาของแอปของคุณ "
- tr: ", uygulamanızın diliyle birlikte,"
- uk: ", разом із мовою твого застосунку,"
- zh-Hans: "连同你的应用语言"
- zh-Hant: "連同你的應用程式語言"

Pages where the TikTok phrase could not be copied: none. All 28 copied as is.

## Date

"Last updated" is now `2026-12-08` (the day of this run) on all 28 privacy pages, text in each page's own format (e.g. "8 December 2026", "8. Dezember 2026", "2026年12月8日"). The Terms pages keep their date (out of scope).

## Checks

- On disk: each of the 28 files changed exactly 2 lines, the `.updated` line and the `<p id="instagram-recipes">` line. A word diff shows only the inserted phrase and the date. No line of a TikTok paragraph changed.
- `git diff --stat` before the commit: 28 legal files, nothing else.
- `npm run build` (foreground): `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 4132 pages`.
- `npm test` (foreground): detector OK, test-check-help OK, help search OK, test-blog-i18n OK.

## Open items for the owner

1. Deploy with `./deploy.sh`.

## Help impact

`meals-instagram`: it says "Only its text goes to Google's AI." Now the privacy page says the app's language goes along too. I did not change it. (`meals-tiktok` has the same kind of line: "Only its text goes to Google's AI.")
