# Website texts #475 #605 #586 — 2026-12-07

## State — next chat starts here

0. **Main chat:** 66 · last sub chat 66.10 (this one: prompts).
1. **Next:** Verify chat — after Ammar's run `runs/2026-12-07-website-texts-475-605-586.run` says ALL DONE.
   First step: `verify-pack.py` on website 2026-12-07/004 and 005, then `git show` of each commit.
2. **Done and proven:**
   - #586: website `2026-12-06/002` = commit `80000fea` (pushed): help `vault/where.md` + `photos.md` in 25
     languages, 10 blog CTAs in `site.config.mjs`, `family-app-children-data.en.html:51`. Read in git today.
   - Prompts written (not run): `claude-prompts/2026-12-07/004-privacy-instagram-language-to-ai.md` (#475, opus),
     `claude-prompts/2026-12-07/005-help-plus-link-and-familywall-vault-line.md` (#605 + #586 rest, sonnet).
   - Run file dry-tested OK (both lines wait for night-2 website `2026-12-07/002` report).
3. **Not done / not checked:**
   - #586 is NOT fully done: `blog/familywall-alternative.{en,de,nb,nl,sv,uk}.html:70` still says "never on our
     servers" → prompt 005 part B. Stays in Doing until 005 is verified.
   - Nothing deployed. After verify: Ammar runs the deploy (below). Check item **#672** waits for that.
4. **Ammar's decisions:** 2026-12-07, question box "Yes, use it (Recommended)" for the #475 English line:
   "Our server sends only the text, with the language of your app, to Google's Gemini AI to read a recipe from
   it, as described above." Other 27 pages reuse the words of their own TikTok paragraph.
5. **Running or uncommitted now:** night run 2 is going (app queue). This run starts only after its website
   part. The two prompt files + this file are uncommitted in daili-website (the run's step 0 commits them).
   Deploy command for later (in daili-website, after verify):
   `cd ~/development/flutter_projects/familyplanner/daili-website && ./deploy.sh 2>&1 | tail -20`
6. **Open questions for Ammar:** none.
7. **Traps found:**
   - api check (#475): `RecipeCaptionController` serves Instagram AND TikTok; `GeminiRecipeAiClient::extractFromCaption`
     sends Gemini one text part = instructions naming the language + the cleaned caption. No link, no ids.
   - `help/en/account/plus.md` is near the 150-word cap and has 12 keywords (cap): 005 swaps `how much` → `link`
     and may tighten other lines — check the report's old → new list.
   - Night-2 website 001 also edits the 28 privacy pages (new `id="gift"`) and `plus.md` (`related:`) — the diff of
     004/005 must keep those.
   - #475 note also names app-lane words (pl 'zapisanego', fr/tr discard words) — not website, not in these prompts.
8. **Read first:** the two prompts above, their reports in `claude-reports/2026-12-07/`.
