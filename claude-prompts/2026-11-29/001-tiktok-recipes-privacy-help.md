# Privacy + help: recipes from TikTok — a privacy paragraph (twin of "Recipes from Instagram") and a hidden help article

Standard lane, website only. Feature "TikTok recipe import" (Daili list item #458). The api and app parts are
built, verified and pushed (2026-11-29); they are NOT in a released app yet (the live app is 1.17.0 and does not
read TikTok). Plan: `../familyplanner-app/claude-prompts/TIKTOK-RECIPE-IMPORT-PLAN.md`. Read these reports first —
they are the facts this text must match:

- `../familyplanner-app/claude-reports/2026-11-28/020-tiktok-caption-reader.md` (what the phone loads, the limits)
- `../familyplanner-app/claude-reports/2026-11-28/022-tiktok-recipe-flow.md` (the flow, the texts on screen)
- `../familyplanner-app/claude-reports/2026-11-28/023-tiktok-website-link-first.md` (a recipe website in the text)
- `../familyplanner-app/claude-reports/2026-11-28/024-tiktok-words-and-final-check.md` (the new words on screen)
- `~/Herd/familyplanner-api/claude-reports/2026-11-28/001-tiktok-caption-door.md` + `002-recipe-import-full-only.md`

Model for the way of working: `claude-prompts/2026-11-26/005-icloud-help-privacy.md` + its report, and
`claude-prompts/2026-11-10/002-…` (the prompt that wrote `id="instagram-recipes"`) + its report.

Why now: the privacy text must be live BEFORE the app version with TikTok reaches users. The help article is
written now and stays hidden until that app version is live.

Every sub-agent you start MUST use model claude-opus-5-5. Write the report with the file-write tool.

## 1. Privacy (`legal/privacy.<lang>.html`, 27 files, + `legal/datenschutz.de.html`)

Today (`privacy.en.html`, read 2026-11-29 — re-check): the paragraph "AI features (optional)" (~line 36) says
"the text of an Instagram post (see below)"; `<p id="instagram-recipes">` (~line 37) ends with "Links from TikTok,
Facebook and similar sites are not opened by our server; the app asks for screenshots instead."

1. "AI features (optional)": "the text of an Instagram post (see below)" → "the text of an Instagram or TikTok
   post (see below)". Nothing else in that paragraph changes.
2. `id="instagram-recipes"`: only its LAST sentence changes → "Links from Facebook and similar sites are not opened
   by our server; the app asks for screenshots instead." (TikTok leaves this sentence. The new sentence is true
   for the live app too.) Every other sentence of that paragraph stays word for word.
3. A new paragraph `<p id="tiktok-recipes">` right after `id="instagram-recipes"`. English (Planning Claude's
   draft, built from the reports above — keep the meaning of every sentence; fix a sentence only where the code
   does something else, and list each fix in the report):

   > **Recipes from TikTok (optional).** This is being rolled out with a new app version, so it may not be
   > offered to you yet. If you give Daili the link of a public TikTok post, the app on your phone opens that post
   > once — without logging in to TikTok and without cookies — and takes only the text written under the video and
   > the link of its cover picture. A short TikTok link (for example vm.tiktok.com) is first followed to the post
   > it points to. TikTok sees this like any visit from your phone: your IP address and your language; on an
   > iPhone also the kind of phone and its iOS version, and on Android that the request comes from the Daili app
   > and which version it is. Our server never contacts TikTok for this. The app sends the text and the post's
   > link (without tracking parts) to our server; a TikTok post link contains the creator's account name, so that
   > name is part of the link. The number of likes and comments is never sent. Our server sends only the text to
   > Google's Gemini AI to read a recipe from it, as described above (adults only; it counts as one AI action only
   > if a recipe is found). If the text contains a link to a recipe website, the app first sends that link to our
   > server, which opens the website like any recipe link you import yourself; if a recipe is found there, it is
   > saved to your recipes and no AI is used. The post's link is saved with the recipe if you save it. The app
   > also loads the post's cover picture from TikTok's picture servers to your phone and removes its hidden
   > information; the picture reaches our server only if you keep it and save the recipe. We can switch this
   > feature off at any time.

   Check these facts in the code before you keep each sentence (app repo, read only):
   `lib/features/recipes/data/post_page_fetch.dart` (`postPageUserAgent` — what an iPhone and an Android phone
   send; `Accept-Language`), `lib/features/recipes/data/tiktok_caption_reader.dart` (no cookies, one read, the
   redirect rules, the picture hosts), `lib/features/recipes/presentation/widgets/post_recipe_flow.dart` (the
   website link step, what goes to the server), and api `app/Http/Controllers/Api/V1/RecipeCaptionController.php`
   (what goes to the AI, what is logged). If the page already has a sentence about importing a recipe from a
   website link, use its words for "opens the website"; if it has none, keep the draft sentence.
4. Same three changes in every language and in `datenschutz.de.html` — each file's own words (read how that file
   says it in `id="instagram-recipes"` and reuse those words, so the two paragraphs read like twins). "TikTok",
   "Daili", "Gemini", "vm.tiktok.com" stay as they are. Bump each page's "last updated" date the way the files
   already do it.
5. Extend `tools/check-legal.mjs` so `id="tiktok-recipes"` is required in every locale, like `instagram-recipes`.
6. Check the page's other lists that name who receives data or what we store (recipients, data categories,
   third-country transfers): wherever Instagram (Meta) is named for the recipe reading, name TikTok the same way —
   TikTok is NOT a processor of ours; it is a website the person's own phone visits. List every place you touched.
   Do NOT change `terms.*` unless a sentence there becomes untrue; if one does, list it under "Open items" and
   leave it.

## 2. Help — new article, HIDDEN until the app version with TikTok is live

