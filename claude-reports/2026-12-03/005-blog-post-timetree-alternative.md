# 005 — Blog post 29: "TimeTree Alternative" (6 languages, store buttons)

**Result:** done · **Commit:** `7c474c49` feat(blog): post 29 — TimeTree alternative (6 languages, store buttons). It has 16 files and is pushed to origin/main (`92a95045..7c474c49`). This report follows in its own `docs(report)` commit. `./deploy.sh` was NOT run, because Ammar deploys.
**Step 0:** nothing to commit. The tree was clean and level with origin/main; no commits were held. `static/assets/img/photos/` (the old untracked pictures) stayed out of every commit.
**Prompt 003 check:** `f04ff2eb docs(report): 003-blog-store-badges` is in `git log`, so the run went ahead.
**Sub-agents:** 5, one per language (de nb uk sv nl), all on claude-opus-5-5. All five finished before the build and the commit. I checked every file on disk afterwards: both files exist per language, the JSON parses with exactly the 6 keys and 4 FAQ items, the tag counts match English (15 `<p>`, 6 `<h2>`, 22 `<li>`, 4 `<a>`), the four link addresses are the English ones, `rel="noopener"` is there, the prices and the 6 dates are all present, and no forbidden word appears.

## The hero

- From `Family Planner/marketing/seo/photos/timetree-alternative.jpg` (1920×1270), made with `cwebp -q 80 -resize 1200 0`.
- `static/assets/img/blog/timetree-alternative.webp`: **46,988 bytes (47 KB)**, measured **1200 × 794** (sips). Mode 644.
- **I looked at it, and the alt text is right.** A man and a woman sit on a pink sofa in a grey living room. She reads a book; he looks at his smartphone. The draft's alt text stays as it is: "A couple sitting on a sofa at home, one reading and one looking at a smartphone".
- It does not look like its neighbour: post 28 is a dark kitchen with a man on the phone.

## The `BLOG_POSTS` entry (appended at the end of the array)

```js
{
  slug: 'timetree-alternative',
  cluster: 'cozi',
  features: ['calendar', 'lists'],
  title: 'TimeTree Alternative: More Than a Shared Family Calendar',
  description: 'Moving on from TimeTree? What its free and Premium plans include, what to check before you switch, and how to keep lists and meals next to the calendar.',
  h1: 'A TimeTree Alternative for Families Who Plan More Than Dates',
  published: '2026-12-07',
  updated: '2026-12-07',
  body: 'timetree-alternative.en.html',
  image: '/assets/img/blog/timetree-alternative.webp',
  imageAlt: 'A couple sitting on a sofa at home, one reading and one looking at a smartphone',
  imageWidth: 1200,
  imageHeight: 794,
  storeBadges: true,
  faq: [ /* the draft's 4 questions and answers, word for word */ ],
  cta: { h2: 'What daili does with this', html: /* the draft's two <p>, word for word */ },
}
```

- `published`/`updated` are the day of the run (2026-12-07), not the draft's 2026-12-04.
- The CTA's html is the two `<p>` only. The build adds "See how Calendar works in daili →" from `features[0]`, and the store buttons after it.

## Per language: title and first sentence (with an English copy)

| Lang | Title | English copy | First sentence of the body | English copy |
|---|---|---|---|---|
| en | TimeTree Alternative: More Than a Shared Family Calendar | — | TimeTree is a shared calendar, and a good one. | — |
| de | TimeTree-Alternative: Mehr als ein gemeinsamer Familienkalender | TimeTree alternative: more than a shared family calendar | TimeTree ist ein gemeinsamer Kalender, und zwar ein guter. | TimeTree is a shared calendar, and a good one at that. |
| nb | Alternativ til TimeTree: Mer enn en felles familiekalender | Alternative to TimeTree: more than a shared family calendar | TimeTree er en felles kalender, og en god en. | TimeTree is a shared calendar, and a good one. |
| uk | Альтернатива TimeTree: більше, ніж спільний родинний календар | TimeTree alternative: more than a shared family calendar | TimeTree — спільний календар, і до того ж хороший. | TimeTree is a shared calendar, and a good one at that. |
| sv | Alternativ till TimeTree: mer än en delad familjekalender | Alternative to TimeTree: more than a shared family calendar | TimeTree är en delad kalender, och en bra sådan. | TimeTree is a shared calendar, and a good one. |
| nl | Alternatief voor TimeTree: meer dan een gedeelde gezinsagenda | Alternative to TimeTree: more than a shared family calendar | TimeTree is een gedeelde agenda, en een goede. | TimeTree is a shared calendar, and a good one. |

**Translation choices to know about** (from the agents' notes; I checked them against the rules):
- **"We make a family planner" (CTA):**
  - de "Familienplaner", as in `content/de.json` and post 28.
  - nb "familiekalender" and sv "familjekalender", as in post 28.
  - nl "gezinsplanner", as in post 28.
  - uk "сімейний органайзер". The root "планувальник" does not appear; "plan the move" became "організуй перехід".
- **Shift plan:** the app's own names (`shiftPlanTitle` in the app's ARB): de "Dienstplan", nb "Vaktplan", uk «Графік змін», sv "Skiftschema", nl "Dienstrooster".
- **Kept exactly:**
  - Prices `4.49 USD`, `44.99 USD`, `€9.99` in every language.
  - The TimeTree quote "no ads" (FAQ 1) stays in English, straight quotes.
  - The spoken phrases ("who is where, and when", "are you working on Saturday?") are translated, in straight quotes.
  - Dates: 3. Dezember 2026 · 3. desember 2026 · 3 грудня 2026 року · 3 december 2026 (sv, nl).
