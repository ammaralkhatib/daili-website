# Report 003 — Homepage + calendar page: Google, Outlook and Apple sync both ways (#789)

Prompt: `claude-prompts/2026-12-09/003-homepage-calendars-two-way.md`
Commit: `f6c76b8b`, pushed to origin/main together with this report. Not deployed.

Run result: done. Build and tests green.

Step 0: no planning docs were pending (the prompt file was already committed as `84c65738`). The only untracked item was `static/assets/img/photos/`. I left it alone and did not commit it.

Rule file read: `familyplanner-app/decisions/calendar.md`. Nothing in the new text goes against it.

Sub-agents: 4 translators, all Opus 5.5, run in the foreground. All 4 finished before I applied their text, ran the build and committed. Groups: fr/es/it/pt/nl/id · da/sv/nb/fi/pl/cs/sk · ro/bg/uk/ru/el/tr/ar · hi/th/ja/ko/zh-Hans/zh-Hant. The translators wrote only to /tmp. I applied all 28 locales with one script, which matches each old value exactly and checks that it was replaced. Then I read every string in every locale and checked these by script:
- each faqA ends in `<a {help:calendar-phone-calendars}>…</a>` with the locale's own link text;
- Google / Outlook / Apple / iCloud are in Latin letters;
- no double spaces and no sentences glued together.

## Keys changed (28 locales, 5 lines each)

`home.calendars.p`, `home.calendars.apple.s`, `faq.items[10].a`, `features.pages.calendar.lead`, `features.pages.calendar.benefits[2].p`.

**Not changed, on purpose:**
- `features.pages.calendar.benefits[2].t` ("Your other calendars too") is still true.
- The first floating card, `home.calendars.t/s` ("Calendars on this phone" / "Shown next to the family plan"), is also still true. The prompt calls it "the Google card", but it is the phone-calendar card with a plain calendar icon, not Google. The two cards are now: phone calendars (shown next to the plan) and Apple Calendar (two-way sync).
- The FAQ question stays as it was.

## English (old → new)

- `home.calendars.p` (133 → 133 chars)
  - old: "See the calendars already on your phone — Google, Outlook, iCloud — next to the family plan. Add public holidays for your country."
  - new: "Connect Google, Outlook or Apple (iCloud) and change their events in Daili — both ways. Phone calendars and public holidays show too."
- `home.calendars.apple.s`
  - old: "Connected via your iPhone"
  - new: "Two-way sync"
- `faq.items[10].a`
  - old: "Yes. Daili shows the calendars already on your phone — Google, Outlook, iCloud and others — next to the family calendar, on your device only. You can also add the public holidays for your country."
  - new: "Yes. The calendars on your phone show next to the family calendar, on your device only. Connect Google, Outlook or Apple Calendar (iCloud), and they show on all your devices and on the web — you choose who in the family sees each one. Set one to Two-way, and what you add, change or delete in Daili is saved there too, and the other way round. You can also add the public holidays for your country. `<a {help:calendar-phone-calendars}>More in Help</a>`"
- `features.pages.calendar.lead`
  - old: "Everyone sees what is coming up, and everyone can add to it. Repeating events, reminders, and your Google or phone calendar right next to the family plan."
  - new: "Everyone sees what is coming up, and everyone can add to it. Repeating events, reminders, and your Google, Outlook or Apple calendar right next to the family plan, synced both ways."
- `features.pages.calendar.benefits[2].p`
  - old: "Show your Google or phone calendar inside Daili, next to the family's events."
  - new: "Connect Google, Outlook or Apple and change their events in Daili, both ways. Your phone calendars show too."

## German (old → new)

Each string keeps the address it already had: "ihr/euer" on the home card and the lead, "du" in the FAQ and benefit. The app words come from `app_de.arb`: "Beidseitig" (`twoWayModeTwoWay`) and "Apple Kalender (iCloud)" (`icloudCalendarName`).

- `home.calendars.p`
  - old: "Seht die Kalender, die schon auf eurem Handy sind — Google, Outlook, iCloud — neben dem Familienplan. Ergänzt die Feiertage eures Landes."
  - new: "Verbindet Google, Outlook oder Apple (iCloud) und ändert ihre Termine in Daili — beidseitig. Handykalender und Feiertage sind auch dabei."
- `home.calendars.apple.s` (25 → 25 chars)
  - old: "Über das iPhone verbunden"
  - new: "Beidseitig synchronisiert"
- `faq.items[10].a`
  - old: "Ja. Daili zeigt die Kalender, die schon auf deinem Handy sind — Google, Outlook, iCloud und andere — neben dem Familienkalender, nur auf deinem Gerät. Außerdem kannst du die Feiertage deines Landes hinzufügen."
  - new: "Ja. Die Kalender auf deinem Handy stehen neben dem Familienkalender, nur auf deinem Gerät. Verbindest du Google, Outlook oder Apple Kalender (iCloud), siehst du sie auf all deinen Geräten und im Web — und du wählst, wer in der Familie welchen Kalender sieht. Stellst du einen auf Beidseitig, wird alles, was du in Daili hinzufügst, änderst oder löschst, auch dort gespeichert, und umgekehrt. Außerdem kannst du die Feiertage deines Landes hinzufügen. `<a {help:calendar-phone-calendars}>Mehr in der Hilfe</a>`"
