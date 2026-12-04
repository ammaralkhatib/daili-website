# Blog post 29: "TimeTree Alternative" — English + 5 translations, store buttons

## Goal

Publish the second of three "alternative" posts (plan `claude-prompts/ALTERNATIVE-PAGES-PLAN.md`,
approved by Ammar 2026-12-03) for families who want to move on from TimeTree. The English draft
is final and its facts were checked on TimeTree's website on 2026-12-03:
`claude-prompts/2026-12-03/drafts/029-timetree-alternative.md`. Publish it in the six blog
languages with the store buttons at the end, and add two links from older posts to it.

## Scope

- In: `blog/timetree-alternative.en.html`, `blog/timetree-alternative.<loc>.html` + `.json` for
  `de nb uk sv nl`, one `BLOG_POSTS` entry in `site.config.mjs`, the hero
  `static/assets/img/blog/timetree-alternative.webp`, one sentence each in
  `blog/what-to-look-for-family-app.en.html` and
  `blog/try-new-family-app-without-annoying-family.en.html`, a copy of the draft at
  `claude/blog-drafts/029-timetree-alternative.md`.
- Out: every other post, `blog/ui/*.json`, `content/*.json`, templates, build code. If something
  there seems to need a change → stop and report.

## Requirements

1. **Follow `claude-prompts/BLOG-POST-TEMPLATE.md`** (read it first) for the body file, the
   `BLOG_POSTS` entry, the FAQ and CTA, and the translations. Post 28 (`cozi-alternative`, prompt
   `004`) is the newest example of the same shape — copy its house style.
2. **The hero.** Ammar saved the Pexels photo
   (https://www.pexels.com/photo/a-happy-couple-sitting-on-a-couch-5390096/) as
   `/Users/ammarkhatib/Claude/Projects/Family Planner/marketing/seo/photos/timetree-alternative.jpg`.
   Turn it into `static/assets/img/blog/timetree-alternative.webp`, 1200 px wide, under 150 KB
   (`cwebp`), and LOOK at the result. Measure `imageWidth`/`imageHeight` from the real file. If the
   photo is not what the draft's `imageAlt` says, fix the alt text to describe what is in it and
   say so in the report. **The .jpg is missing → stop and report blocked** (no placeholder).
3. **The English post** = the draft, word for word. Front-matter gives `slug`, `cluster`
   (= `cozi`), `features` (`['calendar', 'lists']`), `title`, `description`, `h1`, `image`,
   `imageAlt`. Set `published` and `updated` to the day you run. Add `storeBadges: true`. FAQ = the
   draft's four questions; CTA `h2` + `html` = the draft's "What daili does with this" (the two
   `<p>` only). Do not publish the line "(The store buttons follow this box …)" or the PUBLISHING
   NOTES.
4. **Links in the body** — exactly the draft's "Links" notes: the three internal links (all live)
   and the one external link to `https://timetreeapp.com/intl/en/premium` (`rel="noopener"`).
5. **Translations** into `de nb uk sv nl`, sentence by sentence, nothing added or left out. Keep
   exactly: every date ("3 December 2026" in the language's date form), every price with its
   currency (`4.49 USD`, `44.99 USD`, `€9.99`), the product names (TimeTree, TimeTree Premium,
   Google, daili, Daili Plus, app.daili.app). A short quote of TimeTree's English website ("no
   ads") stays in English inside the quotes; the sentence around it is translated. Feature names
   come from `content/<loc>.json` / `content/glossary.md` (the shift plan too). German says "du".
   🔴 Never the words for "family planning"; Ukrainian says "сімейний органайзер". One sub-agent
   per language is fine; check every file on disk afterwards.
6. **Two links from older posts** (English only). Add each sentence as a new last `<p>` of the
   body:
   - `blog/what-to-look-for-family-app.en.html`: `Coming from TimeTree in particular? See <a
     href="/blog/timetree-alternative/">a TimeTree alternative for families who plan more than
     dates</a>.`
   - `blog/try-new-family-app-without-annoying-family.en.html`: `Moving from TimeTree? <a
     href="/blog/timetree-alternative/">Our TimeTree alternative guide</a> covers what to check
     before the switch.`
   Do not change their `updated` date or anything else in them.
7. **The draft copy:** copy `claude-prompts/2026-12-03/drafts/029-timetree-alternative.md` to
   `claude/blog-drafts/029-timetree-alternative.md` unchanged.

## Constraints

- No locked decision file applies (website only).
- `static/assets/img/photos/` (untracked old pictures) stays out of the commit, as in every run.
- `npm run build` clean, in the FOREGROUND. If it fails, fix the named file (never a guard) and
  run it again, at most 2 times.
- If prompt `2026-12-03/003` is not in `git log`, stop and report blocked.

## Verify

- `npm run build` clean.
- The post is on `/blog/`, in `/blog/feed.xml` (English only), and on each `/<loc>/blog/`.
- In `<head>`: exactly 6 hreflang + x-default on all 6 pages of the post (do NOT count with
  `grep -c hreflang` on the whole file).
- Each of the 6 pages has the store buttons at the end of the CTA box (one `post-badges`).
- English word count of the rendered article vs the draft: within ~2 %.
- Browser at 360 px, light and dark: English and Swedish.
- The two older posts show their new sentence and link.

## Commit & push

- One commit, e.g. `feat(blog): post 29 — TimeTree alternative (6 languages, store buttons)`;
  body includes `Prompt: claude-prompts/2026-12-03/005-blog-post-timetree-alternative.md`.
- **Push now.** Do NOT run `./deploy.sh` — Ammar deploys.

## Report

`claude-reports/2026-12-03/005-blog-post-timetree-alternative.md` (mkdir -p), in the repo's usual
shape:
- the `BLOG_POSTS` entry; the hero file size and measured width/height (and any alt change);
- a table: per language the `title` and the first sentence of the body, each with an English copy
  next to it (Ammar cannot read them all — this is his check);
- the guards passing, the hreflang count, the word-count comparison, the two older-post links;
- anything in the prose you had to change for valid HTML (ideally nothing);
- the sha and the push result. `## Help impact`: none.

🔴 In the report, never put the word "status" and the word "blocked" on one line unless you
really are stuck. The runner reads such a line as a stop.