- **Address:** de "du", nb/sv "du", uk "ти", nl "je".
- **daili's "agenda" view:** de "Liste", nl "lijst" and uk "розклад" follow the app/help names for that view. Post 28 kept "Agenda" in German and "порядок денний" in Ukrainian, so the two posts now use different words there. nb and sv kept "agenda", as in post 28.
- **Dutch "dates" in the h1:** "afspraken" (appointments), because "data" also means data in Dutch.
- **Chores in German:** "Hausarbeiten", the same word as post 28.

## Verify (all in the foreground)

- **`npm test`:** detector OK · 32 cases, test-check-help OK · 99 cases, help search OK · 48 cases, test-blog-i18n OK · 48 cases.
- **`npm run build`:** clean on the first run, with 0 fixes needed.
  - It printed `blog: 29 post(s) · /blog/ index · feed.xml (English) · 10 translation(s) · indexes en, de, nb, uk, sv, nl` and `build OK · 4126 pages · 4096 in hreflang clusters`.
  - The guards for FAQ parity, hreflang, the hero, the translations (11/11b/11c/19) and the store buttons all pass.
  - The "54 warning(s)" lines are check-content's length ratios in `content/*.json`. They were there before (same count in run 004); this run did not touch those files.
- **Indexes:** the post is on `/blog/` and on `/de/blog/`, `/nb/blog/`, `/uk/blog/`, `/sv/blog/` and `/nl/blog/`. It is one `<item>` in `/blog/feed.xml` (29 items), and the feed has no language addresses.
- **hreflang:** I counted only the `<link rel="alternate" hreflang>` tags inside `<head>`. Each of the 6 pages has exactly `en de nb uk sv nl x-default`, which is 6 + x-default. Each page has one `<h1>`.
- **Store buttons:** each of the 6 pages has exactly one `post-badges` (2 buttons), the last element of the CTA box, after the feature link.
- **English word count:** the rendered article (h1, body, FAQ and the CTA's h2 + two paragraphs; without byline, "Keep reading", feature link and buttons) against the draft from the H1 to the end of the CTA: **1301 vs 1301 words (0 %)**.
- **Browser at 360 px, light and dark, English and Swedish** (headless Chrome over CDP, transitions off):
  - No sideways scroll (`scrollWidth` 360). The only elements outside the screen are the hidden skip link and the closed language menu, which is normal.
  - The hero loaded (1200×794, shown 324 px wide). Lists render as lists (17 bullet items, 5 numbered).
  - The CTA box shows its two paragraphs, "See how Calendar works in daili →" / "Se Kalender i daili →" and the two stacked store buttons inside the box.
  - Dark mode reads fine (light text on the dark green ground).
- **Older posts:** the rendered pages show the new last paragraph:
  - `/blog/what-to-look-for-family-app/`: "Coming from TimeTree in particular? See [a TimeTree alternative for families who plan more than dates]."
  - `/blog/try-new-family-app-without-annoying-family/`: "Moving from TimeTree? [Our TimeTree alternative guide] covers what to check before the switch."
  - Their `updated` dates and everything else are unchanged (the diff is 2 added lines each).
- **Draft copy:** `claude/blog-drafts/029-timetree-alternative.md` is byte-identical to the draft (`cmp`).
- **No `CHANGELOG.md` line,** because this repo has none.

## Links in the body

- **Internal (3, all live):** `/blog/mixed-iphone-android-family-calendar/`, `/blog/what-to-look-for-family-app/` and `/blog/try-new-family-app-without-annoying-family/`. All are English-only posts, so the translations keep the same addresses (the guard checks this).
- **External (1, `rel="noopener"`):** `https://timetreeapp.com/intl/en/premium` on "Its Premium page", the first words of the second paragraph of the Premium section.

## Prose changes for valid HTML

None. Markdown to HTML was mechanical: `**…**` became `<strong>`, `-` lists became `<ul>`, the numbered list became `<ol>`, links became `<a>`, and the draft's wrapped lines were joined. Not published: the H1 (the template renders it), the line "(The store buttons follow this box …)" and the PUBLISHING NOTES.

## Worth knowing (not changed, outside scope)

- **The shift plan is on the web too.** The English draft says "in the phone app, the shift plan lets you …". The help says otherwise: `help/en/calendar/shift-plan.md` line 26 reads "**Shift plan** is on app.daili.app too." (the German and Dutch agents spotted it; I checked the English file). The translations follow the English, word for word. The sentence is too narrow, not wrong; a small prose fix in all 6 languages would cover it.

## Help impact

none

## Open items for the owner

- Deploy (`./deploy.sh`) when you want the post live.
- Glance at the translation table above.
- Decide whether the shift-plan sentence should also mention the web app (see "Worth knowing").
