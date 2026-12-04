# Blog post 30: "FamilyWall Alternative" — English + 5 translations, store buttons

## Goal

Publish the third of three "alternative" posts (plan `claude-prompts/ALTERNATIVE-PAGES-PLAN.md`,
approved by Ammar 2026-12-03) for families who compare FamilyWall with other apps. The English
draft is final and its facts were checked on FamilyWall's website on 2026-12-03:
`claude-prompts/2026-12-03/drafts/030-familywall-alternative.md`. Publish it in the six blog
languages with the store buttons at the end, and add two links from older posts to it.

## Scope

- In: `blog/familywall-alternative.en.html`, `blog/familywall-alternative.<loc>.html` + `.json`
  for `de nb uk sv nl`, one `BLOG_POSTS` entry in `site.config.mjs`, the hero
  `static/assets/img/blog/familywall-alternative.webp`, one sentence each in
  `blog/free-vs-paid-family-apps.en.html` and `blog/family-organiser-apps-gdpr.en.html`, a copy of
  the draft at `claude/blog-drafts/030-familywall-alternative.md`.
- Out: every other post, `blog/ui/*.json`, `content/*.json`, templates, build code, the legal
  pages. If something there seems to need a change → stop and report.

## Requirements

1. **Follow `claude-prompts/BLOG-POST-TEMPLATE.md`** (read it first) for the body file, the
   `BLOG_POSTS` entry, the FAQ and CTA, and the translations. Posts 28 and 29
   (`cozi-alternative`, `timetree-alternative`, prompts `004` + `005`) are the newest examples of
   the same shape — copy their house style.
2. **The hero.** Ammar saved the Pexels photo
   (https://www.pexels.com/photo/a-father-and-son-entering-their-house-6565077/) as
   `/Users/ammarkhatib/Claude/Projects/Family Planner/marketing/seo/photos/familywall-alternative.jpg`.
   Turn it into `static/assets/img/blog/familywall-alternative.webp`, 1200 px wide, under 150 KB
   (`cwebp`), and LOOK at the result. Measure `imageWidth`/`imageHeight` from the real file. If the
   photo is not what the draft's `imageAlt` says, fix the alt text to describe what is in it and
   say so in the report. **The .jpg is missing → stop and report blocked** (no placeholder).
3. **The English post** = the draft, word for word. Front-matter gives `slug`, `cluster`
   (= `cozi`), `features` (`['family', 'calendar']`), `title`, `description`, `h1`, `image`,
   `imageAlt`. Set `published` and `updated` to the day you run. Add `storeBadges: true`. FAQ = the
   draft's four questions; CTA `h2` + `html` = the draft's "What daili does with this" (the two
   `<p>` only). Do not publish the line "(The store buttons follow this box …)" or the PUBLISHING
   NOTES.
4. **Links in the body** — exactly the draft's "Links" notes: the internal links
   (`/blog/family-organiser-apps-gdpr/`, `/blog/what-to-look-for-family-app/`,
   `/blog/free-vs-paid-family-apps/`, `/privacy.html` — all live) and the two external links to
   `https://www.familywall.com/premium.html` and `https://www.familywall.com/privacy.html`
   (`rel="noopener"`). In translations `/privacy.html` goes to that language's privacy page (the
   template's rule, e.g. `/datenschutz.html` for German).
5. **Translations** into `de nb uk sv nl`, sentence by sentence, nothing added or left out. Keep
   exactly: every date ("3 December 2026", "16 October 2026" in the language's date form), every
   price with its currency (`$44.99`, `$7.99`, `€9.99`), "25 GB", "30-day", the product names
   (FamilyWall, FamilyWall Premium, Standard, Home Hub, Google, Outlook, daili, Daili Plus,
   app.daili.app, app.daili.app/board/pair). Short quotes of FamilyWall's English website
   ("Standard", "With ads") stay in English inside the quotes; the sentence around them is
   translated. Feature names come from `content/<loc>.json` / `content/glossary.md` (the vault, the
   wall screen, the budget). German says "du".
   🔴 Never the words for "family planning"; Ukrainian says "сімейний органайзер".
   🔴 The vault sentence must keep its meaning in every language: documents stay ON THE PHONE,
   offline, never on our servers. The data-location bullet keeps BOTH halves: the app server is in
   Germany, AND push messages go through Google's service outside the EU.
   One sub-agent per language is fine; check every file on disk afterwards.
6. **Two links from older posts** (English only). Add each sentence as a new last `<p>` of the
   body:
   - `blog/free-vs-paid-family-apps.en.html`: `For one concrete example of free and paid side by
     side, see <a href="/blog/familywall-alternative/">our FamilyWall alternative
     comparison</a>.`
   - `blog/family-organiser-apps-gdpr.en.html`: `For how one well-known family app answers the
     data-location question, see <a href="/blog/familywall-alternative/">our FamilyWall
     alternative comparison</a>.`
   Do not change their `updated` date or anything else in them. If
   `family-organiser-apps-gdpr` ends with the "not legal advice" line, put the new sentence
   BEFORE that line, so the line stays last.
7. **The draft copy:** copy `claude-prompts/2026-12-03/drafts/030-familywall-alternative.md` to
   `claude/blog-drafts/030-familywall-alternative.md` unchanged.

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
- Browser at 360 px, light and dark: English and Dutch.
- The two older posts show their new sentence and link.

## Commit & push

- One commit, e.g. `feat(blog): post 30 — FamilyWall alternative (6 languages, store buttons)`;
  body includes `Prompt: claude-prompts/2026-12-03/006-blog-post-familywall-alternative.md`.
- **Push now.** Do NOT run `./deploy.sh` — Ammar deploys.

## Report

`claude-reports/2026-12-03/006-blog-post-familywall-alternative.md` (mkdir -p), in the repo's
usual shape:
- the `BLOG_POSTS` entry; the hero file size and measured width/height (and any alt change);
- a table: per language the `title` and the first sentence of the body, each with an English copy
  next to it, PLUS the vault sentence and the data-location bullet with an English copy (Ammar
  cannot read them all — this is his check);
- the guards passing, the hreflang count, the word-count comparison, the two older-post links;
- anything in the prose you had to change for valid HTML (ideally nothing);
- the sha and the push result. `## Help impact`: none.

🔴 In the report, never put the word "status" and the word "blocked" on one line unless you
really are stuck. The runner reads such a line as a stop.
