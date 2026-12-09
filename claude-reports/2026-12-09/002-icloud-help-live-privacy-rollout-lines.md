# Report 002 — iCloud is live: help article shown, rollout lines gone from privacy (#449)

Prompt: `claude-prompts/2026-12-09/002-icloud-help-live-privacy-rollout-lines.md`
Commit: `6430ff74`, pushed to origin/main together with this report. Not deployed.

Step 0: the two new prompt files in `claude-prompts/2026-12-09/` (001 and 002) were committed as `87a47cae docs(plan): sync planning docs` and pushed. No commits were being held. The untracked `static/assets/img/photos/` was left alone and not committed. Prompt 001 was only committed, not touched.

Sub-agents (all Opus 5.5, all run in the foreground and all finished before the commit): 3 for the help translations (bg cs da el es fi fr id · it ja ko nb nl pl pt ro · sk sv th tr uk zh-Hans zh-Hant) and 3 for the privacy pages (ar bg cs da el es fi fr hi · id it ja ko nb nl pl pt ro · ru sk sv th tr uk zh-Hans zh-Hant). I did English and German myself and checked every file on disk afterwards.

## Help — new English text, word for word

`calendar-connect-icloud` (`since: 1.18.0`, `updated: 2026-12-09`, `mediaPending` kept, `related:` + `calendar-two-way-outlook`):
- "Guest events stay view-only." → **"Events with guests or e-mail alerts stay view-only."**
- English was already at the 150-word cap. To make room I shortened the intro "Share iCloud calendars with your family, also on the web." → **"Share iCloud calendars with your family."** The web fact is not lost: the last paragraph still says "app.daili.app shows and changes them too." All other sentences are unchanged.
- **The mailto sentence did NOT fit** ("Text with a "mailto:" link can't be saved to Apple." would need about 9 more words). It is left out, as the prompt allows.

`calendar-phone-calendars` (`updated: 2026-12-09`, `related:` + `calendar-connect-icloud` as the first entry, the house rule for a pointer line):
- New step 4: **"**Apple Calendar (iCloud)**: see **Connect your Apple calendar (iCloud)**."** Old steps 4 and 5 are now 5 and 6. Step 3 and its "Up to 3 accounts each" sentence are unchanged.
- Summary: **"Show your phone's calendars, Google, Outlook or Apple next to family events, follow a school calendar, or import a file."**
- Title unchanged: with ", Apple" it would be 72 characters, and the limit is 70.
- I left out "needs an app-specific password" from the new step. The article was also at 150 words, and the pointer leads straight to the password steps.
- To fit the new step, I shortened four English sentences. No fact was removed:
  - "**Belongs to** sets a calendar's colour and person in **Filter**."
  - "Phone calendars can keep theirs: …"
  - "On an event, **Edit in Daili** adds people, reminders, notes."
  - "From **Only me** calendars it's private unless you pick people."
  - Step 6 also changed: "copies events once".
- The translations did not copy this shortening, because they have room under their 210-word cap. They only got the new step and the new summary.

`calendar-two-way` and `calendar-two-way-outlook`: `related:` + `calendar-connect-icloud`, nothing else.

