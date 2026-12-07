# 006 — Blog post 30: "FamilyWall Alternative" (6 languages, store buttons)

**Result:** done.
- **Commit:** `13cb820c` feat(blog): post 30 — FamilyWall alternative (6 languages, store buttons), 16 files.
- **Push:** pushed to origin/main (`bcb5240b..13cb820c`). This report follows in its own `docs(report)` commit.
- `./deploy.sh` was NOT run, because Ammar deploys.

**Step 0:** nothing to commit. The tree was clean and level with origin/main, and no commits were held. `static/assets/img/photos/` (the old untracked pictures) stayed out of every commit.

**Prompt 003 check:** `f04ff2eb docs(report): 003-blog-store-badges` is in `git log`, so the run went ahead.

**Sub-agents:** 5, one per language (de nb uk sv nl), all on claude-opus-5-5. All five finished before the build and the commit. Afterwards I checked every file on disk with my own script:
- Both files exist for each language.
- The JSON parses with exactly the 6 keys, 4 FAQ items and 2 CTA `<p>`.
- The tag counts match English: 18 `<p>`, 7 `<h2>`, 27 `<li>`, 6 `<a>`, 20 `<strong>`, 4 `<ul>`, 1 `<ol>`.
- The 6 link addresses are the English ones, except the privacy page, which is per language.
- Both external links have `rel="noopener"`.
- `$44.99`, `$7.99`, `€9.99`, "25 GB", "Standard", "With ads", Home Hub, Daili Plus, Outlook and app.daili.app/board/pair are all there.
- All 8 date mentions are there, the same as English.
- No forbidden word.

## The hero

- **Source:** `Family Planner/marketing/seo/photos/familywall-alternative.jpg` (1920×1280), made with `cwebp -q 80 -resize 1200 0`.
- **Result:** `static/assets/img/blog/familywall-alternative.webp` is **29,128 bytes (29 KB)**. Measured size **1200 × 800** (sips). File mode 644.
- **I looked at it, and the alt text is right.** A boy in a dark winter jacket, carrying a bag, steps from the front door into a light hallway. His father follows him in. There is a wooden chair and a plant on the left. The draft's alt text stays: "A father and his young son coming through the front door of their flat".
- It does not look like its neighbours. Post 28 is a dark kitchen with a man on the phone, and post 29 is a couple on a pink sofa.

## The `BLOG_POSTS` entry (appended at the end of the array)

```js
{
  slug: 'familywall-alternative',
  cluster: 'cozi',
  features: ['family', 'calendar'],
  title: 'FamilyWall Alternative: What Is Free and What Costs Extra',
  description: 'Comparing FamilyWall with other family apps? What its free plan includes, what Premium adds, what daili does differently, and what daili does not do at all.',
  h1: 'Looking for a FamilyWall Alternative? An Honest Comparison',
  published: '2026-12-07',
  updated: '2026-12-07',
  body: 'familywall-alternative.en.html',
  image: '/assets/img/blog/familywall-alternative.webp',
  imageAlt: 'A father and his young son coming through the front door of their flat',
  imageWidth: 1200,
  imageHeight: 800,
  storeBadges: true,
  faq: [ /* the draft's 4 questions and answers, word for word */ ],
  cta: { h2: 'What daili does with this', html: /* the draft's two <p>, word for word */ },
}
```

- `published` and `updated` are the day of the run (2026-12-07), not the draft's 2026-12-04.
- The CTA's html is the two `<p>` only. The build adds "See how Family works in daili →" from `features[0]`, and the store buttons after it.

## Per language: title and first sentence (with an English copy)

