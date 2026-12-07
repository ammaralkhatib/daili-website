# 004 — Blog post 28: "Cozi Alternative" (6 languages, store buttons)

**Status: blocked** — the hero photo is missing. Nothing was changed, nothing was committed except this report.

**Step 0:** there were no planning docs to commit. `main` was equal to `origin/main` (no held commits); the prompt files of 2026-12-03 were already committed. `static/assets/img/photos/` (the old untracked pictures) stayed out of the commit.
**Check for prompt 003:** passed. `d93ed40b` (store buttons) is in `git log`, and `build.mjs` knows `storeBadges`.
**Sub-agents:** none were started (I stopped before the translation step).

## Why I stopped

Requirement 2 says: "The .jpg is missing → stop and report blocked (no placeholder)."

- `/Users/ammarkhatib/Claude/Projects/Family Planner/marketing/seo/photos/` exists but is **empty**. `cozi-alternative.jpg` is not there.
- `static/assets/img/blog/cozi-alternative.webp` does not exist either.
- I also searched `Family Planner/`, `~/Downloads`, `~/Desktop` and `~/Pictures` for `*cozi-alternative*` and `*5725569*` (the Pexels photo id). There was no match.

The build guard needs the hero file for every post, so I could not publish the post without it, and the prompt does not allow a placeholder.

## What Ammar needs to do

1. Download the Pexels photo:
   https://www.pexels.com/photo/a-man-on-a-phone-call-taking-notes-while-working-from-home-5725569/
2. Save it as `/Users/ammarkhatib/Claude/Projects/Family Planner/marketing/seo/photos/cozi-alternative.jpg`.
3. Run prompt 004 again. Nothing from this run needs to be undone.

**Heads-up for 005 and 006:** they read their photos from the same empty folder, so they will stop the same way. Save these two as well before you run them:
- 005 → `timetree-alternative.jpg` from https://www.pexels.com/photo/a-happy-couple-sitting-on-a-couch-5390096/
- 006 → `familywall-alternative.jpg` from https://www.pexels.com/photo/a-father-and-son-entering-their-house-6565077/

## What was not done (all of the prompt)

No body files, no `BLOG_POSTS` entry, no hero, no translations, no links from the two older posts, no draft copy in `claude/blog-drafts/`. I did not run `npm run build`, because no file changed.

## Commit

Only this report: `docs(report): 004-blog-post-cozi-alternative (stopped: hero missing)`, pushed to origin/main. The sha is in `git log`. `./deploy.sh` was NOT run.

## Help impact

none
