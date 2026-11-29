# 001 — Privacy explains recipes from TikTok; hidden help article "Save a recipe from TikTok"

**Result:** done · **Commit:** `64b88951` docs(legal,help): privacy explains recipes from TikTok; hidden article "Save a recipe from TikTok". It has 54 files and is pushed to origin/main (`1ae2aac4..64b88951`). This report follows in its own `docs(report)` commit. `./deploy.sh` was NOT run (Ammar deploys). `LIVE_APP_VERSION` is unchanged (1.17.0).

**Step 0:** the new prompt folder `claude-prompts/2026-11-29/` was committed as `1ae2aac4` docs(plan): sync planning docs, and pushed. No push was held: no prompt said "hold the push". The push also carried `26822697` (the other chat's routes-allowlist line + picture), which was already committed but not yet pushed. `static/assets/img/photos/` stayed out of every commit, untouched. While I committed, another `claude -p` run was going in the **api** repo (`001-recipe-import-redirect-social-guard`), not in this repo.

I read all six upstream reports (app 020, 022, 023, 024; api 001, 002) and the locked rule in `decisions/ai-and-meals.md`. A read-only helper (Opus 5.5) checked every sentence of the privacy draft against the app and api code, with file:line. I checked the help words against the ARB myself.

## 1. Privacy

### The new paragraph `id="tiktok-recipes"` (right after `instagram-recipes`, all 28 pages)

English, word for word:

> **Recipes from TikTok (optional).** This is being rolled out with a new app version, so it may not be offered to you yet. If you give Daili the link of a public TikTok post, the app on your phone opens that post once — without logging in to TikTok and without cookies — and takes only the text written under the video and the link of its cover picture. A short TikTok link (for example vm.tiktok.com) is first followed to the post it points to. TikTok sees this like any visit from your phone: your IP address and your language; on an iPhone also the kind of phone and its iOS version, and on Android that the request comes from the Daili app and which version it is. Our server never contacts TikTok for this. The app sends the text and the post's link (without tracking parts) to our server; a TikTok post link contains the creator's account name, so that name is part of the link. The number of likes and comments is never sent. Our server sends only the text, with the language of your app, to Google's Gemini AI to read a recipe from it, as described above (adults only; it counts as one AI action only if a recipe is found). If the text contains a link to a recipe website, the app first sends that one link to our server, which opens the website like any recipe link you import yourself; if a complete recipe is found there, it is added to your recipes at once, with the website's link and picture (you can discard it), and no AI is used. If you save a recipe read from the post's text, the post's link is saved with it. The app also loads the post's cover picture from TikTok's picture servers to your phone and removes its hidden information; the picture reaches our server only if you keep it and save the recipe. We can switch this feature off at any time.

### Every change against Planning Claude's draft, and why

1. **"Our server sends only the text to Google's Gemini AI"** → "sends only the text, **with the language of your app**, to Google's Gemini AI". The AI request carries the app's language code too, so the recipe comes back in that language (api `GeminiRecipeAiClient.php:103-111, 182-190`). The link is NOT sent to the AI. Without this, "only the text" promised more than the code does.
2. **"the app first sends that link"** → "sends **that one** link". Only the first link that passes the filter is ever tried (https, ≤ 500 characters, not a homepage, not YouTube, social, a shortener or a shop: app `caption_recipe_link.dart:37-76`).
3. **"if a recipe is found there, it is saved to your recipes"** → "if a **complete** recipe is found there, it is added to your recipes **at once, with the website's link and picture (you can discard it)**". The server saves the recipe at once, before you tap anything (api `RecipeController.php:206-222`). It also loads the website's picture to our server straight away (`RecipeController.php:224-230`). A page without a full recipe saves nothing (`full_only`, api 002). "Discard" is the app's button (`recipeImportDiscard`), which deletes it again (`recipes_notifier.dart:111-116`).
4. **"The post's link is saved with the recipe if you save it."** → "If you save a recipe read from the post's text, the post's link is saved with it." A recipe from a linked website keeps the WEBSITE's link, not the TikTok link (`RecipeImporter.php:197`). The old sentence was true only for the caption path.

Every other sentence is the draft as written, and the helper confirmed each one:
- **Rollout:** TikTok reading is not in the live tag `v1.17.0+25`, and it runs only when the switch is on.
- **One read, no login, no cookies:** a plain client with no cookie jar (`post_page_fetch.dart:28-44`). It takes only `desc` and the cover link, never the author, likes, comments or video (`tiktok_caption_reader.dart:184-186, 474-525`).
- **Short links:** `vm.`/`vt.`/`/t/` links are followed (at most 3 redirects, https, TikTok hosts only, never a login page: `tiktok_caption_reader.dart:131-147, 384-400`).
- **Identity:** the iPhone sends Safari's name with the phone's REAL iOS version (`postPageUserAgent`, from `Platform.operatingSystemVersion`; I checked this myself). Android sends `Daili/<version> (+https://daili.app; link preview)`. The language is the app's own (`Accept-Language`). The sentence is the same as Instagram's, and so is the code behind it.
- **The server never contacts TikTok:** the server only checks the link as text (`TikTokPostUrl.php`), the link import refuses tiktok.com, and there is a guard test (`NoTikTokFetchTest.php`).
- **What goes to the server:** the body is exactly `{text, source_url}` (`recipe_repository.dart:429`), and `source_url` is always the clean long link (a short link is refused: api 001).
- **Likes and comments:** never read.
- **Adults only, counted only on success:** `AiAdultGate`, and `RecipeCaptionController.php:96-104`.
- **The cover picture:** only `*.tiktokcdn-eu.com`, hidden information removed after download (`photo_metadata.dart`), uploaded only on Save.
- **Off-switch:** `tiktok_caption_import`.

### Every place of the privacy page I touched (the same in all 28 pages)

- **Section 4, "AI features (optional)":** "the text of an Instagram post (see below)" → "the text of an Instagram or TikTok post (see below)". Nothing else in that paragraph.
- **Section 4, `id="instagram-recipes"`:** only its last sentence → "Links from Facebook and similar sites are not opened by our server; the app asks for screenshots instead." Every other sentence is word for word.
- **Section 4, new paragraph** `id="tiktok-recipes"`, right after it.
- **"Last updated":** 2026-11-26 → 2026-11-29 on all 28 pages (the `datetime` and the shown day).
- **`tools/check-legal.mjs`:** new `TIKTOK_MUST_CONTAIN` = `id="tiktok-recipes"` in every privacy locale. I watched it fail on the 26 untranslated pages before the translations went in.
- **Not touched, on purpose:**
  - Section 7 "Where your data lives" names no Instagram (Meta) for recipe reading, so TikTok is not named there either. TikTok is not our processor; it is a website the person's own phone visits.
  - `id="link-previews"` (notes) names Instagram and Facebook links. It is about note previews, not recipe reading, so it is out of scope.
  - `terms.*`: no page names TikTok or Instagram, so no sentence became untrue.

### German (`datenschutz.de.html`)

I wrote it myself, the twin of „Rezepte aus Instagram (freiwillig)“, with the same facts in the same order. The heading is „Rezepte aus TikTok (freiwillig)“ and the discard word is „verwerfen“ (the app's „Verwerfen“).

## 2. Help article (hidden)

`help/en/meals/tiktok.md`, id `meals-tiktok`:
- topic `meals`, title "Save a recipe from TikTok", the prompt's 12 keywords;
- `routes: /recipes`, `tryIt: /recipes`;
- `since: 99.0.0`, `updated: 2026-11-29`, `mediaPending`;
- `order: 4`, the same number as `meals-instagram`. The build breaks ties by title, so it sorts right after "Save a recipe from Instagram" and before "…YouTube". No renumbering.
- `related`: the prompt's six ids.

> Found a recipe on TikTok? daili saves it on iPhone and Android.
>
> 1. In TikTok, tap Share on the video, then **daili**, then **Continue**. On iPhone, daili is under **More** the first time.
> 2. Or copy the video's link. On Home, tap **Recipes**, then **+**, then **From YouTube, Instagram or TikTok**. Paste it and tap **Read**.
> 3. Check the recipe and cover picture, then tap **Create**.
>
> daili reads only the text under the video, not the video. Many creators only say the recipe in the video. Then you see **No written recipe found**: tap **Choose screenshots** or **Paste text**.
>
> If the text links to a recipe website, daili reads it first, for free (no AI action).
>
> Your phone opens the video. Only its text goes to Google's AI.
>
> > Note: Only public videos. Reading uses one AI action: 3 a month are free, Daili Plus gives 50. AI is for adults (18+); daili asks once.

**Where I went against the prompt (the guard or the code wins):**
- **150 words, not 250.** The guard allows 150 English words (`LIMITS.words`). The body is exactly 150. All 6 points are in.
- **Bold labels** are the exact ARB values: `recipeShareContinue`, `dashboardTileRecipes`, `recipeAddYoutube`, `recipeImportRead` (the read button = "Read"), `recipeCreateSave`, `recipeInstagramNoRecipeTitle`, `recipeInstagramChooseScreenshots`, `recipeInstagramPasteText`. "More" is the iPhone share sheet, as in `instagram.md`.
- **Step 1 is true for TikTok:** a TikTok link starts the share sheet on Recipe (`preselectShareSaveAs` → `isRecipeShareLink`, tiktok.com is a social host), so Share → daili → Continue is the same as for Instagram.
- **Left out (word cap):** **Couldn't read this post** (offline, refused, gone), and the Note's "Without AI, the text opens in Paste recipe text". Both are true for TikTok too.

**How it stays hidden** (proved on the built `dist/`):
- `since: 99.0.0` is in the English file, translations carry no `since`, and `LIVE_APP_VERSION` stays 1.17.0.
- No article lists `meals-tiktok` in `related` (checked in `dist/help/en.json`: empty). No other article was changed.
- Build: "115 of 126 article(s) on pages" (was 115 of 125). The page count stays 3759.
- `find dist -path '*tiktok*'` finds nothing: there is no `dist/help/meals/tiktok/` in any language.
- `meals-tiktok` is found only in the 25 app files `dist/help/<loc>.json`, with `since 99.0.0`, so the app hides it too. The title is in no HTML page, not in `sitemap.xml`, not in `help/index.html` and not in the search index.

## 3. Translations

- **Help:** 24 languages. I wrote German myself; 5 sub-agents wrote the other 23.
- **Privacy:** 26 languages (incl. ar, hi, ru, which have no help). The same 5 sub-agents wrote one replacement sheet per language. My script applied them: every "old" text must appear exactly once, and the paragraph goes right after `instagram-recipes`. All 26 applied on the first try.
- **Sub-agents:** all 6 ran on Opus 5.5 (`claude-opus-5-5`): 1 read-only fact checker and 5 translators. I waited for all 6 before the build and the commit, and I checked their files on disk.
- **My check script, all 24 help languages:** 11 bolds, with all 8 ARB labels of that language, "daili", "+" and the iPhone word for "More" taken from that language's `instagram.md`; the same block shape; `translatedFrom: 2026-11-29`; only allowed keys; no "planner" word in el/uk/bg. All 24 pass, and the length guard passes.
- **Privacy, all 28 pages:**
  - exactly one `id="tiktok-recipes"`;
  - TikTok is in the AI paragraph and no longer in the Instagram paragraph;
  - `git diff` shows exactly 3 changed lines + 1 new line per file.
- **My spot-check, 5 help translations against their ARB:** I read es, nl, uk, ko and id in full. The meaning matches the English, and every bold is the ARB value. For example:
  - es: **Desde YouTube, Instagram o TikTok** / **Leer** / **No se encontró ninguna receta escrita**
  - nl: **Uit YouTube, Instagram of TikTok** / **Lezen** / **Tekst plakken**
  - uk: **З YouTube, Instagram або TikTok** / **Прочитати** / **Вибрати знімки екрана**
  - ko: **YouTube, Instagram 또는 TikTok에서** / **읽기** / **글로 된 레시피를 찾지 못했어요**
  - id: **Dari YouTube, Instagram, atau TikTok** / **Baca** / **Tempel teks**
- **My spot-check, 3 privacy languages against the English:** I read fr, pl and ja in full. All the facts are there, in the same order: the rollout, one read without login or cookies, text + cover link, short links, what TikTok sees, the server never contacts TikTok, the account name in the link, no likes, the text + app language to Gemini, the one website link saved at once and discardable, the link saved on save, the cover picture, the switch. Each page keeps its own address form (fr vous, pl ty, ja です/ます).

**Translator notes (none blocks anything):**
- **Help vs privacy wording:** nb help says "KI" and the nb privacy page says "AI". id help uses "Anda" and the id privacy page uses "kamu". Both follow their own page, and they already differed before.
- **App words that read a little oddly** (app texts, for the app lane):
  - pl `recipeInstagramNoRecipeTitle` "Nie znaleziono zapisanego przepisu": "zapisanego" reads like "saved", not "written";
  - fr discard word "Abandonner";
  - tr discard word "Vazgeç", which is more like "cancel".
- **No ARB:** ar, hi and ru have none, so they use a plain word for "discard".
- **"Cover picture":** there is no app word for it, so each translator picked a natural word.
- **zh-Hans keywords:** they leave out 抖音 (Douyin), because it is a different app.

## Facts I could not confirm

- **That the TikTok switch is ON on production.** It is on by default (no row = on, api 001). Nothing reaches users before the app version ships, but I cannot see production.
- **Real phones:** what TikTok really sees and serves on a real iPhone/Android, short links `vt.`/`/t/`, photo posts, and cover hosts outside Europe (only `.tiktokcdn-eu.com` is allowed; elsewhere the recipe has no picture). These are from app reports 020/022 and are not proven on a device.
- **"Google does not use this data to train"** and the counting rule come from the existing "AI features" paragraph, which I did not re-check.

## Verify (all in the foreground)

- `npm run check:help` → `help OK · 126 article(s) · locale(s) en, de, … id · 100 app routes checked`.
- `node tools/check-legal.mjs` → `legal OK · 2 document(s) × 28 locale(s)`.
- `npm run build` → exit 0:
  - `help: 115 of 126 article(s) on pages (live 1.17.0) · 14 topic(s) · en.json 126 articles, 16 tips, 6 checklist · PUBLIC`
  - `build OK · 3759 pages · 3728 in hreflang clusters`
  - `detector OK · 32 cases · 28 locale(s) built`
  - `help search OK · 38 cases · 2 built page(s)`
- `/usr/bin/grep -c 'id="tiktok-recipes"' legal/privacy.*.html legal/datenschutz.de.html` → 1 in each of the 28 files.
- No `CHANGELOG.md` line, because this repo has none.

## Help impact

New hidden article `meals-tiktok` ("Save a recipe from TikTok", `since: 99.0.0`). Privacy: new paragraph `tiktok-recipes`, plus the changes to "AI features" and `instagram-recipes`, on all 28 pages.

## Open items for the owner

1. **Read the English and German paragraph `id="tiktok-recipes"` BEFORE deploying the website** (`legal/privacy.en.html`, `legal/datenschutz.de.html`). Look most closely at the 4 changes against the draft (§1). The biggest is that a website recipe is saved at once and can be discarded.
2. **`./deploy.sh` in `daili-website`.** The privacy text must be live BEFORE the app version with TikTok is released. The help article stays hidden after the deploy.
3. **On the app's release day** (the version with app 020–024):
   - In `help/en/meals/tiktok.md`, set `since: 99.0.0` to the real version.
   - Picture: replace `mediaPending` with `media` and add the image line in all 25 languages.
   - Add links to `meals-tiktok` from the other meals articles.
   - In every language, change "From YouTube or Instagram" and the TikTok note in `instagram.md`, `youtube.md`, `share-sheet.md`, `import-link.md` and `paste.md`. The ja/ko/zh/th translator also saw the old name in those `instagram.md` files.
4. **A small gap in the live Instagram paragraph** (left as it is, because the prompt keeps it word for word): it also says "Our server sends only the text to Google's Gemini AI", but the app's language goes along too, the same as for TikTok. If you want, a later prompt can add "with the language of your app" there in all 28 pages.
5. **For the app lane (not this repo):** the pl title "zapisanego" and the fr/tr discard words above. When the ARB changes, the help bolds must follow.

DONE
