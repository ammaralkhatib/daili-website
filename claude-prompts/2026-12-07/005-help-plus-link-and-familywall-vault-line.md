# Help "Daili Plus" says a web purchase shows "Link" (#605) + FamilyWall blog line: shared vault folders (#586)

## Goal
Two small, independent text fixes (batch lane):
- **A (#605)** — The help article `account-plus` says "Stripe takes the payment". It does not say that the
  checkout, the receipt e-mail and the card statement show the name **Link** (a Stripe brand). A buyer might
  not recognise the charge. Done = the article says it in one short line, in all 25 help languages.
- **B (#586, the last part)** — Website run `2026-12-06/002` fixed the vault lines in help and in 10 blog
  buttons, and found one more line it did not change: `blog/familywall-alternative.<loc>.html:70` (6 languages)
  says the vault keeps documents "never on our servers … not something the whole family opens from their own
  phones". Since shared vault folders exist, that is wrong for a shared folder. Done = that line is true, in all
  6 languages of the post.

## The facts (write nothing beyond them)
- Web purchase (privacy paragraph `id="web-plus"`, website prompt `2026-12-06/004`): Stripe sells under its
  brand **Link**; the checkout page, the receipt e-mail and the card statement show "Link"; the card statement
  name starts with `LINK.COM*`.
- Vault sharing (privacy paragraph `id="vault-sharing"`, help `vault-sharing`): a folder or album you don't
  share stays only on the phone; a shared one travels end-to-end encrypted, daili can't open it, and it waits on
  our server for 30 days at most.

## Scope
- In: `help/<loc>/account/plus.md` (25 languages: en + 24), `blog/familywall-alternative.{en,de,nb,nl,sv,uk}.html`.
- Out: everything else. No change to the privacy policy, the Terms, `content/*.json`, `site.config.mjs`, other
  help articles or other blog posts.

## Requirements
1. **A — English, `help/en/account/plus.md`.** Start from the file as it is on main when you run (a run just
   before this one may have added a `related:` id — keep it). The line:
   - Old: `On app.daili.app, click your name, then **Daili Plus**. Stripe takes the payment; receipts come by email.`
   - New: `On app.daili.app, click your name, then **Daili Plus**. Stripe takes the payment under its name **Link**: the checkout, the receipt email and your card statement say Link (the charge starts with LINK.COM*).`
   - The body must stay within the help word cap (150 words, as `npm run build` counts it). If the new line
     pushes it over, tighten OTHER lines of the article without dropping a fact (as run `2026-12-06/002` did for
     `vault/where.md`), and list every changed line old → new in the report.
   - `keywords`: the list is at the cap of 12. Replace `how much` with `link` (`pricing` already covers price
     questions). Other keywords stay.
   - `updated:` = the day of this run.
2. **A — the 24 translations** (`help/<loc>/account/plus.md`, bg cs da de el es fi fr id it ja ko nb nl pl pt
   ro sk sv th tr uk zh-Hans zh-Hant): translate the changed line(s) from the new English, reuse each locale's
   own words for the rest of the article. **"Link", "Stripe" and "LINK.COM*" are names — never translated,
   never changed.** The keyword `link` stays `link` in every locale (it is a name). `translatedFrom:` = the day
   of this run. Each locale stays within its own cap (the build checks it). Sub-agents allowed (foreground);
   wait for all of them before the build.
3. **B — English, `blog/familywall-alternative.en.html:70`.** In that paragraph:
   - Old: `daili's vault keeps documents on your phone, offline, never on our servers — safer for a passport scan, but not something the whole family opens from their own phones.`
   - New: `daili's vault keeps documents on your phone, offline and off our servers, unless you share a folder: then it reaches your family's phones end-to-end encrypted, and daili can't open it.`
   - The first two sentences of the paragraph stay.
4. **B — the 5 translations** (`de nb nl sv uk`): the same change in the same paragraph, translated from the new
   English; reuse the words each language already uses on that page and in its `help/<loc>/vault/sharing.md`
   for "share a folder" and "end-to-end encrypted". German uses informal "du". Only that sentence changes; the
   `.json` files of the post do not change.
5. Grep once after the change: `blog/familywall-alternative.*.html` holds no "never on our servers" (or its
   translation) any more. Name in the report any OTHER vault line you see that says files are never uploaded
   without the "unless you share" part — do not change it, just name it.

## Constraints
- Write nothing the facts above do not carry.
- No name of a user, no number of users.
- Do not touch `static/assets/img/photos/` (untracked files of another chat) — leave them untracked, do not
  commit them. If Step 0 would stop because of them, they are not part of this change: go on.
- Trap for the report: never write a line that starts with "status" and holds the word "blocked" unless the
  run really is blocked.

## Verify
- `npm run build` passes (`build OK`, help OK, blog-i18n OK) with no new help warning for `account-plus`.
- `npm test` passes.
- `git diff --stat`: 25 help files + 6 blog files, nothing else.

## Commit & push
- ONE Conventional Commit, e.g. `docs(help,blog): web Plus shows "Link" on the receipt; FamilyWall post: shared vault folders (#605 #586)`;
  body includes `Prompt: claude-prompts/2026-12-07/005-help-plus-link-and-familywall-vault-line.md`.
- **Push now.** Do NOT deploy (`./deploy.sh` is Ammar's step).

## Report
- `claude-reports/2026-12-07/005-help-plus-link-and-familywall-vault-line.md` (`mkdir -p`; file-write tool;
  `wc -c` not 0): part A and part B each with the final English (and German) wording in full, every other
  English line you tightened (old → new), the English word count before/after, locale notes, the grep result
  (requirement 5), the build and test result, the commit SHA, pushed or held, and the deploy as an open item
  for the owner.
- `## Help impact`: `account-plus`: says that a web purchase shows "Link" on the checkout, the receipt e-mail
  and the card statement.
