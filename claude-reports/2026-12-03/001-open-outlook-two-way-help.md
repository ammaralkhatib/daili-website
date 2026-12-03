# 001 — The Outlook two-way help article is open (Outlook two-way is live)

**Result:** done · **Commit:** `359f114a` docs(help): open the Outlook two-way article (Outlook two-way is live). It has 27 files and is pushed to origin/main (`7818fbd3..359f114a`). This report follows in its own `docs(report)` commit. `./deploy.sh` was NOT run, because Ammar deploys.
**Step 0:** `7818fbd3` docs(plan): sync planning docs (prompts 001 + 002 of 2026-12-03), pushed. No commits were held, and `main` was equal to `origin/main`. `static/assets/img/photos/` (the old untracked pictures) stayed out of every commit.
**Sub-agents:** none. I did the 24 translations with a script plus a check (see 4), so there were no stray files to clean up.

## 1. The English article, word for word (150 of 150 words)

`help/en/calendar/two-way-outlook.md`: `since: 99.0.0` → `since: 1.18.0`, `updated: 2026-11-26` → `2026-12-03`. Everything else in the front matter is the same (`mediaPending` stays).

> 1. Open **Calendar**, tap the gear, then your Outlook account under **Other calendars**.
> 2. At a calendar, set **Sync** to **Two-way**.
> 3. Tap **Continue to Microsoft**, allow it once, then **Save**.
> 4. Edit, delete or add its events. New events: **Save to** picks the calendar.
>
> Only you can change them. Your family still has **Edit in Daili**.
>
> A new **Private event** for an Outlook calendar your family sees? daili asks: **Save in Daili (private)** keeps it private. **Save to** with the calendar's name: your family sees it.
>
> Repeating? Pick **This day only** or **Whole series**. **Whole series** changes title, place and notes, not the time.
>
> View only, with the reason shown: events with guests, invitations, special events (like online meetings) and some repeats (like monthly on the 31st). Outlook can't move one day past its neighbours.
>
> Outlook changes usually show up within seconds, on app.daili.app too. **View only** or disconnecting deletes nothing in Outlook.

**Word count:** 150, counted the guard's way (`tools/help-lib.mjs:81`). The Private line (+30 words) took it to 155. I cut 5 words and kept the meaning, so the translations did not need these changes:
- "then tap **Save**" → "then **Save**"
- "In a new event, **Save to** picks" → "New events: **Save to** picks"
- "Your family can still use **Edit in Daili**" → "Your family still has **Edit in Daili**"
- "Changes in Outlook usually show up" → "Outlook changes usually show up"

The article is now at the cap, so any later line needs a cut first.

## 2. Fact checks (app `v1.18.0+26` = `62d577ee`, api `main` = `50591d82`)

Every line was right. **Nothing was wrong, so nothing was fixed.**