| Lang | Title | English copy | First sentence of the body | English copy |
|---|---|---|---|---|
| en | FamilyWall Alternative: What Is Free and What Costs Extra | — | FamilyWall does a lot: a shared calendar, lists, a messenger, a contact book, photo albums and, on Premium, a family locator, a budget and a meal planner. | — |
| de | FamilyWall-Alternative: Was kostenlos ist und was extra kostet | FamilyWall alternative: what is free and what costs extra | FamilyWall kann eine Menge: einen gemeinsamen Kalender, Listen, einen Messenger, ein Adressbuch, Fotoalben und, mit Premium, eine Familienortung, ein Budget und einen Essensplaner. | FamilyWall can do a lot: a shared calendar, lists, a messenger, an address book, photo albums and, with Premium, family locating, a budget and a meal planner. |
| nb | Alternativ til FamilyWall: Hva er gratis, og hva koster ekstra | Alternative to FamilyWall: what is free, and what costs extra | FamilyWall gjør mye: en felles kalender, lister, en meldingsfunksjon, en kontaktbok, fotoalbum og, i Premium, familiesporing, et budsjett og en måltidsplanlegger. | FamilyWall does a lot: a shared calendar, lists, a messaging feature, a contact book, photo albums and, in Premium, family tracking, a budget and a meal planner. |
| uk | Альтернатива FamilyWall: що безкоштовно, а що коштує додатково | FamilyWall alternative: what is free and what costs extra | FamilyWall уміє багато: спільний календар, списки, месенджер, книга контактів, фотоальбоми, а в Premium — геолокація родини, бюджет і планування меню. | FamilyWall can do a lot: a shared calendar, lists, a messenger, a contact book, photo albums, and on Premium — family geolocation, a budget and menu planning. |
| sv | Alternativ till FamilyWall: vad som är gratis och vad som kostar extra | Alternative to FamilyWall: what is free and what costs extra | FamilyWall gör mycket: en delad kalender, listor, en meddelandefunktion, en kontaktbok, fotoalbum och, med Premium, familjelokalisering, en budget och en måltidsplanerare. | FamilyWall does a lot: a shared calendar, lists, a messaging feature, a contact book, photo albums and, with Premium, family locating, a budget and a meal planner. |
| nl | Alternatief voor FamilyWall: wat is gratis en wat kost extra | Alternative for FamilyWall: what is free and what costs extra | FamilyWall doet veel: een gedeelde agenda, lijsten, een messenger, een adresboek, fotoalbums en, met Premium, een gezinslocator, een budget en een menuplanner. | FamilyWall does a lot: a shared calendar, lists, a messenger, an address book, photo albums and, with Premium, a family locator, a budget and a menu planner. |

## The vault sentence and the data-location bullet (with an English copy)

English vault sentence: "daili's vault keeps documents on your phone, offline, never on our servers — safer for a passport scan, but not something the whole family opens from their own phones."

| Lang | Vault sentence | English copy |
|---|---|---|
| de | Der Tresor von daili bewahrt Dokumente auf deinem Handy auf, offline, nie auf unseren Servern — sicherer für einen Pass-Scan, aber nichts, was die ganze Familie auf ihren eigenen Handys öffnet. | daili's vault keeps documents on your phone, offline, never on our servers — safer for a passport scan, but nothing the whole family opens on their own phones. |
| nb | Hvelvet i daili holder dokumentene på telefonen din, uten nett, aldri på serverne våre — tryggere for et skannet pass, men ikke noe hele familien åpner fra sine egne telefoner. | The vault in daili keeps the documents on your phone, without a network (offline), never on our servers — safer for a scanned passport, but not something the whole family opens from their own phones. |
| uk | Сховище daili тримає документи на твоєму телефоні, офлайн, ніколи не на наших серверах — це безпечніше для скану паспорта, але це не те, що вся родина відкриває зі своїх телефонів. | daili's vault keeps documents on your phone, offline, never on our servers — this is safer for a passport scan, but it is not something the whole family opens from their own phones. |
| sv | dailis dokumentvalv sparar dokument på din telefon, offline, aldrig på våra servrar — säkrare för ett inskannat pass, men inget som hela familjen öppnar från sina egna telefoner. | daili's document vault keeps documents on your phone, offline, never on our servers — safer for a scanned passport, but nothing the whole family opens from their own phones. |
| nl | De kluis van daili bewaart documenten op je telefoon, offline, nooit op onze servers — veiliger voor een scan van een paspoort, maar niet iets wat het hele gezin vanaf de eigen telefoon opent. | The vault of daili keeps documents on your phone, offline, never on our servers — safer for a scan of a passport, but not something the whole family opens from their own phone. |

English data-location bullet: "Where data is kept: our app server is in Germany; push messages go through Google's service, which is outside the EU. The details are on our privacy page."

