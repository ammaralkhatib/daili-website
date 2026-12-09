# Report 005 — No "gezinsplanning" on the Dutch site + the build checks content files for forbidden words (#694)

Prompt: `claude-prompts/2026-12-09/005-nl-forbidden-word-content-guard.md`
Commit: see the last line (code + report in one commit), pushed to origin/main. Not deployed (`./deploy.sh` is Ammar's step).

Run result: done. Build and tests green.

Step 0: the only pending planning doc was this prompt file. I committed and pushed it as `78c64cf8` (`docs(plan): sync planning docs`); no commits were being held. `static/assets/img/photos/` (old, untracked, another lane) stays untouched and uncommitted.

Sub-agents: none used.

## Dutch text (old → new)

All three hits were in `content/nl.json`. Each one stands for the English "the family plan". The Dutch site already says "gezinsagenda" for the same thing ("staan naast de gezinsagenda" in `faq.items[10].a`), so all three now say "gezinsagenda". The meaning is the same.

- `home.calendars.s`
  - old: "Te zien naast de gezinsplanning"
  - new: "Te zien naast de gezinsagenda"
- `home.screens.sub`
  - old: "Een blik op je pols, je beginscherm of de keukenmuur. Dezelfde gezinsplanning, overal."
  - new: "Een blik op je pols, je beginscherm of de keukenmuur. Dezelfde gezinsagenda, overal."
- `features.pages.calendar.lead`
  - old: "… je Google-, Outlook- of Apple-agenda naast de gezinsplanning, in twee richtingen gesynchroniseerd."
  - new: "… je Google-, Outlook- of Apple-agenda naast de gezinsagenda, in twee richtingen gesynchroniseerd."

## Where the guard lives

- `tools/blog-i18n.mjs`: new `contentForbiddenProblems({ root })`, next to `forbiddenHits`. It reuses `FORBIDDEN_BLOG_WORDS` and `forbiddenHits`; the word list is not copied. For every `content/<loc>.json` it checks the words of `<loc>` + `en`, any case, also inside longer words. A locale with no list (zh-Hans, zh-Hant, hi, ru, ar, …) gets only the English words. Message: `content/<loc>.json: holds the forbidden word "<w>" — it means contraception`.
- `tools/check-content.mjs` calls it, so a hit fails `npm run build` (check-content is the first step). I planted "Gezinsplanning" in `nl.json` to check: check-content printed the line above and exited 1. Then I restored the file.
- One decision: keys that start with `@` are skipped. These are English notes for translators and never show on the site. `content/en.json` has the note "no 'family planning' wording" in `@features.description`. Without the skip, the guard would fail on its own rule. I did not change that note ("change no other text").

## Other hits

None. All 28 `content/*.json` files are clean apart from the `@` note above (not site text).

## Test

`tools/test-blog-i18n.mjs` has 5 new cases, run by `npm test` and the build:
- a clean folder passes, including the `@` note;
- "GEZINSPLANNING" in `nl.json` is caught;
- "Family planning" in `zh-Hans.json` (a locale with no list) is caught;
- "family planning" in `en.json` outside the notes is caught;
- the real `content/` folder is clean.

## Verify

- `npm test`: passes. test-blog-i18n OK · 53 cases (was 48).
- `npm run build`: `build OK · 4157 pages`. `content OK · 28 locale(s) · 528 keys each`.
- `grep -ri "gezinsplanning" content/` finds nothing.
- Changelog: this repo has no `CHANGELOG.md` (`changelog/` belongs to the release lane), so there is no changelog line.

## Help impact

none

## Commit

`fix(nl): no "gezinsplanning" on the Dutch site + the build checks content files for forbidden words (#694)`. Push result: see the last line of Ammar's chat summary / `git log origin/main`.
