# Privacy policy: the Instagram recipes paragraph also says the app's language goes to the AI (#475)

## Goal
The privacy paragraph `id="instagram-recipes"` says "Our server sends only the text to Google's Gemini AI".
That is not complete: the app's language goes along too (so the recipe comes back in that language). The
TikTok paragraph (`id="tiktok-recipes"`) already says it right. Done = the Instagram paragraph says the same
as the TikTok one, on all 28 privacy pages, and nothing else changes.

## The facts (checked by Planning Claude in the api code on 2026-12-07 — write nothing beyond them)
- `RecipeCaptionController::store` (one controller for Instagram AND TikTok) calls
  `extractFromCaption($caption, app()->getLocale())`.
- `GeminiRecipeAiClient::extractFromCaption` sends Gemini ONE text part: fixed instructions that name the
  language ("Write every text field in <language> (language code "<code>")"), then the cleaned caption.
  Nothing else: no link, no user or family id, no username.
- So for Instagram: the text + the app's language. Exactly what the TikTok paragraph already says.

## Scope
- In: `legal/privacy.en.html`, `legal/datenschutz.de.html`, and every other `legal/privacy.*.html`
  (28 pages in all) — only the paragraph `id="instagram-recipes"` and the "Last updated" date.
- Out: the TikTok paragraph, every other paragraph, the Terms, `content/*.json`, help, blog,
  `tools/check-legal.mjs` (no new guard).

## Requirements
1. **English** (Ammar approved this wording in chat on 2026-12-07 — use it word for word). In
   `<p id="instagram-recipes">`:
   - Old: `Our server sends only the text to Google's Gemini AI to read a recipe from it, as described above`
   - New: `Our server sends only the text, with the language of your app, to Google's Gemini AI to read a recipe from it, as described above`
   The rest of the sentence (the bracket "adults only; …") and of the paragraph stays as it is.
2. **Every other locale** (27 pages, German included): make the same change by **reusing the words that the
   same page already uses in its own `id="tiktok-recipes"` paragraph** for "with the language of your app".
   Do not translate fresh. Read the TikTok sentence of that page, take its "with the language of your app"
   part, and put it into the Instagram sentence in the same place, so the two sentences read alike. German is
   authoritative and uses informal "du" — keep it that way. If a page's TikTok sentence is built in a way
   that cannot be copied over, write the shortest correct phrase in that language and name the page in the
   report.
3. **"Last updated"** (text and `datetime`) = the day of this run, on every one of the 28 pages, in the same
   format each page uses now.
4. Check every file on disk yourself: the Instagram paragraph changed in exactly one place, the TikTok
   paragraph unchanged, the date changed, nothing else in the diff. You may use sub-agents for the 27 pages
   (model Opus 5.5, foreground); wait for all of them before the build.

## Constraints
- Write nothing the facts above do not carry. No other change in wording "while you are there".
- No name of a user, no number of users.
- Do not touch `static/assets/img/photos/` (untracked files of another chat) — leave them untracked, do not
  commit them. If Step 0 would stop because of them, they are not part of this change: go on.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked" unless the
  run really is blocked.

## Verify
- `npm run build` passes (`legal OK · … 28 locale(s)` and `build OK`).
- `npm test` passes.
- `git diff --stat` shows 28 legal files and nothing else (plus the report in its own commit).

## Commit & push
- Conventional Commit, e.g. `docs(legal): privacy — Instagram recipes: the app's language goes to the AI too (#475)`;
  body includes `Prompt: claude-prompts/2026-12-07/004-privacy-instagram-language-to-ai.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report
- `claude-reports/2026-12-07/004-privacy-instagram-language-to-ai.md` (`mkdir -p`; file-write tool; `wc -c`
  not 0): the final English and German sentence in full, a list of the 28 pages with the phrase used on each
  (one short line per page), any page where you could not copy from the TikTok paragraph, the build and test
  result, the commit SHA, pushed or held, and the deploy as an open item for the owner.
- `## Help impact`: `none` — or name a help article if one says what goes to the AI for an Instagram recipe
  and now differs (look with a grep in `help/en/`; do not change it, just name it).
