# 004 — Blog post 28: "Cozi Alternative" (6 languages, store buttons)

**Result:** done · **Commit:** `b3ae7dd4` feat(blog): post 28 — Cozi alternative (6 languages, store buttons). It has 16 files and is pushed to origin/main (`66bb41c5..b3ae7dd4`). This report follows in its own `docs(report)` commit. `./deploy.sh` was NOT run, because Ammar deploys.
**Step 0:** `66bb41c5` docs(plan): sync planning docs. It holds the three `claude-prompts/2026-12-07/` prompts and Ammar's staged rename of the earlier report to `…stopped-no-photo.md`. It is pushed; no commits were held. `static/assets/img/photos/` (the old untracked pictures) stayed out of every commit.
**Run before this one:** the 2026-12-03 run stopped because the hero `.jpg` was missing. Ammar saved it on 2026-12-07, so this run went ahead.
**Sub-agents:** 5, one per language (de nb uk sv nl), all on claude-opus-5-5. All five finished before the build and the commit. I checked every file on disk afterwards: both files exist per language, the JSON parses with exactly the 6 keys and 4 FAQ items, and the guard's shape check passed.

## The hero

- From `Family Planner/marketing/seo/photos/cozi-alternative.jpg` (1920×1280), made with `cwebp -q 80 -resize 1200 0`.
- `static/assets/img/blog/cozi-alternative.webp`: **42,810 bytes (42 KB)**, measured **1200 × 800** (sips). Mode 644.
- **I looked at it, and the alt text was wrong.** The man is NOT holding a baby. He stands in a dark brick kitchen in a suit, talking on the phone and writing in a notebook at the counter. Next to him on the counter is a baby car seat (with a toy), plus a coffee cup.
  - The draft said: "A man in a kitchen talking on the phone and writing notes while holding a baby".
  - It now says: **"A man in a suit talking on the phone and writing notes at a kitchen counter, next to a baby car seat"**. All 5 translations say the same.
  - The draft copy in `claude/blog-drafts/` is unchanged, as the prompt asks.

## The `BLOG_POSTS` entry (appended at the end of the array)

```js
{
  slug: 'cozi-alternative',
  cluster: 'cozi',
  features: ['calendar', 'lists'],
  title: 'Cozi Alternative: What to Check Before Your Family Switches',
  description: 'Thinking of leaving Cozi? What its free plan limits today, what Gold and Max add, how to take your calendar with you, and what to test in any new family app.',
  h1: 'Looking for a Cozi Alternative? Start Here',
  published: '2026-12-07',
  updated: '2026-12-07',
  body: 'cozi-alternative.en.html',
  image: '/assets/img/blog/cozi-alternative.webp',
  imageAlt: 'A man in a suit talking on the phone and writing notes at a kitchen counter, next to a baby car seat',
  imageWidth: 1200,
  imageHeight: 800,
  storeBadges: true,
  faq: [ /* the draft's 4 questions and answers, word for word */ ],
  cta: { h2: 'What daili does with this', html: /* the draft's two <p>, word for word */ },
}
```

- `published`/`updated` are the day of the run (2026-12-07), not the draft's 2026-12-04.
- The CTA's html is the two `<p>` only. The build adds the line "See how Calendar works in daili →" from `features[0]`, and the store buttons after it.

## Per language: title and first sentence (with an English copy)

| Lang | Title | English copy | First sentence of the body | English copy |
|---|---|---|---|---|
| en | Cozi Alternative: What to Check Before Your Family Switches | — | Most families who look for a Cozi alternative are not unhappy with Cozi as a whole. | — |
| de | Cozi-Alternative: Was du prüfen solltest, bevor deine Familie wechselt | Cozi alternative: what you should check before your family switches | Die meisten Familien, die nach einer Cozi-Alternative suchen, sind mit Cozi nicht grundsätzlich unzufrieden. | Most families who look for a Cozi alternative are not fundamentally unhappy with Cozi. |
| nb | Alternativ til Cozi: Dette bør du sjekke før familien bytter | Alternative to Cozi: this is what you should check before the family switches | De fleste familier som ser etter et alternativ til Cozi, er ikke misfornøyde med Cozi som helhet. | Most families who look for an alternative to Cozi are not unhappy with Cozi as a whole. |
| uk | Альтернатива Cozi: що перевірити, перш ніж родина перейде | Cozi alternative: what to check before the family switches | Більшість родин, які шукають альтернативу Cozi, не те щоб незадоволені Cozi загалом. | Most families who look for a Cozi alternative aren't exactly unhappy with Cozi overall. |
| sv | Alternativ till Cozi: det här ska du kolla innan familjen byter | Alternative to Cozi: this is what you should check before the family switches | De flesta familjer som letar efter ett alternativ till Cozi är inte missnöjda med Cozi som helhet. | Most families who look for an alternative to Cozi are not unhappy with Cozi as a whole. |
| nl | Alternatief voor Cozi: dit check je voordat je gezin overstapt | Alternative to Cozi: check this before your family switches | De meeste gezinnen die een alternatief voor Cozi zoeken, zijn niet ontevreden over Cozi als geheel. | Most families who look for an alternative to Cozi are not unhappy with Cozi as a whole. |

