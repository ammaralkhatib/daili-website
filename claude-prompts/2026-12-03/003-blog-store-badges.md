# Blog: optional App Store + Google Play buttons at the end of a post

## Goal

Three new "alternative" posts (prompts 004–006, plan `claude-prompts/ALTERNATIVE-PAGES-PLAN.md`)
are for readers who are ready to download. Today a blog post shows the store buttons only inside
the header's "Download" menu. Add an OPTIONAL post field `storeBadges: true`: when it is set, the
post's CTA box ends with the same store buttons the help articles show at their end. Posts
without the field must render exactly as before.

Done = the field exists, is documented, works in every blog language, and changes nothing for the
27 existing posts.

## Scope

- In: `build.mjs` (the post page data), `templates/blogpost.html`, `static/assets/style.css`,
  the `BLOG_POSTS` doc comment in `site.config.mjs`, `tools/check-build.mjs` (one guard),
  `claude-prompts/BLOG-POST-TEMPLATE.md` (one line in "The two files").
- Out: the store-button partial itself (`templates/_storebadges.html`) — reuse it, do not change
  it. No post gets the field in THIS prompt. No text in `content/<loc>.json` or `blog/ui/*.json`.

## Requirements

1. `BLOG_POSTS` entries may carry `storeBadges: true` (boolean, optional, default off). Document it
   in the doc comment above `BLOG_POSTS` in one line: "storeBadges: true → the App Store + Google
   Play buttons at the end of the CTA box (for posts aimed at people ready to download)". Any
   other value than `true` / missing → the build throws with the post's slug (same style as the
   cluster check near `build.mjs:258`).
2. `templates/blogpost.html`: inside `<aside class="post-cta">`, AFTER `{{{ post.featureLink }}}`,
   render `{{> storebadges }}` wrapped in `<div class="post-badges">…</div>` — only when the post
   has `storeBadges: true`. Use the template engine's existing conditional (`{{? … }}` … `{{/}}`,
   as in `layout.html`). The partial reads `site.*` and `store.*`; make sure the post page's
   render context has them in every blog language (they come from the page's own language, like
   on help pages). If the partial cannot see them from the post template, pass them the way
   `helparticle.html` gets them — do not copy the badge markup into the template.
3. The translated pages (`/<loc>/blog/<slug>/`) show the same buttons with that language's small
   words (`store.appleSmall`, `store.googleSmall` …), exactly as the help pages of that language.
   A translation's `.json` gets NO new key — the field lives only on the English `BLOG_POSTS` entry.
4. CSS: `.post-badges` looks like `.help-badges` (`static/assets/style.css:693`: flex, wrap, gap
   10px) with a top margin that fits the CTA box. Share the rule (`.help-badges,.post-badges{…}`)
   rather than copying it. Check light and dark, and 360 px wide.
5. Guard in `tools/check-build.mjs` (in the blog section, next to the other per-post checks): for
   every post page in every language, a post with `storeBadges: true` has exactly one
   `class="post-badges"` inside its `<article>`, and a post without it has none. Name the file in
   the error.
6. `claude-prompts/BLOG-POST-TEMPLATE.md`, section "The two files", point 2: add one line —
   "`storeBadges: true` when the draft's front-matter says so (store buttons at the end of the
   CTA box; prompt `2026-12-03/003`)."
7. Proof that nothing else changed: build once BEFORE your change and once AFTER, and compare
   `dist/blog/` and `dist/*/blog/` (e.g. `diff -r`). With no post carrying the field, the only
   allowed difference is the CSS file (and its cache-busting hash, if the build has one). Then set
   `storeBadges: true` on ONE existing post locally, build, look at it (English, 360 px, light +
   dark), check the guard passes; remove it again and rebuild. Do NOT commit that test flag.

## Constraints

- No locked decision file applies (website only).
- `static/assets/img/photos/` (untracked old pictures) stays out of the commit, as in every run.
- `npm run build` clean (it runs the check-build guards). Run it in the FOREGROUND.
- No new dependency, no script on the blog page (the blog loads no script — the newsletter form
  comment in `blogpost.html` explains why; the store buttons are plain links).
- Keep the store buttons' `target="_blank" rel="noopener"` from the partial.

## Verify

- `npm run build` clean before and after.
- The `diff -r` result from requirement 7 in the report (one line: "only style.css changed" or
  what else, and why).
- The local test with one flagged post: the buttons show at the end of the CTA box in English and
  in one other language where the post exists (if no translated post exists yet, English only and
  say so); the guard fails when you delete the div by hand in `dist` and passes again after a
  clean build.

## Commit & push

- Conventional Commit, e.g. `feat(blog): optional store buttons at the end of a post`; body
  includes `Prompt: claude-prompts/2026-12-03/003-blog-store-badges.md`.
- **Push now.** (A website push does not deploy. Do NOT run `./deploy.sh` — Ammar deploys.)

## Report

- Write `claude-reports/2026-12-03/003-blog-store-badges.md` (mkdir -p the folder), in the repo's
  usual shape (as `claude-reports/2026-12-03/001-open-outlook-two-way-help.md`): what you changed, where the partial gets `site`/`store` from, the diff
  proof, the guard, commit SHA, push result. `## Help impact`: none.
- 🔴 Never put the word "status" and the word "blocked" on one line unless you really are
  blocked — the run script reads such a line as a stop.
