# Blog post 28: "Cozi Alternative" — English + 5 translations, store buttons

## Goal

Publish the first of three "alternative" posts (plan `claude-prompts/ALTERNATIVE-PAGES-PLAN.md`,
approved by Ammar 2026-12-03) for parents who want to leave Cozi and are ready to download an
app. The English draft is final and its facts were checked on Cozi's website on 2026-12-03:
`claude-prompts/2026-12-03/drafts/028-cozi-alternative.md`. Publish it in the six blog languages
with the store buttons at the end (field from prompt `2026-12-03/003`), and add two links from
older posts to it.

## Scope

- In: `blog/cozi-alternative.en.html`, `blog/cozi-alternative.<loc>.html` + `.json` for
  `de nb uk sv nl`, one `BLOG_POSTS` entry in `site.config.mjs`, the hero
  `static/assets/img/blog/cozi-alternative.webp`, one sentence each in
  `blog/cozi-30-day-calendar-limit.en.html` and `blog/how-to-export-cozi-calendar.en.html`,
  a copy of the draft at `claude/blog-drafts/028-cozi-alternative.md`.
- Out: every other post, `blog/ui/*.json`, `content/*.json`, templates, build code. If something
  there seems to need a change → stop and report.

## Requirements

1. **Follow `claude-prompts/BLOG-POST-TEMPLATE.md`** (the standing recipe — read it first) for the
   body file, the `BLOG_POSTS` entry, the FAQ and CTA, and the translations.
2. **The hero.** Ammar saved the Pexels photo
   (https://www.pexels.com/photo/a-man-on-a-phone-call-taking-notes-while-working-from-home-5725569/)
   as `/Users/ammarkhatib/Claude/Projects/Family Planner/marketing/seo/photos/cozi-alternative.jpg`.
   Turn it into `static/assets/img/blog/cozi-alternative.webp`, 1200 px wide, under 150 KB
   (`cwebp`), and LOOK at the result. Measure `imageWidth`/`imageHeight` from the real file. If the
   photo is not what the draft's `imageAlt` says, fix the alt text to describe what is in it and
   say so in the report. **The .jpg is missing → stop and report blocked** (no placeholder).
3. **The English post** = the draft, word for word (markdown → HTML is mechanical; "Never edit
   the prose"). The draft's front-matter gives `slug`, `cluster` (= `cozi`), `features`
   (`['calendar', 'lists']`), `title`, `description`, `h1`, `image`, `imageAlt`. Set
   `published` and `updated` to the day you run. Add `storeBadges: true`. FAQ = the draft's four
   questions; CTA `h2` + `html` = the draft's "What daili does with this" (the two `<p>` only).
   Do not publish the line "(The store buttons follow this box …)" or the PUBLISHING NOTES.
4. **Links in the body** — exactly the draft's "Links" notes: the four internal links (all live)
   and the two external links to `https://www.cozi.com/faq/` and
   `https://www.cozi.com/compare-plans/` (`rel="noopener"`). Lists stay lists (`<ul>`, `<ol>`).
5. **Translations** into `de nb uk sv nl` (BLOG-POST-TEMPLATE "Translations"): sentence by
   sentence, nothing added or left out. Keep these exactly: every date ("3 December 2026" in the
   language's date form), every price with its currency (`$39`, `$79`, `€9.99`), the product names
   (Cozi, Cozi Gold, Cozi Max, Google, daili, Daili Plus, app.daili.app), and the "Cozi URL" name.
   A short quote of Cozi's English website ("supported by ads and sponsors", "unlimited future
   calendar access") stays in English inside the quotes; the sentence around it is translated.
   Feature names come from `content/<loc>.json` / `content/glossary.md`. German says "du".
   🔴 Never the words for "family planning" (see the template); Ukrainian says "сімейний
   органайзер". One sub-agent per language is fine; check every file on disk afterwards.
6. **This is the FIRST translated post on the site.** The build will create `/de/blog/`,
   `/nb/blog/`, `/uk/blog/`, `/sv/blog/`, `/nl/blog/` and switch those languages' header/footer
   "Blog" link to them. That is expected — check that each index lists this post.
7. **Two links from older posts** (English only; they have no translations). Add each sentence as
   a new last `<p>` of the body:
   - `blog/cozi-30-day-calendar-limit.en.html`: `If the limit has decided it for you, our guide to
     <a href="/blog/cozi-alternative/">choosing a Cozi alternative</a> lists what to test before
     you move the whole family.`
   - `blog/how-to-export-cozi-calendar.en.html`: `Still choosing where to go? <a
     href="/blog/cozi-alternative/">What to check in a Cozi alternative</a> has five tests for the
     first day.`
   Do not change their `updated` date or anything else in them.
8. **The draft copy:** copy `claude-prompts/2026-12-03/drafts/028-cozi-alternative.md` to
   `claude/blog-drafts/028-cozi-alternative.md` unchanged (the house record of drafts).

## Constraints

- No locked decision file applies (website only).
- `static/assets/img/photos/` (untracked old pictures) stays out of the commit, as in every run.
- `npm run build` clean, in the FOREGROUND (its guards check FAQ parity, hreflang, the hero, the
  translations and — since `003` — the store buttons). If it fails, fix the named file (never a
  guard) and run it again, at most 2 times.
- If prompt `2026-12-03/003` is not in `git log` (no `storeBadges` field in the build), stop and
  report blocked.

## Verify

- `npm run build` clean.
- The post is on `/blog/`, in `/blog/feed.xml` (English only), and on each `/<loc>/blog/`.
- In `<head>`: exactly 6 hreflang + x-default on all 6 pages of the post (do NOT count with
  `grep -c hreflang` on the whole file — the language picker and nav carry hreflang too).
- Each of the 6 pages has the store buttons at the end of the CTA box (one `post-badges`).
- English word count of the rendered article vs the draft: within ~2 %.
- Browser at 360 px, light and dark: English and German.
- The two older posts show their new sentence and link.

## Commit & push

- One commit, e.g. `feat(blog): post 28 — Cozi alternative (6 languages, store buttons)`; body
  includes `Prompt: claude-prompts/2026-12-03/004-blog-post-cozi-alternative.md`.
- **Push now.** Do NOT run `./deploy.sh` — Ammar deploys.

## Report

`claude-reports/2026-12-03/004-blog-post-cozi-alternative.md` (mkdir -p), in the repo's usual
shape:
- the `BLOG_POSTS` entry; the hero file size and measured width/height (and any alt change);
- a table: per language the `title` and the first sentence of the body, each with an English copy
  next to it (Ammar cannot read them all — this is his check);
- the guards passing, the hreflang count, the word-count comparison, the two older-post links;
- anything in the prose you had to change for valid HTML (ideally nothing);
- the sha and the push result. `## Help impact`: none.

🔴 In the report, never put the word "status" and the word "blocked" on one line unless you
really are stuck. The runner reads such a line as a stop.
