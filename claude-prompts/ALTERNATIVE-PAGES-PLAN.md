# Alternative pages on daili.app (plan v1.0 ✅ APPROVED by Ammar 2026-12-03)

## State — next chat starts here (written 2026-12-03, end of the Design + Prompts chat 31.1)

0. **Main chat:** 31 · daili.app website: more traffic, more app downloads · last sub chat 31.1.
1. **Next:** Verify chat (31.2) — after Ammar's run `2026-12-03-alternative-pages.run` says ALL DONE:
   read reports `claude-reports/2026-12-03/003`–`006` + `git show` each (WORKFLOW-VERIFY.md), check
   the per-language table, the store buttons in all 6 languages, the 6 older-post links; then the
   commits into `Family Planner/marketing/seo/actions.md`, the list (#569), the deploy command.
2. **Done and proven:** nothing is built. Written (doc files, not committed — see 5): this plan,
   drafts `claude-prompts/2026-12-03/drafts/028`–`030`, prompts `2026-12-03/003`–`006`, run file
   `Family Planner/runs/2026-12-03-alternative-pages.run` (dry test OK 2026-12-03, with a scratch
   lock folder because the all-open run holds the real website lock), 3 entries in `actions.md`.
3. **Not done / not checked:** the run · the 3 photos (Ammar saves them) · the deploy. Each
   draft's other-app facts were opened on that app's site on 2026-12-03 (lists at the end of each
   draft). TimeTree's help center gave 403 — the TimeTree post only says "not on the pages we read".
4. **Ammar's decisions and permissions:** table "Decisions" (rows 0–5, all 2026-12-03, Approve
   2026-12-03). No new permission.
5. **Running or uncommitted now:** run `2026-12-03-all-open.run` is RUNNING (all 4 queues; website
   waits for `2026-11-26/003-contacts-help-privacy`). This run's first line waits for that report,
   and a second website queue cannot start while that one holds the lock → start AFTER the
   all-open website queue is done. All files of 2 are uncommitted in `daili-website` — the
   executor commits them at its start (docs step). Run command handed to Ammar: see 1.