| Line | Result | Proof |
|---|---|---|
| **Calendar**, **Other calendars** | right | `app_en.arb` at the tag: `calendarTitle` "Calendar", `calendarSettingsOtherSection` "Other calendars" |
| **Sync** / **Two-way** / **View only** | right | `twoWaySyncLabel`, `twoWayModeTwoWay`, `twoWayModeViewOnly` (`app_en.arb:10025–10029`) |
| **Continue to Microsoft** | right | `twoWayConsentContinueOutlook` (`app_en.arb:10071`) |
| **Save to** | right | `twoWaySaveToLabel` (`app_en.arb:10209`) |
| **This day only** / **Whole series** | right | `twoWayScopeThisDay`, `twoWayScopeSeries` (`app_en.arb:10141–10143`) |
| "**Whole series** changes title, place and notes, not the time" | right | `twoWayScopeSeriesSaveCaption` and `twoWayScopeTimeMovedHintOutlook` ("A new time can be saved for this day only"); api `ExternalEventWriteService.php:569` sends `SERIES_TIME_NOT_SUPPORTED` |
| "Your family still has **Edit in Daili**" | right | api `CalendarSubscriptionSummaryResource.php:31`: `can_edit_events` is true only for the person who linked the calendar. App `external_event_detail_sheet.dart:113` (`isTwoWayEditable` needs `canEditEvents`). With it false, the sheet's footer shows `CopyToDailiButton` (`:318`), labelled **Edit in Daili** (`copy_to_daili_button.dart:216`). The linker's own sheet has only the pencil + Delete (`:271–304`), as the ARB note on `twoWayRepeatNoExtrasOutlook` says. |
| View-only list: guests, invitations, special events (like online meetings), some repeats (like monthly on the 31st) | right | api `Microsoft/MicrosoftEventWriteBlock.php`: `special` = `isOnlineMeeting` or an unknown type, `not_organizer` (= invitations), `guests`, `repeat` = monthly on day 29–31 or yearly on 29 Feb (`repeatsDifferently()`). There is no `locked` reason for Outlook, and the article does not name one. |
| "Outlook can't move one day past its neighbours" | right | api `ExternalEventWriteService.php:582–586` and `:1345–1349` (`DAY_CROSSES_NEIGHBOUR`, Outlook only); app `twoWayDayCrossesNeighbourOutlook` |
| "**View only** or disconnecting deletes nothing in Outlook" | right | `twoWayConsentNeverAloneOutlook` ("Removing this calendar from Daili deletes nothing in Outlook") |

**Two small points, not fixed (not wrong, and the article is at the cap):**
- The Google article (since 2026-11-29) says "allow it once **for that account**" and has "**Make default** sets the **Default** calendar". Both are true for Outlook too (`twoWayOtherAccountSignedInOutlook`, `twoWaySaveToMakeDefault`). The Outlook article does not have them. They would need about 9 more words, so other words would have to go.
- App prompt `2026-11-26/035` (tap the pencil) changed texts that the article does not quote, so nothing here changed because of it.

## 3. The Private line: added

The ask happens for Outlook too. App `event_create_screen.dart` at the tag (`1a649792` is in the tag): line 1009 asks when `_twoWayMode && _isPrivate && target.shareWithFamily`. `_twoWayMode` (line 173) is `_saveTo != null && !widget.links`, and it does not check the provider. The **Save to** targets are the two-way Google, Outlook and iCloud calendars (`calendar_providers.dart:141`, `_feedSaveToTargets`). So a new Private event for an Outlook calendar the family sees gets the same question.

I added it in all 25 languages, after the **Edit in Daili** paragraph (the same place as in the Google article). Each translation is that language's own Private line from its `two-way.md`, with "Google" → "Outlook". I read all 24 lines, and each one reads right with the swap (for example de "in einem Outlook-Kalender", fr "dans un calendrier Outlook", bg "в календар от Outlook", ja "Outlookカレンダー"). "Outlook" is never translated.

## 4. Languages changed, and the checks

- **Changed:** en + all 24 translations (bg cs da de el es fi fr id it ja ko nb nl pl pt ro sk sv th tr uk zh-Hans zh-Hant). Every translation has the Private line and `translatedFrom: 2026-12-03`. No other line in a translation changed.
- **Label check** (`/tmp/oo/labels.mjs`, against each `app_<lang>.arb` at `v1.18.0+26`): all 15 bold labels in every language are exact ARB values. Four languages keep the colon from the ARB button "Save to {calendar}": cs **Uložit do:**, sk **Uložiť do:**, pl **Zapisz w:**, tr **Şuraya kaydet:**. Each is the fixed start of its ARB value (`"Zapisz w: {calendar}"` etc.), the same as in that language's Google article. No file says "Google".
- **Spot-check, 5 languages:** I read de, fr, el and ja in full, and pl by its labels. The meaning matches the English. Labels, for example: de **Privater Termin** / **In Daili speichern (privat)** / **In … speichern** / **In Daili bearbeiten**; fr **Événement privé** / **Enregistrer dans Daili (privé)** / **Enregistrer dans** / **Modifier dans Daili**; el **Ιδιωτικό γεγονός** / **Αποθήκευση στο Daili (ιδιωτικά)** / **Αποθήκευση σε: …**; ja **非公開の予定** / **Dailiに保存（非公開）** / **…に保存** / **Dailiで編集**; pl **Prywatne wydarzenie** / **Zapisz w Daili (prywatnie)** / **Zapisz w:**.
- **Body size** (translation cap 210 words; ja/ko 600, zh 450, th 900 characters): bg 164w, cs 165w, da 167w, de 166w, el 188w, es 179w, fi 140w, fr 188w, id 160w, it 174w, ja 531c, ko 480c, nb 168w, nl 176w, pl 165w, pt 177w, ro 169w, sk 158w, sv 169w, th 665c, tr 155w, uk 155w, zh-Hans 384c, zh-Hant 391c. All are under the cap.

