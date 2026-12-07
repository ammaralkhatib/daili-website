# 003 — Help + FAQ: ChatGPT's menu is now "Plugins" (#657)

**Result:** done · **Commit:** see the git log entry `docs(site,help): ChatGPT's menu is now Plugins (#657)` (SHA in the final answer). 53 files: 25 × `help/<lang>/anywhere/ai-apps.md`, 28 × `content/<lang>.json`.
**Step 0:** nothing to commit. The only uncommitted item was `static/assets/img/photos/` (untracked pictures), which stayed out of the commit. No commits were held.
**Sub-agents:** none. One small script (outside the repo) made all edits; each replacement was checked to match exactly once, and every JSON file was re-parsed after the edit.

## Open items for the owner

1. **Deploy** when you like: `./deploy.sh` (not run by me). Planning Claude checks first.

## Help (25 languages)

- Only the bold menu word `**Apps**` became `**Plugins**` (Latin letters in every language). No grammar change was needed anywhere: the words around it (ko `를`, tr `bölümünü`, ja `を`) still fit "Plugins".
- `updated: 2026-12-07` in en, `translatedFrom: 2026-12-07` in the 24 others. No sentence added, word count unchanged.
- Keyword dropped (replaced by `plugins`, in the same place): en `app directory`; de `app-verzeichnis`; nl `appcatalogus`; sv/nb `appkatalog`; da `app-katalog`; fi `sovellushakemisto`; fr `répertoire d’applis`; it `directory delle app`; es `directorio de apps`; pt `diretório de apps`; pl `katalog aplikacji`; cs `katalog aplikací`; sk `katalóg aplikácií`; ro `director de aplicații`; tr `uygulama dizini`; el `κατάλογος εφαρμογών`; uk `каталог застосунків`; bg `каталог с приложения`; ja `アプリディレクトリ`; ko `앱 디렉터리`; zh-Hans `应用目录`; zh-Hant `應用程式目錄`; th `ไดเรกทอรีแอป`; id `direktori aplikasi`. Every language had such a word, so no other keyword was touched.

## FAQ (28 locales)

- Only the "where to find Daili in ChatGPT" phrase changed in `faq.items[…].a`. The question, the rest of the answer, the register and the `<a {help:anywhere-ai-apps}>` link are untouched.
- en: `Find Daili under Plugins in ChatGPT, or connect it in Claude …`.
- Others keep their own wording with Latin "Plugins": for example de `Such Daili unter Plugins in ChatGPT`, ar `ضمن Plugins في ChatGPT`, hi `ChatGPT के Plugins में`, ro `în Plugins din ChatGPT`, sv `under Plugins i ChatGPT`, and the old "(Apps)" forms in ro, sk and sv are gone.

## Checks (all in the foreground)

- `npm run check:help` → OK, 138 articles, 25 locales. No "older than English" warning for `ai-apps`.
- `npm run build` → OK, 4132 pages. `npm test` → all four suites OK.
- `grep -l "\*\*Plugins\*\*" help/*/anywhere/ai-apps.md | wc -l` → 25.
- Every `content/*.json` contains "Plugins" (0 files without). `grep -l "ChatGPT's apps" content/en.json` → nothing.
- `grep Apps` on the 25 articles outside title/summary shows only Daili's own words (de "KI-Apps", "Verbundene KI-Apps"; es/pt "Apps de IA conectadas"), no ChatGPT menu word.
- `dist/index.html` and `dist/de/index.html`: "Plugins" appears twice in each (visible FAQ + JSON-LD `acceptedAnswer`). `dist/help/anywhere/ai-apps/index.html` and `dist/de/help/anywhere/ai-apps/index.html` show Plugins.

## Help impact

anywhere-ai-apps — ChatGPT's menu is now called **Plugins** (search "Daili" there).