6. **Open questions for Ammar:** none.
7. **Traps found:** (a) 🔴 website `main` already holds the web-Plus help + legal (`55aad026`,
   #558) — `./deploy.sh` only after Ammar's Stripe test purchase, else it shows "buy Plus on the
   web" too early. (b) post 28 is the site's FIRST translated post: `/de/blog/` … appear, header
   "Blog" link changes (expected). (c) the planning hook blocks `claude/blog-drafts/` → drafts sit
   in `claude-prompts/2026-12-03/drafts/`, the executor copies them over. (d) `daili-facts.md` +
   `daili-seo/rules.md` still say Outlook is not there; it is live (website `359f114a`) — list item.
8. **Read first:** this file · the 4 prompts `claude-prompts/2026-12-03/003`–`006` · drafts
   `claude-prompts/2026-12-03/drafts/` · `claude-prompts/BLOG-POST-TEMPLATE.md` · list #569.

---

Owner: Ammar. Written by Planning Claude (sub chat 31.1, 2026-12-03).

## In short (for Ammar)

- What: a few new pages on daili.app for people who want to leave another family app (Cozi, TimeTree, FamilyWall).
- You get: pages for people who are ready to download — with the App Store and Google Play buttons on them.
- You must do: save 3 photos · start one run (after the all-open run) · `./deploy.sh` after your Stripe test · ask Google to read the 3 new pages.
- New permission: none.
- Needs design: no (the blog look is used; the store buttons are the same as on the help pages).
- Size: 1 run (4 prompts in the website repo) · this chat + 1 Verify chat.

## Why

Google Search Console (folder 2026-11-30, window 2026-10-31 → 2026-11-27, `daili-seo.sh`): non-brand
searches give 2,541 views and only 9 clicks; brand searches give 98 clicks. The site has 27 English
blog posts, but no page for people who compare apps or want to switch — and those are the people
closest to a download. Ammar picked "Alternative pages" on 2026-12-03.

## Goals

1. New pages exist on daili.app, each for one search like "Cozi alternative".
2. Each page says honestly what the other app does (checked on its own website, date in the text)
   and what Daili does (from `daili-facts.md` + help source).
3. Each page has the App Store + Google Play buttons and links to the fitting older posts; older
   posts link to the new pages.
4. Each page has its entry in `Family Planner/marketing/seo/actions.md` with the numbers before.

## Not goals

- No paid ads, no outreach (that is skill `daili-outreach`).
- No change of the home page or the feature pages.
- No new language for the blog (the six blog languages stay).

## Anti-goals

- A page that runs down another app, or says something about it that we did not check today.
- Star ratings, "best app" badges, made-up reviews or user quotes.
- A page that only repeats search words (rules.md: "written for parents, not for Google").

## Decisions (Ammar — his pick in quotes)

| # | Question | His pick | What it means |
|---|---|---|---|
| 0 | Which website task first? (main chat 31) | "Alternative pages" (2026-12-03) | This plan. |
| 1 | Which pages first? | "Cozi, TimeTree, FamilyWall (Recommended)" (2026-12-03) | 3 pages: Cozi alternative, TimeTree alternative, FamilyWall alternative. "Best family calendar app" not now. |
| 2 | Which shape? | "Blog post + store buttons (Recommended)" (2026-12-03) | Approach A: blog template + the existing store-button block at the end. No Design session. |
| 3 | Which languages? | "All 6 blog languages" (2026-12-03) — not the recommendation (EN + DE) | en, de, nb, uk, sv, nl — as the blog rule says. The report shows title + first sentence per language with an English copy. |
| 4 | May the title name the other app? | "Yes, these 3 pages only (Recommended)" (2026-12-03) | Exception to SEO rule 9 for these 3 pages only. Every claim about the other app checked on its own site, with the date. |
| 5 | "Alternative" or "vs" in the title? | "\"Cozi alternative\" (Recommended)" (2026-12-03) | Titles say "<App> alternative", not "Daili vs <App>". |

## Approaches looked at

| | What | Good | Bad |
|---|---|---|---|
| **A (picked)** | Blog posts (the blog template) + a store-button block at the end of these posts (the same block as at the end of every help page) | No Design session · translations, FAQ data, hreflang all work already · one run | Looks like a blog post, not like a "product page" |
| B | A new page kind "compare" with a side-by-side table (`/compare/cozi/`) | Looks like a buyer page | Needs a Design session + new template + new build code + its own translation path → 2–3 times the work |
| C | Plain blog posts, no store buttons | Smallest | The reader must find the "Download" menu in the header — the weak point today |

## Design

1. **Pages (picked):** "Cozi alternative", "TimeTree alternative", "FamilyWall alternative".
   "Best family calendar app" LATER: the old blog plan
   (`claude/blog-seo-plan-2026-09.md` part 1) found it held by 10–15 big app blogs; a young site
   cannot enter that pile.
2. **Shape:** blog posts in `BLOG_POSTS`, a new cluster `switch` (or the existing cluster `cozi`).
   1,200–1,800 words, FAQ 3–5, one Pexels photo each.
3. **Store buttons:** a new field on a post (e.g. `storeBadges: true`) → the build puts the
   existing `{{> storebadges }}` partial into the post's CTA box, styled like `.help-badges`.
4. **Links:** each new page → 2–4 older posts (`how-to-export-cozi-calendar`,
   `cozi-30-day-calendar-limit`, `cozi-free-plan-what-you-get`, `free-vs-paid-family-apps`,
   `switch-family-app-without-losing-lists`, `try-new-family-app-without-annoying-family`);
   2 older posts → each new page.
5. **Languages (picked):** all six blog languages — en, de, nb, uk, sv, nl.
6. **Drafts:** Planning Claude writes the English drafts in `claude/blog-drafts/NNN-<slug>.md`
   and checks every claim about the other app on its own website on the day of writing.

## The checks

| Check | Answer |
|---|---|
| Needs design (a screen, a page, a picture)? → handover + Design-session card | No: blog look + the existing store-button block (Ammar picked A). |
| A new permission, or a new way for Claude to reach the live server? | No. Public web pages are read; nothing on the server. |
| Touches users' private data or the legal texts? | No. |
| Touches both repos, the web app or the website? | Website only (`daili-website`). |
| Free or Plus? | Text says Daili is free, Plus = €9.99 a year per family (daili-facts.md). Web purchase (#558) is NOT live — do not mention it. |
| Does a locked decision in `CLAUDE.md` §3 speak about it? | No decision file; the SEO rules (`daili-seo/rules.md`) and `daili-facts.md` hold. |
| Help article needed (new or changed)? | No. |
| Anything the stores must review (new right, new data use, new purchase)? | No. |
| Ammar's own steps (a key, prod `.env`, `deploy.sh`, a store or other console)? | Save the photos, start the run, `./deploy.sh` in `daili-website`, Search Console "Request indexing". |

## Permissions it needs

none

## Facts

**Checked (2026-12-03):**
- 27 English posts in `BLOG_POSTS`, four in cluster `cozi` — `site.config.mjs` lines 437, 922, 957, 992, 1027.
- Blog languages `['en','de','nb','uk','sv','nl']` — `site.config.mjs:1293`; a translation is
  per post and per language file (`tools/blog-i18n.mjs`).
- Blog posts show the store buttons only inside the header "Download" menu; help articles have
  a `.help-badges` block at the end — `templates/blogpost.html`, `templates/helparticle.html:29-31`,
  `templates/layout.html:46`, and `curl` of the live export post (2 `store-badge` = the header menu).
- Numbers, folder 2026-11-30: non-brand 2,541 views / 9 clicks; `/blog/how-to-export-cozi-calendar/`
  205 views, 0 clicks, position 7.4; the other three Cozi-cluster posts 1–11 views — `daili-seo.sh`.
- No search in the saved data holds "cozi", "timetree", "familywall", "alternative" or "best
  family" — `daili-seo.sh report --limit 700 | grep` (empty).
- SEO rule 9: no other product's name as a search word in a title or description, except a post
  about leaving that product — `daili-seo/rules.md`.

**Not checked / not proven:**
- How many people search these words — we have no numbers (Astro was not reachable today; Search
  Console shows only searches where daili.app was already shown). These pages are a bet.
- Every claim about Cozi, TimeTree, FamilyWall WAS opened on their own websites on 2026-12-03
  (web-fetch, URLs in each draft's "Facts checked"). TimeTree's help center (403) and
  FamilyWall's Outlook article were not read — the posts do not rely on them.
- The 3 Pexels photo pages were opened (landscape, 3:2), but nobody has looked at the pixels yet:
  the executor looks at each webp and fixes the alt text if needed.

**Planning Claude's picks (chat 31.1) — Ammar may change them:**
- All three posts in the existing cluster `cozi` (only "Keep reading" uses it; no build change).
- 4 prompts: `003` the store-button field, `004`–`006` one post each (isolates a failure).
- Older posts that link in: 30-day-limit + export → Cozi · what-to-look-for + try-new-app →
  TimeTree · free-vs-paid + GDPR → FamilyWall.
- Photos: Pexels 5725569 (Cozi), 5390096 (TimeTree), 6565077 (FamilyWall).

## Traps

- **Rule 9** (another app's name in a title): alternative pages need it — this is the exception
  "a post about leaving that product". Ammar confirms (question 4).
- **Comparing with a named app** is allowed in the EU when it is true, checkable and fair (no
  running down). The "checked on <date>" rule and "say also what is good for the other app"
  keep us there. No lawyer (memory: research first).
- **Web subscription (#558)** is not live yet: the pages must not say "buy Plus on the web".
- **A run is going now** (web subscription, 2026-12-03) — the website queue must be free before
  this run starts; the run file handles it.
- **"Family planning"** words are forbidden in every language (rules.md).

## Chats, runs and Ammar's own steps

| Chat | What | Who |
|---|---|---|
| 31.1 Design + Prompts ✅ | the questions, "Approve", the drafts with checked facts, prompts `003`–`006`, the run file (dry OK) | Planning Claude + Ammar |
| — | save the 3 photos → start the run after the all-open website queue → wait for ALL DONE → (Verify) → `./deploy.sh` after the Stripe test → Search Console "Request indexing" ×3 | Ammar |
| 31.2 Verify | reports + `git show`, the live pages, `actions.md` commits, the list | Planning Claude |

## Open questions (for Ammar, one per message)

none — all five answered, see "Decisions".