## 5. `related:` links added

- `help/en/calendar/two-way.md`: `related: calendar-phone-calendars, calendar-repeating, calendar-add-event, calendar-two-way-outlook`
- `help/en/calendar/phone-calendars.md`: `related: calendar-import, calendar-private, calendar-views, calendar-two-way, calendar-two-way-outlook`. The guard has no cap on the number of related links (`tools/help-lib.mjs:489–491` only checks that the ids exist), so it fits.
- Only English carries `related:`. A translation may only have `id, title, summary, keywords, tipTitle, tipBody, translatedFrom` (`tools/help-lib.mjs:47`).
- `updated:` of both files was not changed, and `check:help` did not ask for it.
- The Google article's body is unchanged. It does not name Outlook.

## Verify (all in the foreground)

- `npm run check:help` → `help OK · 130 article(s) · locale(s) en, de, … id · 100 app routes checked`, with no warnings. Its gap list names `calendar-two-way-outlook — the picker with the Two-way switch; an Outlook event open for editing` (the two pictures, as expected; list #503 takes them).
- `npm run build` → exit 0:
  - `help: 128 of 130 article(s) on pages (live 1.18.0) · 14 topic(s) · en.json 130 articles, 16 tips, 3 checklist · PUBLIC`
  - `build OK · 4084 pages · 4053 in hreflang clusters`
  - `detector OK · 32 cases · 28 locale(s) built`
  - `help search OK · 38 cases · 2 built page(s)`
- **Pages:** `calendar-two-way-outlook` now has a page in all 25 languages (25 folders), for example `dist/help/calendar/two-way-outlook/` (en), `dist/de/help/calendar/two-way-outlook/`, `dist/ja/help/calendar/two-way-outlook/` and `dist/pt/help/calendar/two-way-outlook/`.
- **`dist/help/en.json`:** `calendar-two-way-outlook` has `since: 1.18.0`. The `related` of `calendar-two-way` is `["calendar-phone-calendars","calendar-repeating","calendar-add-event","calendar-two-way-outlook"]`, and `calendar-phone-calendars` ends with `calendar-two-way-outlook` too. The same is true in all 25 `dist/help/<loc>.json` files (0 files differ).
- The built pages `dist/help/calendar/two-way/index.html` and `dist/help/calendar/phone-calendars/index.html` link to it, and `dist/sitemap.xml` lists it.
- No `CHANGELOG.md` line, because this repo has none.

## Help impact

- `calendar-two-way-outlook`: now visible (since 1.18.0) on daili.app/help and in the app's help, in 25 languages. It has a new line: a new Private event for an Outlook calendar the family sees asks first (Save in Daili (private) / Save to …).
- `calendar-two-way` and `calendar-phone-calendars`: they now link to it (related only, no text change).

## Open items for the owner

- **Deploy:** run `./deploy.sh` when you like. Until then the live site does not show the Outlook article.
- The two pictures (`mediaPending`) come in the 1.18.0 pictures run (list #503).
- Optional, for a later help sync: "for that account" and **Make default** are in the Google article but not in the Outlook article (see 2). The article is at 150 words, so this needs a cut first.

DONE