| Lang | Data-location bullet | English copy | Privacy link |
|---|---|---|---|
| de | Wo die Daten liegen: Unser App-Server steht in Deutschland; Push-Nachrichten laufen über den Dienst von Google, der außerhalb der EU liegt. Die Details stehen auf unserer Datenschutzseite. | Where the data is: our app server is in Germany; push messages run through Google's service, which is outside the EU. The details are on our privacy page. | `/datenschutz.html` |
| nb | Hvor dataene ligger: appserveren vår står i Tyskland; push-meldinger går gjennom en tjeneste fra Google, som er utenfor EU. Detaljene står på personvernsiden vår. | Where the data is: our app server is in Germany; push messages go through a service from Google, which is outside the EU. The details are on our privacy page. | `/nb/privacy.html` |
| uk | Де зберігаються дані: сервер нашого застосунку — у Німеччині; push-сповіщення проходять через сервіс Google, який розташований за межами ЄС. Подробиці — на нашій сторінці конфіденційності. | Where data is kept: our app's server is in Germany; push notifications go through Google's service, which is located outside the EU. Details are on our privacy page. | `/uk/privacy.html` |
| sv | Var data lagras: vår appserver finns i Tyskland; pushnotiser går via Googles tjänst, som ligger utanför EU. Detaljerna finns på vår integritetssida. | Where data is stored: our app server is in Germany; push notifications go through Google's service, which is outside the EU. The details are on our privacy page. | `/sv/privacy.html` |
| nl | Waar gegevens bewaard worden: onze appserver staat in Duitsland; pushmeldingen gaan via de dienst van Google, die buiten de EU staat. De details staan op onze privacypagina. | Where data is kept: our app server is in Germany; push notifications go through Google's service, which is outside the EU. The details are on our privacy page. | `/nl/privacy.html` |

In every language the vault sentence keeps "on the phone, offline, never on our servers", and the data bullet keeps both halves (server in Germany; push through Google outside the EU).

