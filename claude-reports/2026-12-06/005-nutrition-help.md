# 005 — Help center: articles for the new Nutrition screens (#63)

**Result:** done · **Commit:** `399a4ca3` docs(help): Nutrition — start, scan, settings, estimates, support (#63). 153 files: 125 articles (5 × 25 locales), 25 `_ui.json` (+1 line each), `site.config.mjs`, `static/assets/help-search.js`, `tools/test-help-search.mjs`.
**Pushed:** yes, to origin/main together with this report's commit. `./deploy.sh` was NOT run: deploying is Ammar's step.
**Step 0:** `f0f975ca` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched.

## Open items for the owner

1. **Deploy** when you like: `./deploy.sh`. Nothing changes on the live pages, because the topic is hidden. Only `help/<code>.json` (the app's copy) gets the 5 articles plus the new `help-search.js`.
2. **The app's "How the estimates work" row opens `nutrition-scan`, not `nutrition-estimates`.** `nutrition_help.dart` sets `kNutritionScanHelpArticleId = 'nutrition-scan'` for that row. The prompt asked for a separate `nutrition-estimates` article, so I kept both. Today no app row reaches `nutrition-estimates`, only search and the "related" links. Fix: a one-line app prompt that points the row at `nutrition-estimates` / web page `nutrition/estimates`. My recommendation is to do it with the next Nutrition app run.
3. **`?country=` in the app.** The web page moves the reader's country to the top (see below). The app's in-app article screen gets `?country=AT` too, but its renderer ignores it. An app prompt could use the same rule: in the steps block, the step whose leading bold text equals the region's name in the app language moves first.
4. **Until the release help sync, the article has no web page.** Hidden articles get no page. If the app ever falls back to the web page (`openHelpArticleOrWebPage`) before release, it would find no page there. Nobody can reach those rows while `kNutritionReleased` is off. The release help sync sets `since` to the release version, adds the pictures and removes `mediaPending`.

## Articles (topic `nutrition`, icon `meal`, after `cycle`)

| Article id (= app help key) | Web page | Routes | tryIt | English words |
|---|---|---|---|---|
| `nutrition-start` | `help/nutrition/start/` | `/nutrition` | `/nutrition` | 150 |
| `nutrition-scan` | `help/nutrition/scan/` | `/nutrition/scan`, `/nutrition/entry/:id` | — | 150 |
| `nutrition-settings` | `help/nutrition/settings/` | `/nutrition/settings` | `/nutrition/settings` | 148 |
| `nutrition-estimates` | `help/nutrition/estimates/` | `/nutrition/scan`, `/nutrition/entry/:id` | — | 128 |
| `nutrition-support` | `help/nutrition/support/` | `/nutrition/settings` | — | 110 |

- **Matching the app.** The app opens `nutrition-scan` (web `nutrition/scan`) and `nutrition-support` (web `nutrition/support`), from `lib/features/nutrition/presentation/nutrition_help.dart` and app report 031. Both ids and slugs match exactly.
- **The `help.nutrition.*` keys.** These are the app's widget keys on the settings rows (e.g. `help.nutrition.deleteAll`). They are used by the app's own `tool/help-shots.json` when taking pictures, not by the website, so nothing on the site needed wiring. They will matter when the help shots are taken.
- **Titles.** "How the estimates work" and "Need support with food or eating?" are the app's row labels. In every locale the titles are the app's `nutritionHowEstimatesWork` / `nutritionSupport`.
- **Every bold label is the app's own string** (ARB at app HEAD `cde4951a8`, because the feature is unreleased). Labels for screens that don't exist yet ("Quick add", "Report this result") are plain text, not bold.
- **No pictures.** Every article uses `mediaPending` (the help system's way for an article without pictures). The build lists them under "waiting for a picture".
- **No tip or checklist entry** (`tipTitle`, `checklist…`), and no legal or privacy file was touched.

## Hidden, and how

Hidden like `contacts`: every article has `since: 99.0.0`. The pages show only articles with `since` ≤ `LIVE_APP_VERSION` (1.18.0, `visibleHelp()` in `tools/help-lib.mjs`). That same filtered set feeds the topic list, the help home, the search index and the sitemap. `check-help` still counts the routes as covered, because it reads all articles. Checked on `dist/` after the build:
- no `help/nutrition/` folder in any locale;
- no hit for "help/nutrition", "nutrition-start" or "Ernährungstagebuch" in any built HTML (including the search index on every help home);
- 0 hits in `sitemap.xml`;
- `dist/help/en.json` has the `nutrition` topic and all 5 articles with `since 99.0.0`. The app hides them by its own version check.
- `check-help` was not weakened, `HELP_SKIP_ROUTE_CHECK` was not used, and no route went into `routes-allowlist.json`.

## Support numbers (each checked on 2026-12-07, on the organisation's own website)

| Country | Line as written | Checked on |
|---|---|---|
| Austria | Hotline für Essstörungen, 0800 20 11 20 | https://www.wig.or.at/programme/selbsthilfe-beratung/hotline-fuer-essstoerungen (essstoerungshotline.at redirects there; Wiener Gesundheitsförderung – WiG; free; Mon–Thu 12–17) |
| Germany | Beratungstelefon des BIÖG, 0221 892031 | https://essstoerungen.bioeg.de/hilfe-finden/welche-beratung-gibt-es/telefonberatung/ (bzga-essstoerungen.de redirects there; the advice is free, but the call costs a normal call to Cologne, so the article doesn't say "free") |
| United Kingdom | Beat: England 0808 801 0677, Scotland 0808 801 0432, Wales 0808 801 0433, Northern Ireland 0808 801 0434 | https://www.beateatingdisorders.org.uk/get-information-and-support/get-help-for-myself/support-now/ |
| United States | National Alliance for Eating Disorders, +1 866 662 1235 | https://www.allianceforeatingdisorders.com/ and its support-groups-and-programs page |
| Everywhere else | findahelpline.com, topic "Eating & body image" | https://findahelpline.com/topics/eating-body-image |

- **Numbers left out:** none. All four starting numbers were confirmed.
- **Correction to the starting list:** 0808 801 0677 is Beat's **England** line, not a UK-wide one. Beat's own page lists separate numbers for Scotland, Wales and Northern Ireland, so I added those three (all confirmed on the same page).
- **Left out on purpose:** opening hours, "free" and emergency numbers (999, 911, 988). The prompt says "no advice of our own", and hours change. Beat and the Alliance both say they are not crisis services. If you want a line like "In an emergency, call your local emergency number", that needs your OK and a new prompt.

**`?country=<two letters>`:** `static/assets/help-search.js`, which already loads on every article page, now reads `?country=XX`. It looks at the article's numbered list for a step whose leading **bold** text is that country's name, as `Intl.DisplayNames` writes it in the page language, or in English. It moves that step to the top. With no match, an unknown code or no `Intl.DisplayNames`, the page stays as written. The translators used exactly those names (`Österreich`, `Vereinigtes Königreich`, `オーストリア` …), and the per-locale check enforced it. This adds no new format key and no change to the app renderer. 10 new cases in `tools/test-help-search.mjs` cover: GB moves up, lower case, already first, a country with no line (FR), no query, a bad code, a longer query, a German page, an English name on a German page, and a step without a bold lead.

## Process and decisions

- **Facts.** The English is written only from the prompt's facts and the app code at HEAD. Many screens (scan, result, barcode) are still placeholders in the app, so for those the prompt facts are the only source.
- **Fact-check before translating.** One fresh Opus agent checked the English against app HEAD and found 4 things I fixed:
  - "Just track" skips About you and activity, and shows no calorie number.
  - With "Just track", Your plan shows only Goal.
  - "Allow AI scanning" is the consent sheet's button, not a row.
  - "Numbers on the Home tile" didn't say what it shows.
- **Facts left out to fit 150 words:** none of the prompt's facts. They are spread over the five articles. "Not made for people with an eating disorder…" sits in the support article, "Daili cannot see allergens" in estimates, and "Estimates only — not medical advice." in start and estimates.
- **Translations.** I wrote German by hand ("du"; Ernährung, Kalorien, Eiweiß, Kohlenhydrate, Fett, all from the app's ARB). 8 Opus translators did the other 23 locales, 3 each (2 for zh), with a kit in `/tmp/nutrihelp/`:
  - `labels.mjs`: the ARB labels and country names;
  - `check-loc.mjs`: the real guard per locale, bold labels against the ARB, country names, phone numbers kept, glued sentences, the topic line.
  - All 24 came back OK. I waited for every agent before committing. Afterwards I removed "diet" from the id/ja/ko keywords (it isn't in the English). I also grepped all 120 files for AI company names, percentages and emergency numbers: none.
- **Words a native speaker may want to look at** (from the translators):
  - sv/da: the topic is called "Kost", and the app's own safety line uses "kost" for "diet".
  - da: "Get started" and "Start tracking" are both "Kom i gang" in the app.
  - "with a budget" (calorie budget) came out a bit literal in es/it/ko/th.
  - zh-Hans/zh-Hant add a Chinese gloss after "Eating & body image".
- **Changelog:** no line. The feature is unreleased and hidden.

## Verification

```
$ npm run build
help OK · 138 article(s) · locale(s) en, de, … id · 111 app routes checked
test-check-help OK · 99 cases (1 clean fixture + every guard rule planted and caught)
help: 129 of 138 article(s) on pages (live 1.18.0) · 14 topic(s) · en.json 138 articles, 16 tips, 3 checklist · PUBLIC
build OK · 4109 pages · 4078 in hreflang clusters
detector OK · 32 cases · 28 locale(s) built
help search OK · 48 cases · 2 built page(s)

$ npm test
detector OK · 32 cases · 28 locale(s) built
test-check-help OK · 99 cases (1 clean fixture + every guard rule planted and caught)
help search OK · 48 cases · 2 built page(s)
test-blog-i18n OK · 48 cases (1 clean fixture + every translation rule planted and caught)
```

The route check ran for real against `../familyplanner-app`. Its `route_names.dart` matched app HEAD (`git diff HEAD` empty), even though another app run was going at the same time.

## Help impact

New topic `nutrition` (5 articles: nutrition-start, nutrition-scan, nutrition-settings, nutrition-estimates, nutrition-support), hidden with `since: 99.0.0` until the Nutrition release.
