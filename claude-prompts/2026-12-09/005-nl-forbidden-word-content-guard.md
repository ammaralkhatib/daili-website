# Dutch site text: remove the forbidden word "gezinsplanning" + let the build catch it in content files

Standard lane. Release 1.19.0, pre-check section B (Ammar 2026-12-09: "All small fixes"). List item #694.

## Goal

`content/nl.json` uses "gezinsplanning" (around line 495: "… naast de gezinsplanning, in twee richtingen …").
In Dutch it means family planning in the sense of contraception — the site never uses it (the blog guard
`FORBIDDEN_BLOG_WORDS` in `tools/blog-i18n.mjs` already forbids it, but only checks blog files). Reword it like
the rest of the Dutch site, and make the build fail if a forbidden word comes back in any `content/*.json`.

## Scope

- In: `content/nl.json`, the build check that fits best (`tools/check-content.mjs`, or `tools/blog-i18n.mjs` if
  the guard belongs there — reuse `FORBIDDEN_BLOG_WORDS` / `forbiddenHits`, do not copy the word list), its test
  (`tools/test-blog-i18n.mjs` or a small new test run by `npm test`).
- Out: help files, legal files, blog posts, `site.config.mjs`, deploy.

## Requirements

1. Find EVERY "gezinsplanning" (any case, also inside longer words) in `content/nl.json` and reword each one the
   way the rest of the Dutch site says it (look how `content/nl.json` names Daili's family calendar / planner
   elsewhere, e.g. "gezinsagenda" or "gezinsplanner", and use the same word). Meaning unchanged.
2. Extend the guard: for each `content/<loc>.json`, check the forbidden words of that locale + `en` (same rule as
   the blog: `forbiddenHits(text, [loc, 'en'])`); a hit fails `npm run build` with a clear line
   `content/<loc>.json: holds the forbidden word "<w>" — it means contraception`. Mind the locale names in
   `content/` (`zh-Hans`, `zh-Hant`, `hi`, `ru`, `ar` exist there) — a locale with no list simply has no words.
3. If the new guard finds other hits in other `content/*.json` files, fix them the same way and list them in the
   report.
4. A test that the guard catches a forbidden word in a content file and passes on a clean one.

## Constraints

- No new dependency. Change no other text.
- Trap for the report: never write a line that holds the word "status" and the word "blocked" unless the run
  really is blocked.
- Every sub-agent you start MUST use model `claude-opus-5-5`.

## Verify

- `npm run build` passes (`build OK`); `npm test` passes.
- `grep -ri "gezinsplanning" content/` finds nothing.

## Commit & push

- `fix(nl): no "gezinsplanning" on the Dutch site + the build checks content files for forbidden words (#694)`;
  body includes `Prompt: claude-prompts/2026-12-09/005-nl-forbidden-word-content-guard.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report

- `claude-reports/2026-12-09/005-nl-forbidden-word-content-guard.md` (mkdir -p; file-write tool, never a heredoc;
  `wc -c` non-zero). Short.
- Record: each old → new Dutch sentence; where the guard lives; other hits found (or none); build + test result;
  SHA; push result.
- `## Help impact`: none.
