# Help + FAQ: ChatGPT's menu is now "Plugins", not "Apps" (#657)

> Run `Family Planner/runs/2026-12-07-chatgpt-plugins.run` (main chat 61). Same wording change in
> `../familyplanner-app` (045) and `../daili-web` (009) in the same run.

## Goal

ChatGPT renamed its left-menu entry **Apps** to **Plugins**. Ammar checked it on chatgpt.com on 2026-12-03
(Austria, English screen: left menu "Plugins", search "Daili", found) and again on 2026-12-07 on the German
screen: it also says **Plugins**. A user in Austria could not find Daili because our help said "Apps".
Done = the help article and the website FAQ say **Plugins** in every language; nothing else changes.

## Before you start — stop conditions

- Step 0 as always (only planning docs uncommitted → commit `docs(plan): sync planning docs`; anything else →
  stop and report it).

## Scope

- In: `help/<every language>/anywhere/ai-apps.md` (25 folders — `ls help/*/anywhere/ai-apps.md`), and the FAQ
  answer `faq.items[…].a` that names ChatGPT in every `content/<lang>.json` (28 locales).
- Out: every other help article and content key (the works-with strip, the `ai` bento card, the FAQ question
  stay as they are), `legal/`, `changelog/` (history), `blog/`, `build.mjs`, `templates/`, `./deploy.sh`.

## Requirements

1. **Help, en** (`help/en/anywhere/ai-apps.md`): the line
   `**In ChatGPT:** open **Apps**, search for **Daili** and connect it.` becomes
   `**In ChatGPT:** open **Plugins**, search for **Daili** and connect it.`
   - `keywords:` replace `app directory` with `plugins` (the cap is 12; it is at 12 now). Keep all others.
   - `updated: 2026-12-07`. Nothing else in the file changes.
2. **Help, the 24 translations:** in the same **In ChatGPT** line, only the bold menu word changes:
   `**Apps**` → `**Plugins**`, in Latin letters, in every language (it is ChatGPT's own menu word, kept in English
   the same way `**Customize**` / `**Connectors**` are). Fix the grammar around it only where the language needs it
   (e.g. a case ending or particle that followed "Apps": ko `**Apps**를`, tr `**Apps** bölümünü`, ja `**Apps** を`
   — choose the right form for "Plugins"). In `keywords:`, replace that language's word for "app directory" with
   `plugins`; a file without such a word: replace the least useful keyword, never `chatgpt`, `claude`, `mcp`,
   `openai`, `cursor`, `claude code`. Set `translatedFrom: 2026-12-07`. Nothing else in the files changes.
3. **FAQ** (`content/<lang>.json`, all 28): in the answer to "Does Daili work with AI apps like ChatGPT and
   Claude?" change ONLY the part that says where to find Daili in ChatGPT. en becomes:
   `Yes. Find Daili under Plugins in ChatGPT, or connect it in Claude or another AI app that supports MCP, then …`
   (the rest unchanged). Every other locale: the same meaning, with **Plugins** in Latin letters as ChatGPT's menu
   name — also in ar, hi, ro, sv and the CJK files that wrote "apps" in their own word or as "… (Apps)" before.
   Keep each file's register (formal / informal) and the `<a {help:anywhere-ai-apps}>…</a>` link exactly as it is.
   The FAQ question `q` does not change.
4. The FAQPage JSON-LD is built from the same `faq.items` — check after the build that `dist/index.html` and
   `dist/de/index.html` have the new answer in both the visible FAQ and the JSON-LD `acceptedAnswer`.
5. After the change, `grep -rn "Apps" help/*/anywhere/ai-apps.md` must show no ChatGPT menu word "Apps" left (the
   title/summary words "AI apps"/"KI-Apps" etc. are Daili's own words and stay).

## Constraints

- Help guards (`tools/help-lib.mjs`, `npm run check:help`): one numbered list per article, the 150-word body cap
  (en; 210 words or the character cap for ja, ko, zh-Hans, zh-Hant, th in translations), 12 keywords at most.
  This change keeps the word count the same — do not add sentences.
- Short sentences, easy words. The brand alone is lowercase "daili" in help.
- Translations may use sub-agents (`claude-opus-5-5`, in the foreground, all finished before the commit), one
  group of languages each, each editing only its own files.
- `npm run check:help`, `npm run build` and `npm test` green, in the FOREGROUND. Self-correct up to 2 tries.
- `static/assets/img/photos/` (untracked pictures) stays out of the commit.

## Verify

- `npm run check:help` + `npm run build` + `npm test` green; no "older than English" warning for `ai-apps`.
- `grep -l "\*\*Plugins\*\*" help/*/anywhere/ai-apps.md | wc -l` → 25.
- `grep -c "Plugins" content/*.json` → at least 1 in each of the 28 files; `grep -l "ChatGPT's apps" content/en.json`
  → nothing.
- `dist/index.html`, `dist/de/index.html`: FAQ text + JSON-LD show "Plugins"; `dist/help/anywhere/ai-apps/index.html`
  and `dist/de/help/anywhere/ai-apps/index.html` (or the real built paths) show **Plugins**.

## Commit & push

- One commit: `docs(site,help): ChatGPT's menu is now Plugins (#657)`; body includes
  `Prompt: claude-prompts/2026-12-07/003-chatgpt-plugins-wording.md`.
- **Push now** (to origin/main; on failure stop and report, never force). Do NOT run `./deploy.sh` — Planning
  Claude checks first, then Ammar deploys.

## Report

- Write `claude-reports/2026-12-07/003-chatgpt-plugins-wording.md` from `claude-reports/TEMPLATE.md`. Record which
  keyword each language dropped, any grammar change around "Plugins", the check results, the SHA and the push
  result. Never put the word "status" and the word "blocked" on one line unless you are really blocked.
- `## Help impact`: anywhere-ai-apps — ChatGPT's menu is now called **Plugins** (search "Daili" there).
