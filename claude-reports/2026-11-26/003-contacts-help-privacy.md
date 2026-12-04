# 003 — Help + Privacy: Contacts (hidden help topic, privacy part "Contacts you save")

**Result:** done · **Commit:** `5b9b77a0` docs(help,legal): Contacts — hidden help topic (25 languages) + privacy part "Contacts you save" (28) (#385). 130 files. **Pushed** to origin/main (`8cce96ce..5b9b77a0`). This report follows in its own `docs(report)` commit. **Not deployed:** `./deploy.sh` was NOT run.
**Step 0:** the pending planning docs (`claude-prompts/2026-12-03/003…006`, `drafts/`, `ALTERNATIVE-PAGES-PLAN.md`) were committed and pushed first as `8cce96ce` (`docs(plan): sync planning docs`). No commit was being held. `static/assets/img/photos/` (the old untracked pictures) stayed out of both commits.
**Sub-agents (all model `opus` = Opus 5.5, all finished before the commit):** 1 fact-checker (English help against app + api code, read-only), 5 privacy translators (26 locales), 6 help translators (24 locales). I checked every file on disk myself afterwards (guards below).
**Inputs read:** api reports 2026-11-26/001–003, app reports 030–034 (all present), the design RESULT file, `decisions/contacts.md`. No fact had to be written from the plan alone.
**CHANGELOG:** this repo has no `CHANGELOG.md`, so there is no line.

## 1. Help — topic `contacts` (hidden)

- `site.config.mjs` `HELP_TOPICS`: `contacts: { icon: 'people' }`, right after `birthdays`. `LIVE_APP_VERSION` was not touched.
- `help/<code>/_ui.json` × 25: `topics.contacts` = en "Contacts" / "The numbers your family needs: doctor, school, babysitter."; de "Kontakte" / "Die Nummern, die eure Familie braucht: Arzt, Schule, Babysitter."; the other titles come from each ARB's `contactsTitle`.
- All three articles have `since: 99.0.0`, `updated: 2026-12-04`, `mediaPending: pictures come with the release help sync`, and `tryIt: /contacts`.

| Article id (file) | Routes it covers | Related |
|---|---|---|
| `contacts-basics` (`contacts/basics.md`, 148 words) | `/contacts`, `/contacts/new`, `/contacts/:id`, `/contacts/:id/edit` | from-phone, only-me-and-events |
| `contacts-from-phone` (`contacts/from-phone.md`, 149 words) | `/contacts/import` | basics, only-me-and-events |
| `contacts-only-me-and-events` (`contacts/only-me-and-events.md`, 149 words) | `/calendar/new`, `/calendar/edit` (same routes the calendar articles use; check-help accepts them) | basics, from-phone, `lists-edit-list` (the private-list article), `birthdays-reminders` |

- **Route check:** the app's `RoutePaths` has exactly five `/contacts…` paths (`route_names.dart:280–284`). All five are covered, and none is in `help/routes-allowlist.json`.
- **Translations:** 24 locales × 3 articles. Front matter has only `id, title, summary, keywords, translatedFrom: 2026-12-04`. Bold labels use the ARB keys the fact-checker read from the widget code, for example **Only me** = `listPrivateSwitch`, **Save** = `calendarSave`, **Share** = `supportMailShare`, the Home tile = `dashboardTileContacts`, and **Contact** on the event form = `eventContactLabel`. German type words are the short ones from the ARB (Arzt …).

### Fact-check: errors found and fixed BEFORE translation
The fresh fact-check (read-only, against app `4823ac99e` and api HEAD) found 5 errors in my first English draft. All were fixed before the translators started:
1. "A button only shows when the contact has that data": **Share is always there**. Now it names the rule per button (Call and Message need a number, Mail an e-mail, Route an address).
2. "Favourites" on top: the section **only appears from 6 contacts on**, and the star is family-wide. Both are said now.
3. Call / Route on the event sheet are **icon-only buttons**, so they are no longer bold labels ("call and route buttons").
4. The import save button reads "Save {n} contacts" (or "Save" on older Android), so it is described, not quoted.
5. No **Contact** row: not only for Google/Outlook. It also applies to iCloud events, calendar links, phone calendars and events saved into Google/Outlook. Now: "Only daili's own events can have a contact."

Smaller fixes: only the name is required; "More fields" also adds the company; "shared contact" for "everyone can change it"; "Already saved" = same name and number.

**Left out to stay under 150 words:**
- the 2,000-character note limit and the 5 numbers / 3 e-mails limits;
- the "for whom" filter faces on the list (they only show from 6 contacts);
- press-and-hold to copy a number;
- WhatsApp needs a country code;
- "On the calendar" on the contact page (next 3 events);
- the location "Undo" snack.

## 2. Privacy (28 files)

- `legal/privacy.en.html` + `legal/datenschutz.de.html` were written by hand. The other 26 `privacy.<code>.html` (incl. ar, hi, ru) were translated with the same ids.
- The birthday-import paragraph now has `id="contacts-birthday-import"`. Its text is unchanged, because the import still works as it says: `celebrations/data/contacts_gateway.dart` sends only the name and birthday of ticked entries, and the route `/celebrations/import` still exists.
- New `<p id="contacts-you-save">` right after it.
- "contacts" was added to the "Family content" list.
- The "What the app does not collect" line now ends "…, and only the people you pick for Contacts and the birthdays you tick are uploaded." Without that clause, the old "your address book stays on your device" line would promise more than the code keeps.
- "Last updated" = 4 December 2026, `datetime="2026-12-04"`, in all 28.
- `tools/check-legal.mjs`: `CONTACTS_MUST_CONTAIN` (`id="contacts-you-save"`) + `CONTACTS_WHY` naming this prompt, checked in the per-locale loop.

### Each fact in the new paragraph and the code that proves it

| Fact | Proof |
|---|---|
| Rolled out with a new app version | app: behind the `CONTACTS` build switch, default off (`lib/core/flags.dart:55`) |
| Fields: name, company/place, type, phones, e-mails, address, birthday, note, picture, favourite, for whom, who added it + when | api `app/Models/Contact.php:69` (fillable), `ContactResource` (`creator_user_id`, `created_at`, `for_*`), photo + birthday (api 002) |
| Every family member sees a contact; "Only me" only its maker | api `Contact::scopeVisibleTo` / `isVisibleTo` (`Contact.php:121–157`); others get 404 |
| "From your phone" = the phone's own picker, only picked people, never reads or uploads the address book | app `packages/daili_contact_picker` (no contacts permission, `DailiContactPickerPlugin.kt:37–46`, Swift uses only the picker delegate), app report 030 |
| A picked person is a copy, not kept in step | `decisions/contacts.md`; no code writes to or reads back from the phone |
| Never contacts them / never matches with Daili accounts | no user lookup in `ContactController` or `app/Services/Contact/*` (`ContactDuplicates` compares contacts with contacts only) |
| Never for advertising | no ad or tracking code anywhere (existing policy statement) |
| Never on wall screens, TRMNL, daily summary, AI apps, calendar feeds, Google/Outlook/iCloud | api `BoardScreenScope` (1 = 0) + `ContactOnEventResource::visibleOn` (null on a screen); MCP `FORBIDDEN` regex includes `contact`; `ContactNeverOutTest` (ICS feed, export .ics, wall screen, MCP, TRMNL, digest, Google + Outlook write-back); linked events refuse a contact (`ValidatesEventContact`), so iCloud/Google/Outlook writes never carry one |
| A contact on an event is seen by people who can see both; an address taken into the place becomes part of the event | api `ContactOnEventResource` (null for anyone who can't see the contact); app `event_contact_rows.dart:148–152, 202–218` (fills an empty Location) |
| "Also in Birthdays" saves name + birthday as a birthday | api `app/Services/Contact/ContactBirthdayLink.php` |
| Stored on the Daili server in the EU (section 7); picture metadata removed | api `AvatarStorage` (`DISK = 'local'`, re-encodes JPEG, strips EXIF/GPS) |
| Offline copy on the phone, outside the backup, deleted at sign-out | app `contacts/data/contacts_list_cache.dart:14–28` (cache folder, per account + family, `clearAll` in `SessionCleanup`) |
| Part of the data export | api `ExportUserDataJob.php:949–953` |
| Deleted when deleted; all with the family | api `ContactController::destroy` (+ photo file), `FamilyPurger.php:57` |
| "Only me" contacts go when the maker leaves, or at the end of the 30-day grace; shared ones stay | api `ContactMembershipMaintainer::deletePrivate` (leave :311, remove :412), `AccountPurger` :185; api 001 report "Deviations" (not at grace start) |
| Third persons can write to the address in section 1 | pointer only; it promises no particular action |

**Wording I chose on purpose:**
- **No legal basis line.** The prompt says "no legal claims", and the basis for third persons' data is a decision for Ammar. See open items.
- **No "encrypted" claim.**

### Facts I could not confirm
None of the prompt's facts was left unconfirmed. Two prompt facts were slightly off, and the code won:
- **The Home tile sits BEFORE Family, not after** (app 034 deviation). The help only says "On Home, tap **Contacts**", so this did not matter.
- **"name + number is enough":** only the name is required. The help says "Only the name is a must".

## 3. Checks (all in the foreground)

- `npm run check:help` → `help OK · 133 article(s) · locale(s) en, de, nl, sv, da, nb, fi, fr, it, es, pt, pl, cs, sk, ro, tr, el, uk, bg, ja, ko, zh-Hans, zh-Hant, th, id · 105 app routes checked`
- `npm test` → detector 32 · test-check-help 99 · help search 38 · blog-i18n 48, all OK.
- `npm run build` → exit 0. Lines:
  - `legal OK · 2 document(s) × 28 locale(s)`
  - `help OK · 133 article(s) · … · 105 app routes checked`
  - `help: 128 of 133 article(s) on pages (live 1.18.0) · 14 topic(s) · en.json 133 articles, 16 tips, 3 checklist · PUBLIC`
  - `build OK · 4084 pages · 4053 in hreflang clusters`
- **Hidden check:**
  - no `dist/help/contacts/` and no `dist/de/help/contacts/`;
  - the three ids are in `dist/help/en.json` with `since 99.0.0`, and the topic is there too (the app filters by its own version);
  - the only built HTML pages that contain the new ids are the privacy pages.
- **Before the gates:** the build was RED as the prompt said (95 help errors before the translations; no route errors after the English articles). `git status`: only the expected 55 tracked files + 25 new `contacts/` folders. No `content/glossary.md` change.
- **Self-correction:** the first fact-checked English draft was 157–159 words (cap 150); I tightened it to 148/149/149 before translating. Every translator was clean on the first run.

## 4. Notes for Ammar / Planning Claude

1. **App bug (found by the fact-check, not fixed — app scope):** when someone who did not make a contact edits it, the locked **Only me** row says "Only the person who made this **list** can change this." The contact form passes no own hint, so `ListPrivateSwitch` falls back to `listPrivateCreatorOnlyHint` (`contact_form_screen.dart:1202` → `shopping/presentation/widgets/list_private_switch.dart:78`). A small app prompt with its own `contacts…CreatorOnlyHint` would fix it.
2. **English issues the translators raised:** basics step 1 "No contacts yet? It's right on the screen." is a little loose. Every translator read it right ("that option"), so I left it at the word cap. Worth a look at the release help sync.
3. **Translator notes worth a native read:**
   - **"Calendar feeds" (privacy):** no locale had a word for it yet. Each used "calendar subscriptions (feeds)", like the German "Kalender-Abos (Feeds)".
   - **"Only me" — app label vs. older paragraph:** tr "Yalnızca ben" (app) vs. "Sadece ben" (older paragraph); zh-Hant 「僅限自己」 (app) vs. 「僅自己」.
   - **Register mismatch (app label vs. the policy's own "you"):** fr "Depuis ton téléphone" in a "vous" policy; id "Dari ponsel Anda" in a "kamu" policy.
   - **es:** "la canguro" (Spain's Spanish).
   - **sk, ro, tr, el:** `only-me-and-events` has 11 keywords, because "also in birthdays" was dropped as a search word.

## Open items for the owner

- `./deploy.sh`: the privacy text "Contacts you save" goes live in 28 languages; the help topic stays hidden.
- **At the 1.19.0 release help sync:**
  - set `since: 1.19.0` on `contacts-basics`, `contacts-from-phone` and `contacts-only-me-and-events`;
  - add the pictures (app `tool/help-shots.sh`) and drop `mediaPending`.
- **At the 1.19.0 release, the two store privacy forms get "Contacts":**
  - App Store privacy label;
  - Play Data safety.
- **Your call:** should the "Contacts you save" paragraph get a legal-basis line like its neighbours (e.g. performance of the contract, Art. 6(1)(b), or legitimate interest for third persons' data, Art. 6(1)(f))? I left it out because the prompt forbids legal claims.

## Help impact

New topic `contacts` (3 articles, hidden: `since: 99.0.0`): `contacts-basics`, `contacts-from-phone`, `contacts-only-me-and-events`, in 25 languages.