**Translation choices to know about** (from the agents' notes; I checked them against the rules):

- **"We make a family planner" (CTA):** the same words as posts 28/29:
  - de "Familienplaner", nb "familiekalender", sv "familjekalender", nl "gezinsplanner".
  - uk "сімейний органайзер". The root "планувальник" appears nowhere.
- **Feature names, from the content files:**
  - Vault: de "Tresor", nb "hvelvet", uk "сховище", nl "kluis".
  - Vault in Swedish: "dokumentvalv" (the app's ARB word). Note that `content/sv.json`'s FAQ says "kassaskåpet", so the Swedish site already uses both words.
  - Wall screen: de "Wandbildschirm", nb "veggskjerm", uk "настінний екран", sv "väggskärm", nl "wandscherm".
  - "Family screen" (the tablet paragraph) in German is "Familienbildschirm". The German home page says "Familienboard".
- **FamilyWall's own features** are named as FamilyWall's, not with daili's words:
  - de "Familienortung", nb "familiesporing", sv "familjelokalisering", nl "gezinslocator", uk "геолокація родини".
  - Daili's missing "location sharing" is a separate word in each language (de "Standortfreigabe", nl "locatie delen", …).
- **Google Calendar:** FAQ 4 uses the local product name in sv ("Google Kalender") and nl ("Google Agenda"). nb keeps "Google Calendar" as `content/nb.json` does. "Google" itself is unchanged everywhere.
- **Swedish possessive:** Swedish writes "dailis" for "daili's" (the normal possessive). The name daili itself is unchanged.
- **GDPR:** in the link text it is "DSGVO" (de) and "AVG" (nl), the local names. The link address stays the English post.
- **Address:** de "du", nb/sv "du", uk "ти", nl "je".
- **Dates:** 3. Dezember 2026 / 16. Oktober 2026 · 3. desember / 16. oktober 2026 · 3 грудня / 16 жовтня 2026 року · 3 december / 16 oktober 2026 (sv, nl).

## Verify (all in the foreground)

- **`npm test`:** all four suites pass.
  - detector OK · 32 cases
  - test-check-help OK · 99 cases
  - help search OK · 48 cases
  - test-blog-i18n OK · 48 cases
- **`npm run build`:** exit 0 on the first run, with 0 fixes needed.
  - It printed `blog: 30 post(s) · /blog/ index · feed.xml (English) · 15 translation(s) · indexes en, de, nb, uk, sv, nl` and `build OK · 4132 pages · 4102 in hreflang clusters`.
  - The guards for FAQ parity, hreflang, the hero, the translations (11/11b/11c/19) and the store buttons all pass.
  - The "54 warning(s)" lines are check-content's length ratios in `content/*.json`. They were there before (same count in runs 004 and 005), and this run did not touch those files.
- **Indexes:** the post is on `/blog/` and on `/de/blog/`, `/nb/blog/`, `/uk/blog/`, `/sv/blog/` and `/nl/blog/`.
- **Feed:** the post is one `<item>` in `/blog/feed.xml` (30 items), and the feed has no language addresses.
- **hreflang:** I counted only the `<link rel="alternate" hreflang>` tags inside `<head>`. Each of the 6 pages has exactly `en de nb uk sv nl x-default` (6 + x-default) and one `<h1>`.
- **Store buttons:** each of the 6 pages has exactly one `post-badges` with 2 buttons. It is the last element of the CTA box, after the feature link.
- **English word count:** I compared the rendered article against the draft from the H1 to the end of the CTA.
  - The rendered article counts the h1, body, FAQ, and the CTA's h2 + two paragraphs. It leaves out the byline, "Keep reading", the feature link and the buttons.
  - Result: **1235 vs 1235 words (0 %)**.
- **Browser at 360 px, light and dark, English and Dutch** (headless Chrome over CDP, transitions off):
  - No sideways scroll (`scrollWidth` 360). The only elements outside the screen are the hidden skip link and the closed language menu, which is normal.
  - The hero loaded (1200×800, shown 324 px wide), with the right alt text in each language.
  - The 22 body bullets and 5 numbered items render as lists.
  - The CTA box shows its two paragraphs, then "See how Family works in daili →" / "Bekijk Gezin in daili →", then the two stacked store buttons inside the box.
  - Dark mode reads fine (light text on the dark green ground).
- **Older posts:** the rendered pages show the new last paragraph and link:
  - `/blog/free-vs-paid-family-apps/`: "For one concrete example of free and paid side by side, see [our FamilyWall alternative comparison]."
  - `/blog/family-organiser-apps-gdpr/`: "For how one well-known family app answers the data-location question, see [our FamilyWall alternative comparison]."
  - In that post the "not legal advice" line is near the top (line 5), not at the end, so the new sentence went at the end as the last `<p>`.
  - Each diff is 2 added lines. Their `updated` dates and everything else are unchanged.
- **Draft copy:** `claude/blog-drafts/030-familywall-alternative.md` is byte-identical to the draft (`cmp`).
- **No `CHANGELOG.md` line,** because this repo has none.

## Links in the body

- **Internal (4, all live):**
  - `/blog/family-organiser-apps-gdpr/`, `/blog/what-to-look-for-family-app/` and `/blog/free-vs-paid-family-apps/`. These are English-only posts, so the translations keep the same addresses.
  - `/privacy.html`, which goes to each language's privacy page (see the table).
- **External (2, `rel="noopener"`):**
  - `https://www.familywall.com/premium.html` on "FamilyWall's pricing page", the first words of the free-plan section.
  - `https://www.familywall.com/privacy.html` on "FamilyWall's privacy policy" in check 5.

## Prose changes for valid HTML

None. Converting the markdown to HTML was mechanical:
- `**…**` became `<strong>`.
- The `-` lists became `<ul>`, and the numbered list became `<ol>`.
- Links became `<a>`, and the draft's wrapped lines were joined.

Not published: the H1 (the template renders it), the line "(The store buttons follow this box …)" and the PUBLISHING NOTES.

## Help impact

none

## Open items for the owner

- Deploy (`./deploy.sh`) when you want the post live.
- Glance at the two translation tables above.
- Optional: the German tablet paragraph says "Familienbildschirm" while the German home page says "Familienboard". Swedish has both "dokumentvalv" (here, from the app) and "kassaskåpet" (site FAQ). Neither is wrong; say if you want one word everywhere.