Translations (24 languages): `translatedFrom: 2026-12-09` on both changed articles. In connect-icloud, the "also on the web" part of the intro is removed and the view-only sentence now names e-mail alerts. In phone-calendars, there is the new step 4 (bold label = the app's `icloudCalendarName` from the live ARB `v1.18.0+26`, then the exact local title of the iCloud article) and Apple in the summary.

**Why 52 help files, not about 100:** translated articles carry no `related:` key (help-lib allows only id/title/summary/keywords/tips/translatedFrom there). So two-way and two-way-outlook changed in English only, and only 2 × 24 translations + 4 English files changed.

Languages that needed a non-copy wording:
- **"E-mail alert":** the ARB has no word for an Apple alert, so the agents used Apple Calendar's own term from what they know (they could not check most of these in a source). A native check would be good for these:
  - **pl** "alarmami e-mail"
  - **sv** "e-postpåminnelser" (Apple's Swedish word, but it can read as "reminders")
  - **uk** "нагадуваннями ел. поштою"
  - **th** "การเตือนทางอีเมล"
  - **zh-Hant** "提示" (Taiwan wording)
- **ko:** the intro was two sentences there. The second one ("you can also see it on the web") was removed.
- **ja, zh-Hans, zh-Hant:** near their character caps (598/600, 438/450, 445/450). They stayed the same size, because the removed web part paid for the alert words.
- **es:** the summary is "Google, Outlook o Apple" (the old "u" only works before "o"). **tr:** "bkz." for "see". **fr:** a space before the colon, as in the rest of that file. **th:** no full stop, as in that file.
- The connect-icloud `summary:` still says "also on the web" in every language, English included. The prompt did not ask to change it.

## Privacy — 28 pages

The four sentences are removed on all 28 pages (en, de, and 26 others):
- in "Connected calendars": "Two-way sync is being rolled out step by step, so it may not be offered to you yet."
- in `#google-two-way`: the same sentence.
- in `#outlook-two-way`: "Two-way sync for Outlook is being rolled out step by step, so it may not be offered to you yet."
- in `#icloud-calendar`: "Connecting an iCloud calendar is being rolled out step by step, so it may not be offered to you yet."

My own check script compared every changed line with HEAD:
- Every page has exactly 4 changed lines.
- Each change is a pure cut, with nothing added (0 problems).
- The text joins cleanly around each cut.

Every language had all four sentences. The Habits sentence (`#habits-buddy-clips`) and the Greek TikTok-recipes rollout sentence are kept. "Last updated" was already `datetime="2026-12-09"` on all 28 pages from an earlier run today, so the date did not change.

## Verify

- `npm run build`: passed.
  - `legal OK · 2 document(s) × 28 locale(s)`
  - `help OK · 140 article(s) · locale(s) en, de, nl, sv, da, nb, fi, fr, it, es, pt, pl, cs, sk, ro, tr, el, uk, bg, ja, ko, zh-Hans, zh-Hant, th, id · 115 app routes checked`
  - `help: 130 of 140 article(s) on pages (live 1.18.0) · 14 topic(s) · en.json 140 articles, 16 tips, 3 checklist · PUBLIC` (it was 129: `calendar-connect-icloud` is now shown; 9 articles stay at `since: 99.0.0`, 1 at 1.19.0)
  - `help: 38 article(s) waiting for a picture:` → `calendar-connect-icloud — the connect screen with the five steps; Apple's page with the new password`
  - `build OK · 4157 pages · 4127 in hreflang clusters`
  - `dist/**/help/calendar/connect-icloud/index.html` exists 25 times (all help languages).
- `npm test`: passed (detector OK 32 cases, test-check-help OK 99 cases, help search OK 48 cases, blog-i18n OK 48 cases).
- `grep -o "rolled out step by step" legal/privacy.en.html | wc -l` → `1` (only Habits left).
- `git diff --stat`: `80 files changed, 319 insertions(+), 294 deletions(-)` = 52 help files + 28 legal files, nothing else.
- No changelog line: this repo has no `CHANGELOG.md`, and earlier help/legal runs added none.

## Open items for the owner

- Deploy the website: `cd ~/development/flutter_projects/familyplanner/daili-website && git pull && ./deploy.sh`. I did not deploy.
- The pictures for `calendar-connect-icloud` join the 1.18 pictures run #503 (`mediaPending` kept).
- Optional: a native check of the "e-mail alert" words listed above (pl, sv, uk, th, zh-Hant).
- Optional: if the mailto fact matters, it needs room. One option is to drop the duplicate web line, "app.daili.app shows and changes them too.", in a later prompt.

## Help impact

- `calendar-connect-icloud`: now visible on daili.app/help in 25 languages. It also says events with e-mail alerts stay view-only.
- `calendar-phone-calendars`: new step for Apple Calendar (iCloud), which points to the iCloud article.
- `calendar-two-way` and `calendar-two-way-outlook`: the iCloud article is listed as related.

DONE
