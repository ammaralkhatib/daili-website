# daili.app — the marketing site

A static site built from templates plus one content file per language. No
runtime, no framework, and **zero npm dependencies** — `build.mjs` uses only the
Node standard library, so `git checkout <sha> && npm run build` reproduces any
past deploy years from now.

## Everyday use

```bash
npm run build     # check content -> build -> check output -> test the detector
npm run serve     # http://localhost:8080
./deploy.sh       # build, snapshot, upload, chown, smoke-test
```

`dist/` is gitignored. It is generated, and committing it would bury every
one-line copy change under a 20-file diff.

`deploy.sh` stops, before it touches the server, when:

- **another website upload runs on this Mac.** The main copy and all lanes share
  one lock (`website-upload.lock` in the common `.git`). macOS drops it when the
  upload ends or dies, so there is never an old lock to delete.
- **the folder is not exactly `origin/main`**: commits missing (`lane sync`),
  commits not in main yet (`lane ship`), or open changes. It looks before the
  build and again after it.

Both because of 2026-12-22, when two uploads at once took 29 help films off the
live site. `tools/test-deploy.mjs` proves both stops without uploading anything.

## Layout

| Path | What it is |
|---|---|
| `site.config.mjs` | Locales, endonyms, RTL set, store URLs, page manifest, feature/gallery/comparison structure. **The one file you edit to add a language.** |
| `content/<loc>.json` | Every translatable string. `en.json` is the source of truth and carries the `@`-descriptions. |
| `content/reviews/<loc>.json` | The home page's store reviews (`REVIEWS` in `site.config.mjs`) translated into each page language, keyed by review `id`. **Adding a review** = a new `REVIEWS` entry with a new `id` + its translation in every `content/reviews/<loc>.json` whose language differs from the review's; `check-reviews.mjs` names any that are missing. |
| `templates/` | The page shells. `{{ }}` escapes, `{{{ }}}` does not, `{{# }}` loops, `{{? }}` conditionals, `{{> }}` includes. |
| `legal/` | Privacy, Terms and Impressum bodies. Privacy and Terms exist in all 23 locales (`privacy.<loc>.html`, `terms.<loc>.html`); English is the binding version and every translation says so. German keeps its own filenames (`datenschutz.de.html`, `nutzungsbedingungen.de.html`) because it is an authoritative version, not a translation. Impressum stays German-only. |
| `static/` | Copied verbatim into `dist/` — CSS, JS, images, fonts, and `.htaccess`. |
| `static/assets/fonts/` | The two brand faces, self-hosted. See below. |
| `static/assets/img/shots/<loc>/` | The app screenshots, one set per language. Generated, committed. See below. |
| `tools/` | The guards described below, and `help-lib.mjs` (the help parser). |
| `help/` | Help center articles and their media/allowlist data. See "Help center" below. |
| `wall/` | Every word of the wall display guide (`wall/en.json`). See "Wall display guide" below. |
| `blog/` | Blog post bodies (`<slug>.en.html`), translations (`<slug>.<loc>.html` + `.json`) and the blog's fixed words per language (`blog/ui/<loc>.json`). See "Blog" below. |

## Blog

English posts live in `BLOG_POSTS` (`site.config.mjs`) + `blog/<slug>.en.html`;
the recipe is `claude-prompts/BLOG-POST-TEMPLATE.md`. Since 2026-11-17 a post
can also exist in the other `BLOG_LOCALES` languages (de, nb, uk, sv, nl). A
translation is two files, `blog/<slug>.<loc>.html` (the body) and
`blog/<slug>.<loc>.json` (title, description, h1, imageAlt, faq, cta, and
itemList when the English post has one), and is built at `/<loc>/blog/<slug>/`
with the English slug. No translation = the post is English only, with no
hreflang, exactly as before. A language with at least one post gets its own
`/<loc>/blog/` (ending with a link to the English blog), and its header and
footer Blog link goes there. The feed stays English. The fixed words of a blog
page ("Frequently asked questions", the newsletter block, "Keep reading", …)
are in `blog/ui/<loc>.json`, never in `content/<loc>.json`.
`tools/blog-i18n.mjs` reads and judges translations; `check-build.mjs`
sections 11, 11b, 11c and 19 use it, and `tools/test-blog-i18n.mjs` proves each
rule fails on a made-up post (`tools/fixtures/blog-i18n/`).