Same way as the hidden articles before (`help/en/calendar/connect-icloud.md`, `two-way-outlook.md`): `since: 99.0.0`
in the English file, NO `related:` link FROM any other article to it, do NOT bump `LIVE_APP_VERSION`, and do NOT
change any other article now. `instagram.md`, `youtube.md`, `share-sheet.md`, `import-link.md` and `paste.md` stay
true for the live app (they say "From YouTube or Instagram" and "TikTok … links don't contain recipe data"); they
change on the app's release day — that is a list item, not this prompt.

**`help/en/meals/tiktok.md`, id `meals-tiktok`.** Front matter like `help/en/meals/instagram.md`: topic `meals`,
title "Save a recipe from TikTok", a one-line summary, keywords (tiktok, video, post, caption, recipe, share, save
recipe, short link, ai, import, screenshots, paste), `routes: /recipes`, `tryIt: /recipes`, `since: 99.0.0`,
`updated:` today, `mediaPending:` "the Recipes + menu with From YouTube, Instagram or TikTok circled", `order:`
right after `meals-instagram` (do not renumber other articles; if the number is taken, use the way the build
allows and say so), `related: meals-instagram, meals-youtube, meals-share-sheet, meals-photo, meals-paste,
account-plus`.

**Check every word against the app before you write it** (`../familyplanner-app/lib/l10n/app_en.arb`: the keys
`recipeAddYoutube`, `recipeImportYoutubeTitle`, `recipeTikTokReadingTitle`, `recipeTikTokNoRecipeBody`,
`recipeTikTokUnreadableBody`, `recipeInstagramPasteText`, the "Choose screenshots" key, the sheet titles "No
written recipe found" / "Couldn't read this post"). Use the app's EXACT button names in **bold**. Short sentences,
easy words, numbered steps, "you", at most 250 words, the same shape as `instagram.md`. Content:

1. One line: found a recipe on TikTok? daili saves it, on iPhone and Android.
2. Numbered: (1) in TikTok, tap Share on the video, then **daili**, then **Continue** (on iPhone, daili is under
   **More** the first time); (2) or copy the video's link, on Home tap **Recipes**, then **+**, then **From
   YouTube, Instagram or TikTok**, paste the link and tap the read button (its exact name from the ARB); (3) check
   the recipe and the cover picture, then tap **Create**.
3. daili reads only the text under the video, not the video itself. Many creators only say the recipe in the
   video: then you see **No written recipe found** — tap **Choose screenshots** or **Paste text**.
4. If the text links to a recipe website, daili reads that website first. That is free (no AI action).
5. One line on privacy: your phone opens the post; only its text goes to Google's AI.
6. `> Note:` only public posts; reading uses one AI action (use the same numbers and words as the Note of
   `instagram.md` on disk — do not invent numbers); AI is for adults (18+).

## 3. Translations

A new English article breaks the build until it exists in every `HELP_LOCALES` language (`site.config.mjs`).
Translate it into all of them following `claude-prompts/2026-09-24/HELP-TRANSLATION-RULES.md`, with
`translatedFrom` = the English `updated`. Use each language's REAL app words from
`../familyplanner-app/lib/l10n/app_<arb>.arb` (zh-Hans → `app_zh.arb`, zh-Hant → `app_zh_Hant.arb`) and the words
of that language's `instagram.md`. "TikTok", "daili", "YouTube", "Instagram" stay as they are.

## 4. Verify

- `npm run check:help`, the legal check and `npm run build` green (run them in the FOREGROUND and wait).
- Spot-check 5 help translations against their ARB and 3 privacy languages against the English.
- Prove the help article does NOT show on the built site's index or search (like `2026-11-26/005`).
- `/usr/bin/grep -c 'id="tiktok-recipes"' legal/privacy.*.html legal/datenschutz.de.html` → 1 in each of the 28 files.

## Constraints

- 🔴 Never say or hint that TikTok reading is in the app everyone has today ("rolled out with a new app version").
- 🔴 No sentence may promise more than the code does. Do not write that the creator's name is never sent — the
  post link holds it. Do not write that TikTok sees nothing.
- 🔴 Do not deploy (`./deploy.sh` is Ammar's step). Do not bump `LIVE_APP_VERSION`.
- Do not touch the other chat's uncommitted work if it is still on disk (`help/routes-allowlist.json`,
  `static/help/media/en/account-preferences.webp`, `static/assets/img/photos/`): do not commit it, do not undo it.
  If the legal or help check needs `routes-allowlist.json`, add only your own line.
- In the report, never put the word "status" and the word "blocked" on one line unless you really are blocked.

## Commit & push

- `docs(legal,help): privacy explains recipes from TikTok; hidden article "Save a recipe from TikTok"`; body names
  `Prompt: claude-prompts/2026-11-29/001-tiktok-recipes-privacy-help.md`. Commit only the files you changed
  (`git add` them by path, never `git add -A`).
- **Push now.** If pushing fails, stop and report (never force). **No deploy.**

## Report

- `claude-reports/2026-11-29/001-tiktok-recipes-privacy-help.md`: every privacy sentence you changed against the
  draft and why; every place of the privacy page you touched; facts you could not confirm; the build proof that
  the article is hidden; SHA, pushed.
- `## Open items for the owner`: (1) read the English + German privacy paragraph `id="tiktok-recipes"` BEFORE
  deploying the website; (2) `./deploy.sh` in `daili-website` — the privacy text must be live before the app
  version with TikTok is released; (3) on the app's release day: open the article (real `since`, picture, links
  from the other meals articles) and change "From YouTube or Instagram" + the TikTok note in `instagram.md`,
  `youtube.md`, `share-sheet.md`, `import-link.md`, `paste.md` in every language.
