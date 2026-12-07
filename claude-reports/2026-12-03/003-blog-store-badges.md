# 003 — Blog: optional App Store + Google Play buttons at the end of a post

**Result:** done · **Commit:** `d93ed40b` feat(blog): optional store buttons at the end of a post. It has 6 files and is pushed to origin/main (`1dd02ec9..d93ed40b`). This report follows in its own `docs(report)` commit. `./deploy.sh` was NOT run, because Ammar deploys.
**Extra commit (outside the prompt's file list):** `261edc23` docs(help): `/chat-off` pending until the chat release help sync. It is pushed in the same push (see "Before the change" below).
**Step 0:** there were no planning docs to commit. `main` was equal to `origin/main`, and no commits were held. `static/assets/img/photos/` (the old untracked pictures) stayed out of every commit.
**Sub-agents:** none.

## Before the change: the build was red, and not because of this prompt

The first `npm run build` (before I changed anything) failed on one line:
`help/routes-allowlist.json:1  app route "/chat-off" has no article`.
App commit `5814eae7` (chat round 2, the parents' switch "May use chat" and the "Chat is off for you" screen) added the route. It is committed in app `main`, and no tag has it (`git tag --contains` is empty, live is `v1.18.0+26`). Using the live tag's `route_names.dart` does not help, because the website already has the nutrition and contacts articles for routes that came after 1.18.0. So the website `main` was red against app `main`.

I fixed it the same way as `fc0fcf63` and the 2026-11-15 legal run: I added `/chat-off` to `"pending"` in `help/routes-allowlist.json`, next to `/chat` and `/chat/:id`, in its own commit (`261edc23`) so it can be reverted alone. The chat release help sync must remove the entry when it writes the article (otherwise `check:help` asks for that).

## What changed (commit `d93ed40b`)

- **`site.config.mjs`**: one line in the doc comment above `BLOG_POSTS`: "`storeBadges: true` (optional, default off) → the App Store + Google Play buttons at the end of the CTA box (for posts aimed at people ready to download)". No post has the field.
- **`build.mjs`**:
  - A check next to the cluster check. If `storeBadges` is set to anything other than `true` (for example `'yes'`, `1` or `false`), the build throws with the post's slug: `BLOG_POSTS '<slug>' has storeBadges "yes"; use storeBadges: true or leave it out`. Tested with `'yes'`: it throws.
  - The post page data has `post.storeBadges = pg.post.storeBadges === true`. It is set from the English entry after the translation's words are spread in, so a translation's `.json` can never turn it on or off. No translation gets a new key.
  - **The template engine: nested `{{? }}` blocks (a decision I made, the prompt did not ask for it).** The engine's conditional was one non-greedy regex, so `{{? a }}…{{/}}` ended at the FIRST `{{/}}`. The store-badge partial has its own `{{? site.iosAvailable }}…{{/}}` blocks, so `{{? post.storeBadges }}` around `{{> storebadges }}` would have closed inside the partial and broken the page. No template nested a conditional before. Now `render()` resolves conditionals innermost first, pass after pass (a block may not contain another `{{?`), until nothing changes. A block that holds no other block matches exactly as before. I chose this over rendering the badges in `build.mjs`, because the prompt wants `{{> storebadges }}` in the template and no copied badge markup. The proof that no other page changed is the whole-`dist/` diff below.
- **`templates/blogpost.html`**: inside `<aside class="post-cta">`, after `{{{ post.featureLink }}}`: `{{? post.storeBadges }}<div class="post-badges">{{> storebadges }}</div>{{/}}`. The tags sit at the line edges, so a post without the flag renders byte for byte as before (no extra blank line).
- **`static/assets/style.css`**: `.help-badges{…}` became `.help-badges,.post-badges{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}`, with a short comment. It is shared, not copied.
- **`tools/check-build.mjs`**: blog section, per-post check 11. For every post page in every language, a post with `storeBadges: true` must have exactly one `class="post-badges"` inside its `<article>`, and a post without it must have none. The error names the file, for example: `blog/<slug>/index.html <slug>: has 0 class="post-badges" in its <article>, expected 1 (storeBadges is true)`.
- **`claude-prompts/BLOG-POST-TEMPLATE.md`**: "The two files", point 2, got the line from requirement 6.

## Where the partial gets `site` and `store` from

From the post page's own render data, so nothing new had to be passed. `build.mjs` builds one `data` object per page and language: `...content[loc]` (that is where `store.appleSmall`, `store.googleSmall` … come from, in the page's language) plus `site` (the store URLs and `iosAvailable` / `iosSoon` from `stores`). The help pages get them the same way. `helparticle.html` uses the same `{{> storebadges }}` and passes nothing extra. The badges keep the partial's `target="_blank" rel="noopener"`. The blog still loads no script, because the buttons are plain links while `stores.ios.available` is true. (If iOS were ever "soon" again, the partial would show its "coming soon" button, as on help pages. That button needs `script.js` for its pop-over, and the blog loads no script. This is not the case today.)

## The diff proof (requirement 7)

I built before the change (after the `/chat-off` fix) and after it, and compared **all of `dist/`** with `diff -r`, not only `dist/blog/` and `dist/*/blog/`, because the engine changed:
- **Only `style.css` changed.** Its hashed name changed (`style.60ef019b.css` → `style.a8251ee6.css`), so the `<link rel="stylesheet">` line differs on all 4109 pages. The CSS diff is just the shared `.help-badges,.post-badges` rule and its comment.
- The only other difference is the `"generated":"2026-12-07T…"` build time in the 25 `dist/help/<loc>.json` files. It changes on every build.
- With those lines left out, the diff has **0 lines**, on blog pages and everywhere else. After the final clean build, `grep -rl post-badges dist` finds 0 pages.

## The local test with one flagged post (flag NOT committed)

- I set `storeBadges: true` on `where-to-store-important-family-documents` and built. `npm run build` was clean, so the guard passes.
- **English only:** no blog post has a translation yet (the build says `0 translation(s)`), so there was no other language to check.
- The markup: `<div class="post-badges">` comes right after the two `post-cta-link` lines, with the App Store link (`https://apps.apple.com/app/id6800427546`) and the Google Play link, both `target="_blank" rel="noopener"`.
- **Look** (headless Chrome over CDP, shots of the CTA box; the fixed header was hidden for the shot):
  - 360 px, light and dark: the two buttons stack (140 + 10 + 146 px is wider than the 288 px inside the box), 18 px under the last link and 23 px above the box's bottom edge, with no sideways scroll. In dark mode the buttons are black with the thin border, as on help pages.
  - 1280 px, light and dark: the two buttons sit side by side, 18 px under the last link and 27 px above the bottom edge.
- **Guard:** I deleted the div by hand in `dist/…/where-to-store-important-family-documents/index.html` and ran `node tools/check-build.mjs`, and it failed with the message above. I also planted a stray `.post-badges` div on `cozi-30-day-calendar-limit` (no flag), and the guard failed with "has 1 … expected 0 (storeBadges is not set)". After a clean build, it passed again.
- Then I removed the flag, rebuilt, and checked: no page has `post-badges`, and the before/after diff is again only style.css (see above).

## Verify (all in the foreground)

- `npm test` → detector OK · 32 cases, test-check-help OK · 99 cases, help search OK · 48 cases, test-blog-i18n OK · 48 cases.
- `npm run build` (final, flag removed) → `build OK · 4109 pages · 4078 in hreflang clusters`, `detector OK · 32 cases · 28 locale(s) built`, `help search OK · 48 cases · 2 built page(s)`.
- No `CHANGELOG.md` line, because this repo has none.

## Help impact

none

## Open items for the owner

- **Deploy:** run `./deploy.sh` when you like. Nothing a reader sees changes until a post gets `storeBadges: true` (prompts 004–006).
- **`/chat-off` in pending:** the chat release help sync writes its article and removes the pending entry (`help/routes-allowlist.json`). Until the entry was there, `npm run build` and `./deploy.sh` were red for every website prompt.

DONE