## The guards

The build is `check-content → check-reviews → check-legal → check-help → test-check-help →
test-blog-i18n → build → check-build → test-detector → test-help-search →
test-deploy`, chained with
`&&`, so nothing broken can reach `deploy.sh`.

- **`check-content.mjs`** — every locale must have exactly English's keys, the
  same types, the same array lengths, the same placeholders and the same inline
  HTML tags. It also fails on a string left byte-identical to English, on a
  transliterated brand name, and on the string `FamCanvas`.
  A missing key is an **error**, never a silent fallback to English — silent
  fallback is how translations rot unnoticed.
- **`check-build.mjs`** — every internal link resolves, every `hreflang` pair is
  reciprocal with exactly one `x-default` per cluster, canonicals match their own
  path, `<html lang>` matches the directory, `dir="rtl"` appears only in RTL
  locales, the detector appears in exactly one file, the CSP hash matches the
  inline script it authorises, and every `@font-face` in the stylesheet the pages
  load points at a file that really exists under `dist/assets/fonts/` with
  nothing in the built tree mentioning Google Fonts.
  Sections 20–23 (SEO): no two indexable pages of one locale share a `<title>`, every JSON-LD block parses (one BreadcrumbList ending at the canonical on help and feature pages, WebSite + Organization on the root only), every app screenshot but the watch's has an `alt`, and a legal page's `<title>` starts with its own `<h1>`.
- **`test-detector.mjs`** — runs the detector that actually ships in
  `dist/index.html` against a stubbed browser. Chrome's `--lang` flag does **not**
  change `navigator.languages`, so this cannot be checked by hand in a browser.

## Help center

`help/en/<topic>/<slug>.md` is one help article: flat `key: value` front
matter and a small Markdown subset (paragraphs, one numbered list, up to five
`![alt](media-id)` images, `> Note:` lines, `**bold**` for button names —
anything else fails the build with file:line). The rules and the full key
table are at the top of `tools/help-lib.mjs`. One source, three places: the
build renders `/help/`, `/help/<topic>/` and `/help/<topic>/<slug>/`, and
writes `help/en.json`, which the app downloads for its Help screen and tips.

- `help/media.json` maps a media id to a file in `static/help/media/en/` with
  its `w`/`h`. Page and JSON URLs carry `?v=<sha8>`, so a re-shot picture
  shows up despite the 30-day image cache.
- **Films** (2026-12-22): `help/films/<locale>/<article id>.json` with its
  pictures in `static/help/media/<locale>/films/<article id>/`, both written by
  the app's `tool/help-shots.sh --films` (never by hand). An article that has
  one shows the film in place of its first picture and turns its first numbered
  list into buttons; `static/assets/help-film.js` plays it. A film must show
  every step of that list, so a changed step count needs a new film
  (`check-help` says so). A locale without its own film shows the
  English one with "Film in English" under it (`filmEnglish` in `_ui.json`).
  The app plays the same film: `help/<locale>.json` carries it as `film` of the
  article. Its player and `help-film.js` must keep the same times.
- Every article needs a `media` picture. The one exception is
  `mediaPending: <reason>` (≤ 80 chars, never together with `media`), for a
  picture the help-shots tool can't take (the phone's home screen, a
  browser). `check-help` lists every pending article on each build.
- `help/skip-keys.json` is the vocabulary for `tipSkipIf` / `checklistDoneIf`.
  `tipSkipIf` is optional (no key = the tip can always show).
- `help/routes-allowlist.json`: app routes with no article yet (`pending`,
  the to-do list for new articles) or never (`never`).
- `help/en/_ui.json` holds every word of the help pages that isn't an
  article: headings, the search hint, "Was this helpful?", the `<title>`
  pattern, `articleCount` (one string per plural form of the language), and
  the 12 topic titles + summaries (`HELP_TOPICS` keeps only the icon).
- `site.config.mjs`: `HELP_TOPICS`, `HELP_ICONS`, `HELP_LOCALES`,
  `LIVE_APP_VERSION` (pages hide articles whose `since` is newer; the json
  keeps all) and `HELP_PUBLIC` (false = every help page noindex, not in the
  sitemap, no footer link).