**Translation choices to know about** (from the agents' notes; I checked them against the rules):
- **"We make a family planner" (CTA):**
  - de "Familienplaner". `content/de.json` uses this word ("Daili — Familienplaner"). It is not the forbidden "Familienplanung".
  - nb "familiekalender" and sv "familjekalender", the words `content/*.json` use. They avoid anything near "familieplanlegging" / "familjeplanering".
  - nl "gezinsplanner", the word `content/nl.json` uses for the app.
  - uk "сімейний органайзер", as the prompt asks.
- **Kept exactly:**
  - Prices `$39`, `$79`, `€9.99`, written as in English in every language.
  - The quotes "supported by ads and sponsors", "unlimited future calendar access" and "Cozi URL" stay in English with straight quotes (not „…“ or «»).
  - Dates: 3. Dezember 2026 · 3. desember 2026 · 3 грудня 2026 року · 3 december 2026 (sv, nl).
- **Address:** German says "du", Ukrainian uses "ти" (as `content/uk.json` does), nl uses "je".
- **Ukrainian:** "AI meal planner" became "складання меню за допомогою ШІ", so the root "планувальник" never appears.
- **Dutch:** daili's own "agenda" view is called "lijst", because the app's Dutch label for that view is "Lijst". Cozi's view stays "de Agenda-weergave".

## Verify (all in the foreground)

- **`npm test`:** detector OK · 32 cases, test-check-help OK · 99 cases, help search OK · 48 cases, test-blog-i18n OK · 48 cases.
- **`npm run build`:** clean on the first run, with 0 fixes needed.
  - It printed `blog: 28 post(s) · /blog/ index · feed.xml (English) · 5 translation(s) · indexes en, de, nb, uk, sv, nl` and `build OK · 4120 pages · 4090 in hreflang clusters`.
  - The guards for FAQ parity, hreflang, the hero, the translations (11/11b/11c/19) and the store buttons all pass.
  - The "54 warning(s)" lines come from check-content's length ratios in `content/*.json`. They were there before this run, which did not touch those files.
- **Indexes:** the post is on `/blog/` and on `/de/blog/`, `/nb/blog/`, `/uk/blog/`, `/sv/blog/` and `/nl/blog/` (the first translated post, so these five indexes are new). It is one `<item>` in `/blog/feed.xml`, which has no language addresses.
- **Header/footer "Blog" link:** on each translated page it now goes to `/<loc>/blog/`.
- **hreflang:** I counted only the `<link rel="alternate" hreflang>` tags in the `<head>`. Each of the 6 pages has exactly `en de nb uk sv nl x-default`, which is 6 + x-default.
- **Store buttons:** each of the 6 pages has exactly one `post-badges` (2 buttons), at the end of the CTA box, after the feature link.
- **English word count:** I compared the rendered article (body, FAQ and the CTA's two paragraphs) with the draft from the H1 to the end of the CTA. Both are **1325 words** (0 %).
- **Browser at 360 px, light and dark, English and German** (headless Chrome over CDP, transitions off):
  - No sideways scroll (`scrollWidth` 360), and no element wider than the screen.
  - The hero loaded (1200 px). Lists render as lists (the numbered five tests).
  - The CTA box shows its two paragraphs, the "Kalender in daili ansehen →" / "See how Calendar works in daili →" link and the two stacked store buttons inside the box.
  - Dark mode reads fine.
- **Older posts:** the rendered pages show the new last paragraph:
  - `/blog/cozi-30-day-calendar-limit/`: "If the limit has decided it for you, our guide to [choosing a Cozi alternative] lists what to test before you move the whole family."
  - `/blog/how-to-export-cozi-calendar/`: "Still choosing where to go? [What to check in a Cozi alternative] has five tests for the first day."
  - Their `updated` dates and everything else are unchanged.
- **Draft copy:** `claude/blog-drafts/028-cozi-alternative.md` is byte-identical to the draft (`cmp`).
- **No `CHANGELOG.md` line,** because this repo has none.

## Links in the body

- **Internal (4):** `/blog/cozi-30-day-calendar-limit/`, `/blog/free-vs-paid-family-apps/`, `/blog/how-to-export-cozi-calendar/` and `/blog/switch-family-app-without-losing-lists/`. All are English-only posts, so the translations keep the same addresses (the guard checks this).
- **External (2, `rel="noopener"`):** `https://www.cozi.com/faq/` on "Cozi's FAQ" in the first bullet, and `https://www.cozi.com/compare-plans/` on "plan comparison page" in the first sentence of the Gold/Max section.

## Prose changes for valid HTML

None. Markdown to HTML was mechanical: `**…**` became `<strong>`, `-` lists became `<ul>`, the numbered list became `<ol>`, and links became `<a>`. Not published: the H1 (the template renders it), the line "(The store buttons follow this box …)" and the PUBLISHING NOTES.

## Worth knowing (not changed, outside scope)

- The Dutch agent noticed that `content/nl.json` itself contains the forbidden word "gezinsplanning" (around lines 178, 180, 265 and 495). The blog guard checks only blog files and `blog/ui`, so the build does not catch it there. It may be worth its own prompt.

## Help impact

none

## Open items for the owner

- Deploy (`./deploy.sh`) when you want the post live.
- Glance at the translation table above.