- `features.pages.calendar.lead`
  - old: "Alle sehen, was ansteht, und alle können etwas eintragen. Wiederkehrende Termine, Erinnerungen und euer Google- oder Handykalender direkt neben dem Familienplan."
  - new: "Alle sehen, was ansteht, und alle können etwas eintragen. Wiederkehrende Termine, Erinnerungen und euer Google-, Outlook- oder Apple-Kalender direkt neben dem Familienplan, beidseitig synchronisiert."
- `features.pages.calendar.benefits[2].p`
  - old: "Zeig deinen Google- oder Handykalender in Daili, neben den Terminen der Familie."
  - new: "Verbinde Google, Outlook oder Apple und ändere ihre Termine in Daili, beidseitig. Auch deine Handykalender sind dabei."

## Works strip

`iCloud` was **not** added. `build.mjs` reads `home.works.items` with `list('home.works.items', WORKS_ICONS.length)`, which needs exactly 10 items. Adding one would also need a new `WORKS_ICONS` entry in `site.config.mjs`, so I skipped it as rule 5 says. If you want it, a later prompt needs to add one icon to `WORKS_ICONS` and the item in all 28 files.

## Languages with wording that is not a straight copy

- **Card line `apple.s` ("Two-way sync"):** it had to be no longer than the old line and inside the length band, so some languages use short forms:
  - fr "Synchro bidirectionnelle";
  - es "Sincronía bidireccional", it "Sincronia bidirezionale", pt "Sincronia bidirecional" ("synchrony", a little stiff; the full "Sincronización…" is 28–30 chars);
  - fi "Kaksisuuntainen synkkaus" (casual short form);
  - pl "Zmiany w obie strony" ("changes both ways");
  - sk "Synchronizuje obojsmerne" ("syncs both ways");
  - sv "Synkas åt båda hållen";
  - ro "Sincronizat în 2 sensuri" (digit 2, so it fits in 24 chars);
  - uk "Двобічна синхронізація" (a synonym; the FAQ uses the app word «Двостороння»);
  - nl "Tweewegsynchronisatie" (one word). The card is `white-space: nowrap` with auto width, and every new line is no longer than the old one, so the card does not get wider.
- **"On the web" in faqA:**
  - da/sv/nb/fi/pl/cs/sk say "in the browser", as those locales already say elsewhere on the site;
  - bg says "in the web app";
  - uk and ru say "in the web version".
- **No app ARB:** for ru, ar and hi, the sub-agents chose the setting words themselves:
  - ru «Двусторонняя»;
  - ar «ثنائي الاتجاه»;
  - hi “दोतरफ़ा”, with "कनेक्ट करें" for connect. This word is new on the Hindi site, so a native check would help.
- **fi faqA** starts with "Voit." (not "Yes"), as the old answer did.
- **pl faqA** says "opcję Dwukierunkowa" because of grammatical gender.
- **tr b2p** ends with "; senkronizasyon çift yönlüdür" ("sync is two-way").
- **ja/ko/zh/th/hi** say "two-way sync" instead of a literal "both ways".
- **zh calP** drops "their" to keep the card short.
- **Note from the zh/ja sub-agent:** the web-app FAQ says app.daili.app is only in English and German. The new answer still says the calendars show "on the web", because that is a fact from the prompt. It is not wrong, but it is worth knowing.

## Verification

- `node tools/check-content.mjs`: `content OK · 28 locale(s) · 528 keys each`. The warning list is identical to the list before the change (saved and diffed): **no new warnings**.
- `npm run build`: exit 0. It printed:
  - `content OK · 28 locale(s) · 528 keys each`
  - `reviews OK · 7 review(s) · 189 translation(s) in 28 locale(s)`
  - `legal OK · 2 document(s) × 28 locale(s)`
  - `help OK · 141 article(s) · … · 115 app routes checked`
  - `build OK · 4157 pages · 4127 in hreflang clusters`
  - `detector OK · 32 cases · 28 locale(s) built`
  - `help search OK · 48 cases · 2 built page(s)`
- `npm test`: exit 0. It printed:
  - `detector OK`
  - `test-check-help OK · 99 cases`
  - `help search OK · 48 cases`
  - `test-blog-i18n OK · 48 cases`
- Built `dist/index.html`: the FAQ link resolves to `/help/calendar/phone-calendars/`, and "Two-way sync" is present. "Connected via your iPhone" appears 0 times anywhere in dist.
- `grep -c "on your device only" content/en.json` gives `1`. It is the FAQ sentence "The calendars on your phone show next to the family calendar, on your device only.", which is still true because it is about phone calendars only.
- `git diff --stat` before the commit: 28 files changed, 140 insertions(+), 140 deletions(-), all in `content/*.json`, 5 lines each, nothing else.

## Help impact

none (no help article changed; the FAQ now links to `calendar-phone-calendars`)

## Open items for Ammar

- Deploy the website (`./deploy.sh`).
- Optional: a native check of the Hindi word "कनेक्ट करें" and the short Spanish/Italian card line "Sincronía/Sincronia bidireccional".
- Optional: add `iCloud` to the works strip. This needs a `WORKS_ICONS` entry in `site.config.mjs`.

DONE