**A page that must be up before its app version.** `early: <reason>` in the
English front matter builds the page of an article although its `since` is
newer than `LIVE_APP_VERSION`, in every language: for a page whose address an
app already carries. Nothing leads to it: noindex, not in the sitemap, in no
list, topic, index or search (`check-build` proves it). From `since` on it is a
normal article and the key does nothing; take it out then.

**A changed article that needs a newer app.** `since` hides a new article, but
not a change to an old one. Put the changed text, in every language, at
`help-next/<x.y.z>/<locale>/<topic>/<slug>.md` (the whole file, same id, newer
`updated`). Pages and json keep the old text until `LIVE_APP_VERSION` reaches
x.y.z, then they take the new one; nothing has to be moved that day.
`check-help` checks the waiting texts on every build. Later, move the files
over the ones in `help/` and delete the folder.

**Translations.** `help/<code>/` (the site's codes: `de`, `zh-Hans`, …) holds
a text-only copy of each English article plus its own `_ui.json`. A
translation's front matter may carry only `id`, `title`, `summary`,
`keywords`, `tipTitle`/`tipBody` (exactly when English has a tip) and
`translatedFrom` (the English `updated` it was translated from); everything
else comes from English. Its body has the same blocks in the same order —
paragraphs, steps (same count), notes (still written `> Note:`), images (same
id, alt translated). Title/summary/tip limits are English × 1.4 in
characters; the body is ≤ 210 words, or for `ja ko zh-Hans zh-Hant th` a
character cap (`CHAR_LOCALES` in `help-lib.mjs`). An English `updated` newer
than `translatedFrom` is a warning (`help de: N article(s) older than
English`). A code in `HELP_LOCALES` is built — pages under `/<code>/help/`
in an hreflang cluster with the other help locales (x-default English), the
footer Help link, `help/<code>.json` — and must be complete; a folder not
listed is checked but not built. Own-language pictures go in
`static/help/media/<code>/` with sizes in `help/media.<code>.json` (a subset
of the ids in `help/media.json`, shot by the app's `tool/help-shots.sh`). A
`HELP_LOCALES` locale needs its own picture for every one its articles show:
the only exceptions are listed in `help/media-gaps.json`
(`{ "de": { "<media id>": "<reason>" } }`), which keep the English picture. An
unlisted English picture is a build error, and so is a listed gap that has its
own picture by now (stale). The build says it per locale
(`help de: 0 picture(s) in English`). A folder not in `HELP_LOCALES` may still
fall back to English freely.

**Help counts.** `static/assets/help-search.js` (loaded on `/help/` and every
article) sends two anonymous counts to `https://api.daili.app/v1/help/events`:
👍/👎 from the "Was this helpful?" row (remembered per article in
`localStorage`), and a search of 3+ characters that found nothing (after 2 s
without typing, or on leaving the field; once per text per page view). One
POST per event, no cookies (`credentials: "omit"`), no ids, fire and forget.
The CSP allows exactly that origin (`connect-src https://api.daili.app`), and
privacy section 2 describes it in every locale. `HELP_EVENTS_URL=<url> node
build.mjs` points a test build at a local mock; `check-build` fails any build
that doesn't carry the real endpoint, so such a build can't be deployed.

**`check-help.mjs`** reads the app's `lib/core/routing/route_names.dart`
(`DAILI_APP_REPO`, default `../familyplanner-app`) and fails when an article
names a route the app no longer has, when an app route has neither an article
nor an allowlist entry, or when an allowlist entry is stale — so renaming a
screen in the app turns the website build red. `HELP_SKIP_ROUTE_CHECK=1`
skips the route checks, loudly. **`test-check-help.mjs`** plants one bad case
per rule in a throwaway fixture and fails if the guard lets any through; it
also builds a tiny German fixture (`tools/fixtures/help-i18n/`) with
`HELP_TEST_ROOT`/`HELP_TEST_LOCALES`/`HELP_TEST_DIST` to prove a translated
locale renders its pages and json.

## Wall display guide

`daili.app/wall-display/` shows how to turn an old tablet, PC, Mac or
Raspberry Pi into a Daili wall screen: pick a device, follow its steps.
English only, outside every hreflang cluster, like an English-only blog post. **Every word is
in `wall/en.json`** — hero, the screenshot's alt text (`tabletAlt`), the
devices (id, name, sub line, icon key, lead, facts, jobs with steps and an
optional `extra` list of `{ "command" }` / `{ "note" }` / `{ "tip" }`; a
device with `"plain": true` is information, not a setup, and gets no "Done"
ticks and no progress bar), "Now hang it up", "Battery and
safety", "Something not working?" and the UI words. Text is plain: `**bold**`
and `` `code` `` only, no HTML. `templates/wall.html` holds the structure,
`build.mjs` (`renderWall`) renders every device's full guide as a
`<section id="<device id>">`, so without JavaScript it is one long guide and
the "Which device?" tiles are a jump list; `static/assets/wall.js` shows one
device at a time (from `#<id>`, else a user-agent guess, else the iPad) and
keeps the "Done" ticks in
`localStorage` (`wall-done`); `static/assets/wall.css` holds all its styles and
is loaded on that page only. The build stops on a broken `wall/en.json` (a
device without jobs, a job without steps, a duplicate id, an unknown icon key,
an unclosed `**`).

- The hero shows `static/assets/img/wall/board.webp` (1600×900, a
  screenshot of the wall board) in a CSS tablet frame. It is a placeholder:
  replace the file with another 1600×900 WebP of the same name and nothing
  else changes (the build gives it a new `?v=`). `check-build` section 24
  checks the page shows it.
- `WALL_GUIDE_PUBLIC` in `site.config.mjs` is the switch: false = noindex, not
  in the sitemap, and no page may link to it; true = indexable, in the sitemap
  at 0.6. `check-build` section 24 checks both states.
- **A translation** is a `wall/<loc>.json` of the same shape (a `LOCALES`
  code, the same device ids with the same number of jobs) and nothing else: the
  build finds it, writes `/<loc>/wall-display/`, and puts the guide's pages in
  their own hreflang cluster. No keys in `content/*.json`.

## Fonts

Two families, both self-hosted from `static/assets/fonts/`: **Sofia Sans
Condensed** for display (headlines, the `daili` wordmark, the language codes)
and **Figtree** for text. They are the same faces the app and the web app use.

The `.woff2` files are copied verbatim out of the `@fontsource` packages
(`figtree`, `sofia-sans-condensed`) in the web app's `node_modules`; both SIL
OFL licence texts are in `static/assets/fonts/LICENSE.txt`. Copied files, not a
dependency — this repo still has none.

Each `@font-face` in `static/assets/style.css` carries the `unicode-range` of
its subset, taken verbatim from the package's own CSS, so a Russian page fetches
the Cyrillic cut of the display face and nothing else. **Neither family has
Arabic, Thai, Devanagari or CJK glyphs**, so `/ar/`, `/th/`, `/hi/`, `/ja/`,
`/ko/` and the two Chinese builds match no range, download no font at all and
fall through to the system stack at the end of `--display` / `--sans`. That is
intended, and it is why the per-language line-height rules near the top of the
stylesheet still matter.

Never link Google Fonts back in. The CSP in `static/.htaccess` is
`font-src 'self'`, so it would fail silently in production, and check-build
section 13 fails it loudly here first. To add a weight or a subset, copy the
file in and add the `@font-face` with the range from the package.

## Screenshots

The app pictures are translated like everything else: `/de/` shows German
screens, `/ru/` (the app is not in Russian) shows English ones. All of them are
the real app with the demo family, taken in the iOS simulator by
familyplanner-app, and turned into the site's files by Pillow scripts here:

| What | Taken by (familyplanner-app) | Turned by (here) | Written to |
|---|---|---|---|
| phone screens | `tool/site-shots.sh shots <dir> en`, then `all` (every language but English) | `python3 tools/make-site-shots.py --app <dir>` | `static/assets/img/shots/<loc>/shot-*.webp`, 640 px wide |
| watch screens | the store's `watch-shots` captures | `python3 tools/make-site-shots.py --watch <dir>` | `…/shot-watch-*.webp`, in Apple's own watch frame |
| "See it in action" films | `tool/site-shots.sh films <dir> en,de` | `python3 tools/make-site-films.py <dir>` (needs ffmpeg) | `static/assets/video/<loc>/flow-*.mp4` + first picture |

**The output is committed and the build never runs these scripts.** `build.mjs`
takes the reader's locale if that file exists, `en` if it does not, and stops
if neither does. `APP_SHOTS` in `site.config.mjs` lists the phone screens; add
a new one there and in the app's `tool/site-shots.json`. `--only shot-<name>`
converts one screen.

Apple's watch frame comes from Apple's design resources and may only be used
with our screen in it, as it is: no tilt, no shadow, nothing over it (one
exception on Ammar's word, 2026-12-25: the hero's leans 8°, `.hwatch`). The empty
frame is not in this repo (`make-site-shots.py` says where it reads it).

## Adding a language

1. `site.config.mjs` — add the code to `LOCALES`, its endonym to `endonyms`, and
   the code to `RTL` if it is right-to-left.
2. `content/<code>.json` — copy `en.json` and translate it.
3. `npm run build` — the checker names anything missed. Fix, rebuild.
4. `./deploy.sh`

Everything else is derived: the directory, the picker row, all hreflang clusters
(existing pages regain reciprocal links automatically), the sitemap, and the
detector's supported list. `.htaccess` needs no change — no rule names a locale
except the two Chinese lowercase fixes.

Below three locales the picker renders as a single pill, as it always did; at
three or more it becomes a `<details>` disclosure that works with no JavaScript.

## Things that will bite you

- **Plesk git deployment is set to `manual` on purpose.** It used to be `auto`,
  which checked the repo root out into `httpdocs` on every push and would
  overwrite everything `deploy.sh` uploads. If the live site ever mysteriously
  reverts after a push, check:
  `plesk ext git --info -domain daili.app -name daili.git`
- **`mod_expires` is not loaded** on this server. Cache headers must use
  `Header always set Cache-Control`, never `ExpiresByType`.
- **If Plesk's "serve static files directly by nginx" is switched on**, every
  `Header` rule in `.htaccess` silently stops applying. `deploy.sh` checks for
  this after every deploy; by hand it is
  `curl -sSI https://daili.app/assets/style.*.css | grep -i cache-control`.
- **These three URLs are printed in live store listings** and must never move:
  `/privacy.html`, `/datenschutz.html`, `/support.html`. They are real files, not
  redirects, and `deploy.sh` asserts all three return 200. `/terms.html` and
  `/nutzungsbedingungen.html` are flat for the same reason. Every other locale's
  legal pages live under its directory (`/fr/privacy.html`, `/ar/terms.html`).
- **English is served from `/`, not `/en/`** — that is where the existing search
  ranking lives. `/en/` 301s to `/`.
- **Chinese directories are lowercase** (`/zh-hans/`) while the `hreflang`
  attribute keeps proper casing (`zh-Hans`). Filesystems are case-sensitive;
  Google is not.
- **The language preference is written to `localStorage` only on an explicit
  click**, never on auto-detection. That distinction is what keeps the site
  inside the "strictly necessary" exemption and free of a consent banner.
  `test-detector.mjs` enforces it.
- **A legal translation is checked structurally, not linguistically.**
  `tools/check-legal.mjs` runs before the build and fails if any of the 46 legal
  bodies has a different `<h2>` count from English, is missing the binding-language
  note, or carries a different date. The date is compared through the
  `<time datetime="…">` inside the `.updated` line — the visible date is localised,
  that attribute is the one value that is identical in all 23. A translation with a
  section quietly missing does not look broken; it looks like a different policy,
  which is exactly what this guard exists to catch.

## Known open items

- `stores.ios.url` in `site.config.mjs` is marked `verified: false`. As of
  2026-08-17 that App Store ID returned 404 in every storefront and the iTunes
  lookup API returned no results. The build prints a warning. Change the one line
  and rebuild when the real listing exists.
- **Whether the Impressum has to name the business identity** (Gewerbe, WKO
  membership, supervising authority per § 5 ECG) is undecided. It is a legal
  question about the operator, not something the site can settle; the page ships
  without those lines until Ammar decides.
- Native review of the translations has not happened.
