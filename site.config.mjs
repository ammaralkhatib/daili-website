// Single source of truth for the whole site. Everything downstream — the locale
// directories, the language picker, the hreflang clusters, the sitemap, the
// detection script's SUPPORTED array — is derived from what is written here.
//
// Adding a language is three edits in this file plus one content/<code>.json.

export const BASE_URL = 'https://daili.app';

/**
 * Locales that are BUILT, in the order they were added.
 *
 * A locale listed here with no content/<code>.json fails tools/check-content.mjs
 * before a single byte is written, so this list can never get ahead of reality.
 *
 * The target is 23. They arrive in batches (see the plan's Phase 5); this array
 * is the switch that ships them.
 */
export const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'nl', 'pt', 'sv', 'da', 'nb', 'pl', 'cs', 'fi', 'tr', 'id', 'ja', 'ko', 'zh-Hans', 'zh-Hant', 'th', 'ru', 'hi', 'ar', 'el', 'uk', 'bg', 'ro', 'sk'];

/** The full 28-locale target, kept here so the endonym map below stays honest. */
export const PLANNED_LOCALES = [
  'en', 'de', 'ja', 'fr', 'ko', 'es', 'zh-Hans', 'zh-Hant', 'it', 'nl', 'pt',
  'sv', 'da', 'nb', 'pl', 'tr', 'ar', 'cs', 'fi', 'th', 'ru', 'id', 'hi',
  'el', 'uk', 'bg', 'ro', 'sk',
];

/**
 * English is served from the root, not from /en/. That keeps the SEO the root
 * has already earned, and makes / the canonical + x-default.
 */
export const DEFAULT_LOCALE = 'en';

/**
 * URL path prefix per locale.
 *
 * Directory names are LOWERCASE on disk ('/zh-hans/'), while the hreflang
 * attribute keeps proper BCP-47 casing ('zh-Hans'). Google is case-insensitive
 * on the attribute; a Linux filesystem is not case-insensitive on the path.
 * Splitting the two removes a whole class of 404.
 */
export const dirFor = (locale) =>
  locale === DEFAULT_LOCALE ? '/' : `/${locale.toLowerCase()}/`;

/**
 * Endonyms — each language's name in that language. NEVER translated.
 *
 * A picker labelled in the current page's language is unreadable to the person
 * trying to escape it. Copied from, and kept in step with, the app's
 * familyplanner-app/lib/core/localization/language_names.dart, which carries the
 * same rule for the same reason.
 */
export const endonyms = {
  en: 'English',
  de: 'Deutsch',
  ja: '日本語',
  fr: 'Français',
  ko: '한국어',
  es: 'Español',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
  it: 'Italiano',
  nl: 'Nederlands',
  pt: 'Português',
  sv: 'Svenska',
  da: 'Dansk',
  nb: 'Norsk',
  pl: 'Polski',
  tr: 'Türkçe',
  ar: 'العربية',
  cs: 'Čeština',
  fi: 'Suomi',
  th: 'ไทย',
  ru: 'Русский',
  id: 'Bahasa Indonesia',
  hi: 'हिन्दी',
  el: 'Ελληνικά',
  uk: 'Українська',
  bg: 'Български',
  ro: 'Română',
  sk: 'Slovenčina',
};

/** Right-to-left locales. Drives <html dir> and the mirrored CSS custom properties. */
export const RTL = new Set(['ar']);

/** Store links live in exactly one place, so fixing one fixes all 23 locales. */
export const stores = {
  ios: {
    url: 'https://apps.apple.com/app/id6800427546',
    // 2026-09-01: the listing went public — v1.2.0 approved and released.
    // Confirmed via itunes.apple.com/lookup?id=6800427546&country=de
    // (`resultCount: 1`). The `available: false` arm stays wired up as the
    // tested off-switch should the listing ever go away again.
    available: true,
    verified: true,
  },
  android: {
    url: 'https://play.google.com/store/apps/details?id=app.daili',
    available: true,
    verified: true,
  },
};

export const contact = {
  email: 'support@daili.app',
  name: 'Ammar Khatib',
  street: 'Kajetan-Sweth-Straße 8',
  city: '6020 Innsbruck',
  country: 'Austria',
};

/**
 * The page manifest. `locales` is either 'all' (every entry in LOCALES) or an
 * explicit list — the legal pages are authoritative in English and German only.
 *
 * `out` is a function of locale so the flat legal paths survive exactly as they
 * are: https://daili.app/privacy.html, /datenschutz.html and /support.html are
 * printed in the live App Store and Play listings and must not move, not even
 * behind a redirect.
 *
 * `cluster` groups pages that are translations of each other for hreflang.
 * Pages in different clusters must never reference each other as alternates.
 */
/**
 * The body map for a legal page that exists in all 23 locales.
 *
 * `build.mjs` resolves a page body as `pg.body[loc]`, so a 23-entry object is
 * all a translated legal page needs — no build change, and a missing file
 * throws at read time rather than rendering an empty page.
 *
 * German is the one exception the map has to spell out: `datenschutz.de.html`
 * and `nutzungsbedingungen.de.html` are AUTHORITATIVE versions with their own
 * filenames, not `privacy.de.html` translations, and renaming them would move
 * nothing on disk but would quietly lose that distinction.
 */
const LEGAL_BODIES = (id, deFile) => Object.fromEntries(
  LOCALES.map((loc) => [loc, loc === 'de' ? deFile : `${id}.${loc}.html`]),
);

export const PAGES = [
  {
    id: 'landing',
    template: 'landing.html',
    locales: 'all',
    cluster: 'landing',
    out: (loc) => (loc === DEFAULT_LOCALE ? 'index.html' : `${loc.toLowerCase()}/index.html`),
    priority: (loc) => (loc === DEFAULT_LOCALE ? '1.0' : '0.9'),
  },
  {
    id: 'support',
    template: 'support.html',
    locales: 'all',
    cluster: 'support',
    out: (loc) => (loc === DEFAULT_LOCALE ? 'support.html' : `${loc.toLowerCase()}/support.html`),
    priority: () => '0.5',
  },
  // Privacy and Terms are the only legal pages that exist in every locale. The
  // English text is the binding one and every other language says so in its
  // first paragraph (`p.translated`, written into the body files, checked by
  // tools/check-legal.mjs) — which is what makes shipping 23 translations of a
  // legal document defensible at all.
  //
  // The two English and the two German URLs are FLAT and must never move: they
  // are printed in the live store listings. Everything else lives under its
  // locale directory. Same cluster names as before, so the hreflang set grows
  // from 2 members to 23 with no other change.
  {
    id: 'privacy',
    template: 'legal.html',
    locales: 'all',
    cluster: 'privacy',
    body: LEGAL_BODIES('privacy', 'datenschutz.de.html'),
    out: (loc) => (loc === 'en' ? 'privacy.html' : loc === 'de' ? 'datenschutz.html' : `${loc.toLowerCase()}/privacy.html`),
    priority: () => '0.3',
  },
  {
    id: 'terms',
    template: 'legal.html',
    locales: 'all',
    cluster: 'terms',
    body: LEGAL_BODIES('terms', 'nutzungsbedingungen.de.html'),
    out: (loc) => (loc === 'en' ? 'terms.html' : loc === 'de' ? 'nutzungsbedingungen.html' : `${loc.toLowerCase()}/terms.html`),
    priority: () => '0.3',
  },
  {
    id: 'whats-new',
    template: 'whats-new.html',
    locales: ['en', 'de'],
    cluster: 'whats-new',
    // EN + DE only, deliberately: a release-notes page in 23 languages would
    // cost 23 translations every release, forever. The legal pages already
    // establish that the site can carry an en+de-only cluster.
    body: { en: 'changelog/whats-new.en.html', de: 'changelog/whats-new.de.html' },
    // Per-locale meta, so `meta` is a function here where the blog's is a plain
    // object. build.mjs resolves either.
    meta: (loc) => WHATS_NEW[loc],
    out: (loc) => (loc === 'en' ? 'whats-new.html' : 'neuigkeiten.html'),
    priority: () => '0.4',
  },
  {
    id: 'impressum',
    template: 'legal.html',
    locales: ['de'],
    cluster: null, // single-language legal notice: no hreflang set, noindex, not in sitemap
    noindex: true,
    body: { de: 'impressum.de.html' },
    // A German literal, not content keys: the page exists in German only.
    meta: { title: 'Impressum — Daili', description: 'Wer hinter Daili steht: Medieninhaber, Anschrift und Kontakt nach § 5 ECG und § 25 MedienG.' },
    out: () => 'impressum.html',
  },
  {
    id: 'notfound',
    template: '404.html',
    locales: ['en'],
    cluster: null,
    noindex: true,
    out: () => '404.html',
  },
];

/**
 * The blog's author. One person, one place: the byline the template prints and
 * the `author` in every post's Article JSON-LD read from this object, so they
 * cannot disagree with each other.
 */
export const BLOG_AUTHOR = { name: 'Ammar Khatib', url: '/impressum.html' };

/**
 * The blog's topic clusters, from claude/blog-seo-plan-2026-09.md section 1.
 * Key = the id a post carries, value = how it would be displayed.
 *
 * Nothing renders this yet. It is recorded now because tagging a post costs one
 * word while the post is being written and is archaeology afterwards — and
 * because /blog/ will want to group by it once there are enough posts for
 * grouping to look deliberate rather than broken. build.mjs throws on a
 * `cluster` that is not a key here, so a typo cannot create a silent sixth
 * cluster of one.
 */
export const BLOG_CLUSTERS = {
  documents: 'Family documents',
  cozi: 'Leaving Cozi',
  adoption: 'Getting the family to use it',
  privacy: 'Privacy and children’s data',
  devices: 'Mixed-device households',
};

/**
 * The post manifest — one object per post, and the ONLY place a post is
 * defined. Same contract PAGES has for pages: structure and identity here,
 * prose in blog/<body>.
 *
 * `slug` is the URL. It NEVER changes once a post is published.
 *
 * `faq` lives here and nowhere else. templates/blogpost.html renders the
 * visible FAQ from this array and build.mjs's renderHead builds the FAQPage
 * JSON-LD from the same array, so the markup and the visible text are the same
 * strings by construction. Google requires FAQ markup to match visible text
 * exactly, and the only way to guarantee that is to never type a question
 * twice — the landing page's FAQ is wired the same way for the same reason.
 *
 * `features` (required, 1–2 slugs) names the HOME_FEATURES entries with
 * `page: true` the post is about; the FIRST is the primary. It drives every
 * link between the blog and the feature pages (2026-10-20/002): a feature
 * page lists the 3 newest tagged posts that exist in its language, the post's
 * CTA box links to /features/<primary>/ in the post's language, and "Keep
 * reading" picks 2 posts of the same language sharing the primary, then the
 * same `cluster`. build.mjs throws on a slug that has no page, like
 * it does for an unknown `cluster`.
 *
 * `storeBadges: true` (optional, default off) → the App Store + Google Play buttons at the end of the CTA box (for posts aimed at people ready to download).
 *
 * `title` and `h1` are deliberately allowed to differ: the title tag is
 * competing in a search result, the H1 is being read on the page.
 *
 * `imageWidth`/`imageHeight` are the intrinsic pixels, measured from the file,
 * exactly as IMAGE_SIZES above records them for the app screenshots. They are
 * what stops the hero shifting the layout while it loads.
 *
 * A post that exists in English only builds with `cluster: null` (see
 * build.mjs): no hreflang at all. A post with a translation (BLOG_LOCALES
 * below) forms its own cluster of exactly its languages. A blog page never
 * claims a landing page or another post as its hreflang alternate.
 *
 * The words here are the English ones. A translation never repeats this
 * entry: blog/<slug>.<loc>.json holds only the translated words.
 */
export const BLOG_POSTS = [
  {
    slug: 'where-to-store-important-family-documents',
    cluster: 'documents',
    features: ['documents'],
    title: 'Where to Store Important Family Documents: Safe or Phone?',
    description: 'Fireproof safe, cloud drive or your phone? Compare the three ways families store passports, birth certificates and insurance papers — and when each one fails.',
    h1: 'Where to Store Important Family Documents (Safe, Cloud, or Phone?)',
    published: '2026-09-02',
    updated: '2026-09-02',
    body: 'where-to-store-important-family-documents.en.html',
    image: '/assets/img/blog/where-to-store-important-family-documents.webp',
    imageAlt: 'Several EU passports and travel documents fanned out on a grey fabric surface',
    imageWidth: 1200,
    imageHeight: 801,
    faq: [
      {
        q: 'Is a photo of a passport legally valid?',
        a: 'Usually not as proof of identity. A copy is for reference — giving a hospital your insurance number, giving an airline a document number, proving to yourself which passport expires when. For anything official, you still need the original. That is exactly why copies and originals live in different places.',
      },
      {
        q: 'Where should the originals live?',
        a: 'In one place, and everyone who might need them should know where. A rated safe at home is right for most families because it stays accessible. A bank box is better protection but worse access; use it for things you will not need at short notice.',
      },
      {
        q: 'Do I need a safe AND a cloud folder AND the phone copies?',
        a: 'No. Most families need two: something that protects the originals, and one place that gives instant access. The phone set is small enough that adding it takes an evening, and it is the half most households are missing.',
      },
    ],
    // The closing CTA. It is per-post prose, not boilerplate — it names what
    // this particular article was about — so it lives with the post rather than
    // being hard-coded into a template twenty posts have to share.
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili has a documents vault built for exactly the second half of this article. Files you put in it are stored <strong>on your device</strong> — unless you share a folder with your family (then end-to-end encrypted), they are never uploaded to our servers and are not part of any backup we hold. That means they are there with no signal, and they are not sitting in a company's cloud waiting on an account password.</p>
<p>It also means the vault is not a backup. Your originals still need the safe, and anything irreplaceable still needs a copy somewhere else. The vault is the ten-second answer, not the fire answer.</p>
<p class="post-cta-link"><a href="/">See how the documents vault works →</a></p>`,
    },
  },
  {
    slug: 'digital-family-emergency-binder',
    cluster: 'documents',
    features: ['documents'],
    title: 'The Digital Family Emergency Binder: What Goes In It',
    description: 'The paper emergency binder has one flaw — it is at home. How to build a digital version you actually carry, what belongs in it, and what must stay on paper.',
    h1: 'The Digital Family Emergency Binder',
    published: '2026-09-03',
    updated: '2026-09-03',
    body: 'digital-family-emergency-binder.en.html',
    image: '/assets/img/blog/digital-family-emergency-binder.webp',
    imageAlt: 'A woman filing a page into a ring binder at a white desk, with a smartphone and a cup of coffee beside her',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Should I keep a paper binder as well?',
        a: 'Yes, for the top two tiers. Certificates, deeds, wills and insurance policies need to survive as originals, and paper in a rated safe does that better than anything digital. The digital binder is not a replacement for the safe — it is the half the safe was never able to do.',
      },
      {
        q: 'Is a phone safe enough for these documents?',
        a: 'For tier-three copies, yes, provided the phone is locked with a passcode or biometrics and the files are not sitting loose in the camera roll where they end up in shared albums and automatic cloud backups. Keep them somewhere separate and named. And leave out anything that works on its own for a thief: card numbers, passwords, signed blank forms.',
      },
      {
        q: 'What if my phone is destroyed in the same emergency?',
        a: 'That is exactly why the other adult has a copy, and why the originals are in the safe. The binder is one of three places, not the only one. If all three go at once, you have a much larger problem than paperwork — and the certificates in the safe are the ones you will actually need to rebuild from.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili's documents vault is built for the second half of this article. Files you put in it are stored <strong>on your device</strong> — unless you share a folder (then end-to-end encrypted), never uploaded to our servers, and not part of any backup we hold. So they open in airplane mode, in a hospital basement, abroad with the data switched off.</p>
<p>That also means the vault is not a backup. Your originals still belong in the safe, and the other adult still needs their own copy. The vault is the part that is in your pocket.</p>
<p class="post-cta-link"><a href="/">See how the documents vault works →</a></p>`,
    },
  },
  {
    slug: 'family-document-checklist',
    cluster: 'documents',
    features: ['documents'],
    title: 'The Family Document Checklist: 27 Papers to Have Ready',
    description: 'A room-by-room checklist of the 27 documents every household needs to find fast — identity, medical, money, property, school — and which need the original.',
    h1: 'The Family Document Checklist: 27 Papers Every Household Should Have Ready',
    published: '2026-09-04',
    updated: '2026-09-04',
    body: 'family-document-checklist.en.html',
    image: '/assets/img/blog/family-document-checklist.webp',
    imageAlt: 'A hand ticking off items on a handwritten checklist in a notebook',
    imageWidth: 1200,
    imageHeight: 675,
    // The one post on the blog that is literally a list of named things, so it
    // is the one post where ItemList is a description rather than decoration.
    // Declaring the list's NAME here is the whole opt-in: renderHead reads the
    // 27 items back out of the rendered body (see the ol.doc-checklist blocks
    // in blog/family-document-checklist.en.html) rather than taking a second
    // copy of them here, for the same reason `faq` is never typed twice.
    itemList: 'The family document checklist — 27 documents every household should have ready',
    faq: [
      {
        q: 'How often should I update this?',
        a: 'Once a year is enough for the list as a whole. Two things need updating the day they change: the medication page and anyone\'s insurance card. Everything else can wait for the annual pass.',
      },
      {
        q: 'What if I am renting?',
        a: 'Items 19 and 20 become the tenancy agreement and your deposit paperwork, and contents insurance matters more, not less — the building is insured by the landlord, everything inside it is not. The rest of the list is unchanged.',
      },
      {
        q: 'Do I need originals, or are copies enough?',
        a: 'It depends on the tier. Certificates need originals. Contracts, policies and wills need an original or a certified copy. For everything in the third tier a plain copy does the job, which is why that tier is the one worth having on your phone.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili has a documents vault for the instant set — the six or seven files you need at a school office or a hospital desk. Files in it are stored <strong>on your device</strong>: unless you share a folder (then end-to-end encrypted), never uploaded to our servers, not part of any backup we hold. They open with no signal.</p>
<p>It is not a filing cabinet and it is not a backup. The originals still belong in the safe. The vault is the part you carry.</p>
<p class="post-cta-link"><a href="/">See how the documents vault works →</a></p>`,
    },
  },
  {
    slug: 'shared-family-calendar-rules',
    cluster: 'adoption',
    features: ['calendar'],
    title: '7 Rules for a Shared Family Calendar That Everyone Follows',
    description: 'Most shared calendars fail on habits, not features. Seven house rules — who adds what, how far ahead, what a colour means — that keep a family calendar trusted.',
    h1: '7 Rules for a Shared Family Calendar Everyone Actually Follows',
    published: '2026-09-05',
    updated: '2026-09-05',
    body: 'shared-family-calendar-rules.en.html',
    image: '/assets/img/blog/shared-family-calendar-rules.webp',
    imageAlt: 'A large family gathered around a laid dinner table at home, one man talking to the group',
    imageWidth: 1200,
    imageHeight: 801,
    faq: [
      {
        q: 'What if one person refuses to use it?',
        a: 'Then you have a relationship conversation, not a calendar problem, and no app fixes it. What does help: stop reminding them verbally. Every time you relay what is on the calendar, you prove they do not need to open it. Let one small thing be missed. That is uncomfortable, and it is usually the only thing that works.',
      },
      {
        q: 'How much detail is too much?',
        a: 'If an event needs scrolling to read, it is too much. When, where, who, and anything a stand-in would need. Everything else — the address you already know, the kit list, the group chat context — belongs in a note or nowhere.',
      },
      {
        q: 'Should children be able to add events?',
        a: 'Yes, from about ten. A child who can add their own football match is a child who has some ownership of the family\'s time, and it is one fewer thing routed through an adult. Expect a few mistakes and some very optimistic entries. That is a small price.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili gives every family member their own colour, so rule 4 works without anyone maintaining a legend. Events carry a place, an end time and the person responsible, and there is no limit on how far ahead you can look — which is what rule 6 needs.</p>
<p>The rules matter more than the app. If you follow all seven in a shared Google Calendar, that works too.</p>
<p class="post-cta-link"><a href="/">See how the family calendar works →</a></p>`,
    },
  },
  {
    slug: 'cozi-free-plan-what-you-get',
    cluster: 'cozi',
    features: ['calendar'],
    title: 'What Cozi\'s Free Plan Actually Includes in 2026',
    description: 'Cozi now has three tiers, not two. What free really gives you, what the 30-day calendar limit is, and why so many 2026 blog posts get the timeline wrong.',
    h1: 'What Cozi\'s Free Plan Actually Includes in 2026',
    published: '2026-09-06',
    updated: '2026-09-06',
    body: 'cozi-free-plan-what-you-get.en.html',
    image: '/assets/img/blog/cozi-free-plan-what-you-get.webp',
    imageAlt: 'A father checking his phone in the kitchen while his children eat breakfast',
    imageWidth: 1200,
    imageHeight: 801,
    faq: [
      {
        q: 'Is Cozi still free in 2026?',
        a: 'Yes. There is a free plan with a shared calendar, shopping and to-do lists and a recipe box. What is limited on free is how far ahead you can add and view events, month view on mobile, calendar search, reminders beyond one per event, and an ad-free experience.',
      },
      {
        q: 'When did Cozi change its free plan?',
        a: 'The user reports cluster in May 2024, not 2026. We found no announcement from Cozi at any point, which is why the change surprised people. Posts dated 2026 claiming a fresh paywall are re-dating a two-year-old change.',
      },
      {
        q: 'Is Cozi Gold worth $39?',
        a: 'If your family plans further than a month ahead, probably yes — it is one subscription for everyone and it removes the limit that causes most of the complaints. If you only ever use this week, free is genuinely fine.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>We make a family planner, so treat this as interested rather than neutral. Two things we can state plainly: daili does not limit how far ahead you can look, and there are no ads on any plan.</p>
<p>Cozi is a good app with a large, happy user base. If it fits your family, use it.</p>
<p class="post-cta-link"><a href="/">See what daili includes →</a></p>`,
    },
  },
  {
    slug: 'what-to-leave-with-a-babysitter',
    cluster: 'documents',
    features: ['documents'],
    title: 'What to Leave with a Babysitter or Grandparent',
    description: 'The one-page handover every sitter needs: contacts, medical details, routines, house rules and the permissions they need — plus what to deliberately leave out.',
    h1: 'What to Leave with a Babysitter or Grandparent for a Weekend Away',
    published: '2026-09-07',
    updated: '2026-09-07',
    body: 'what-to-leave-with-a-babysitter.en.html',
    image: '/assets/img/blog/what-to-leave-with-a-babysitter.webp',
    imageAlt: 'A grandmother sitting with two grandchildren as they draw at a table',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'What does a grandparent need that a paid sitter does not?',
        a: 'Less instruction and more updates. Grandparents know how to look after children; what they need is what has changed since they last did it — current allergies, current bedtime, current rules — plus a clear line about medication.',
      },
      {
        q: 'How much medical detail is appropriate?',
        a: 'Enough to act on, no more. Allergies and what to do, current medication with doses, what has been given today, what is allowed for ordinary aches, and the GP\'s number. Not a full history, and nothing about a diagnosis a carer does not need in order to keep your child safe.',
      },
      {
        q: 'Do I need all this for one evening out?',
        a: 'No. For a few hours: your numbers, one nearby adult, allergies and medication, bedtime, and the wifi. The full page is for overnight and longer, when the sitter has to make decisions without you.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>The handover page is the sort of thing you write once and then cannot find. Keep the filled-in version in daili's documents vault with the insurance card and the vaccination record, and it is <a href="/blog/digital-family-emergency-binder/">on your phone next time</a> — including the version you can send to a sitter in seconds.</p>
<p>Vault files are stored <strong>on your device</strong>: unless you share a folder or album (then end-to-end encrypted), never uploaded to our servers, and not part of any backup we hold.</p>
<p class="post-cta-link"><a href="/">See how the documents vault works →</a></p>`,
    },
  },
  {
    slug: 'nobody-uses-the-family-calendar-app',
    cluster: 'adoption',
    features: ['calendar'],
    title: 'Nobody in My Family Uses the Calendar App — 5 Reasons Why',
    description: 'You installed it, added everything, and you are still the only one who opens it. The five reasons family apps get abandoned, and the fix for each one.',
    h1: 'Nobody in My Family Uses the Calendar App',
    published: '2026-09-08',
    updated: '2026-09-08',
    body: 'nobody-uses-the-family-calendar-app.en.html',
    image: '/assets/img/blog/nobody-uses-the-family-calendar-app.webp',
    imageAlt: 'A tired mother working at a laptop while her children play around her',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Should I just go back to a paper calendar on the fridge?',
        a: 'For some households, genuinely yes. A fridge calendar has one enormous advantage: it is visible without anyone deciding to look. Its limits are that only people standing in the kitchen can see it and only one person tends to write on it. Many families end up with both — the wall calendar as the ambient display, the app as the thing that reaches the parent who is not at home.',
      },
      {
        q: 'How long before a new habit sticks?',
        a: 'Two weeks of daily use is the realistic marker, and the signal is not enthusiasm — it is somebody else entering something without being asked. If that has not happened by week two, adding features will not fix it.',
      },
      {
        q: 'What if only one child refuses?',
        a: 'Usually a teenager, and usually about privacy rather than the app. It is worth asking directly whether they mind everyone seeing everything they do. Many family apps allow private events; agreeing that some of their life stays theirs tends to end the resistance quickly.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Nothing here is specific to daili — the restart works in any app, including the one you already have.</p>
<p>Two things we did build for reason 3: notifications are off by default and set per person, so nobody gets pinged for events that are not theirs. And there is no limit on how far ahead you can look, which is what makes the fortnightly review worth doing.</p>
<p class="post-cta-link"><a href="/">See how the family calendar works →</a></p>`,
    },
  },
  {
    slug: 'documents-to-keep-on-your-phone',
    cluster: 'documents',
    features: ['documents'],
    title: 'The 6 Documents to Keep on Your Phone for Your Kids',
    description: 'Six documents worth having on your phone before you need them — insurance card, vaccination record, consent letter and three more. Plus three to never keep there.',
    h1: 'When the School Calls: The 6 Documents to Keep on Your Phone',
    published: '2026-09-09',
    updated: '2026-09-09',
    body: 'documents-to-keep-on-your-phone.en.html',
    image: '/assets/img/blog/documents-to-keep-on-your-phone.webp',
    imageAlt: 'A woman standing in a kitchen taking a phone call, one hand to her chest, looking concerned',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Is a photo accepted at a hospital?',
        a: 'For information, almost always — a number to read, an allergy to check, a vaccination date to confirm. For proof of identity, usually not; that still needs the original. The copies on your phone are for answering questions quickly, not for proving who you are.',
      },
      {
        q: 'What if my phone is locked and I am not there?',
        a: 'Then these files do not help, and that is the point of the consent letter and the emergency contact. Most phones also have a medical ID or emergency information screen reachable from the lock screen — put the allergy line and one phone number there. It is the one thing that works without you.',
      },
      {
        q: 'Should my teenager have these too?',
        a: 'From secondary school age, yes — their own insurance card, their own allergy page, and your number. A teenager at a sports fixture forty minutes away is exactly the case this list is for, and they are the one holding a phone.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili's documents vault holds this set. Files in it are stored <strong>on your device</strong> — unless you share a folder (then end-to-end encrypted), never uploaded to our servers, and not part of any backup we hold. So they open in airplane mode, in a hospital basement, or abroad with data off.</p>
<p>That also means it is not a backup. The originals still belong somewhere safe.</p>
<p class="post-cta-link"><a href="/">See how the documents vault works →</a></p>`,
    },
  },
  {
    slug: 'family-app-children-data',
    cluster: 'privacy',
    features: ['family'],
    title: 'Where Does Your Family App Store Your Children\'s Data?',
    description: 'Family apps hold your children\'s schedules, schools and photos. Six questions to ask before you invite your kids in — and how to find the real answers.',
    h1: 'Where Does Your Family App Store Your Children\'s Data?',
    published: '2026-09-10',
    updated: '2026-09-10',
    body: 'family-app-children-data.en.html',
    image: '/assets/img/blog/family-app-children-data.webp',
    imageAlt: 'A woman sitting beside her young son while he uses a tablet',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Are family calendar apps safe for children?',
        a: 'Most are, in the ordinary sense that they are not doing anything sinister. The question worth asking is narrower: how much do they collect, where does it live, and can you get it back or delete it. An app that answers all three clearly is usually a safe bet regardless of size.',
      },
      {
        q: 'What is the difference between encrypted and on-device?',
        a: 'Encrypted usually means the company holds your file in a scrambled form and can unscramble it. On-device means the file never left your phone. Both are reasonable; only one removes the company from the picture entirely.',
      },
      {
        q: 'Should I use my child\'s real name in a family app?',
        a: 'For a shared calendar, a first name is usually enough, and there is no benefit to a full legal name. Save the full details for the places that genuinely need them — school forms, medical records — rather than every app the family uses.',
      },
    ],
    // Every line below is checkable against /privacy.html — that is the whole
    // point of this box, and of the post it closes. Do not add a claim here
    // that is not written there; in particular the Firebase sentence must stay
    // beside "Germany", because "EU-hosted" on its own is a half-truth.
    cta: {
      h2: 'What daili does with this',
      html: `<p>Since this article is a list of questions, here are our own answers, so you can hold us to the same standard.</p>
<p><strong>Server:</strong> Germany, with Host Europe GmbH. <strong>Firebase</strong> (Google) handles Google and Apple sign-in and push notifications, and processes limited technical data such as device tokens outside the EU under standard contractual clauses. Both halves are true and we would rather say both.</p>
<p><strong>Funding:</strong> free today, with no ads, no advertising networks, no data sold, and no analytics on this website — no cookies either. By our own question 2 that should make you suspicious, so: daili is free because it is new and small, and if we ever add paid extras, everything free today stays free for the people already here.</p>
<p><strong>Export:</strong> there is a data export endpoint.</p>
<p><strong>Deletion:</strong> account deletion with a 30-day grace period, then a hard delete.</p>
<p><strong>Photos and documents:</strong> the vault is stored <strong>on your device</strong>. Unless you share a folder or album (then end-to-end encrypted), vault files are never uploaded to our servers and are not in any backup we hold.</p>
<p class="post-cta-link"><a href="/privacy.html">Read our privacy policy →</a></p>`,
    },
  },
  {
    slug: 'get-partner-to-use-family-calendar',
    cluster: 'adoption',
    features: ['calendar'],
    title: 'How to Get Your Partner to Use the Family Calendar',
    description: 'Nagging does not work and neither does a better app. Six things that do — starting with giving up the habit that keeps you as the family\'s only scheduler.',
    h1: 'How to Get Your Partner to Actually Use the Family Calendar',
    published: '2026-09-11',
    updated: '2026-09-11',
    body: 'get-partner-to-use-family-calendar.en.html',
    image: '/assets/img/blog/get-partner-to-use-family-calendar.webp',
    imageAlt: 'A couple standing indoors looking at one phone together, one of them pointing at the screen',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'What if they genuinely will not engage at all?',
        a: 'Then stop investing effort in adoption and use the calendar for yourself. It still reduces your own load. Keep one shared list — usually shopping — because that one has an immediate payoff for everyone, and leave the rest. A calendar one person actually uses beats a shared one nobody does.',
      },
      {
        q: 'Is it fair to let something be missed?',
        a: 'Only if it is small and no child bears the cost. A missed swimming lesson is a lesson. A missed hospital appointment is not a teaching tool, it is a consequence for someone who did not choose any of this. Keep the stakes on the adults.',
      },
      {
        q: 'Does a wall calendar work better for some people?',
        a: 'Often, yes. A paper calendar in the kitchen is visible without anyone deciding to look, which is its enormous advantage. Plenty of households run both — paper for ambient awareness, the app for the parent who is not in the kitchen. That is not a failure, it is a sensible split.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Two things here are product decisions rather than advice. Notifications are off by default and set per person, so nobody gets pinged for events that are not theirs — that is point 4 handled before it becomes a problem. And adding an event is deliberately short, because point 5 is where most shared calendars are lost.</p>
<p>The rest of this article works in any app, including the one you already have.</p>
<p class="post-cta-link"><a href="/">See how the family calendar works →</a></p>`,
    },
  },
  {
    slug: 'medical-consent-grandparents-babysitting',
    cluster: 'documents',
    features: ['documents'],
    title: 'Medical Consent for Grandparents Babysitting: What You Need',
    description: 'What a carer can and cannot authorise, what a consent letter should say, and where to keep it so it is there at the hospital desk. With a template.',
    h1: 'Medical Consent for Grandparents Babysitting: What You Actually Need',
    published: '2026-09-12',
    updated: '2026-09-12',
    body: 'medical-consent-grandparents-babysitting.en.html',
    image: '/assets/img/blog/medical-consent-grandparents-babysitting.webp',
    imageAlt: 'A hand signing printed documents with a pen on a dark wooden table',
    imageWidth: 1200,
    imageHeight: 800,
    // No `itemList` here, and deliberately no HowTo anywhere: a legal-adjacent
    // document is not a set of steps, and marking one up as a procedure claims
    // more for it than the post is willing to say. Article + FAQPage only.
    faq: [
      {
        q: 'Is a consent letter legally binding?',
        a: 'That depends on the country, and often it is better described as evidence of your wishes than as a binding instrument. Its practical value — making a clinic\'s own policy easy to apply and removing a delay at the desk — does not depend on that distinction.',
      },
      {
        q: 'Do grandparents need one for a single evening?',
        a: 'No. For a few hours nearby, contact numbers, allergies and medication are enough. The letter is for overnight stays and weekends, where a decision might have to be made without you on the phone.',
      },
      {
        q: 'Does a hospital have to honour it?',
        a: 'Not automatically. Hospitals apply their own policies and their own clinical judgement, and in an emergency they treat regardless. The letter makes the non-urgent situations easier, which is most of them.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Write it once, then keep the signed copy in daili's documents vault with the insurance card and the vaccination record. It is on your phone when a clinic asks, and you can send it in seconds.</p>
<p>Vault files are stored <strong>on your device</strong> — unless you share a folder or album (then end-to-end encrypted), never uploaded to our servers and not part of any backup we hold.</p>
<p class="post-cta-link"><a href="/">See how the documents vault works →</a></p>`,
    },
  },
  {
    slug: 'mixed-iphone-android-family-calendar',
    cluster: 'devices',
    features: ['calendar'],
    title: 'Shared Calendar for iPhone and Android: What Works for a Family',
    description: 'A shared calendar for iPhone and Android: Apple Family Sharing stops at Android, Google needs Google accounts. The four options that work, and where each fails.',
    h1: 'A Shared Family Calendar for iPhone and Android',
    published: '2026-09-13',
    updated: '2026-12-21',
    body: 'mixed-iphone-android-family-calendar.en.html',
    image: '/assets/img/blog/mixed-iphone-android-family-calendar.webp',
    imageAlt: 'A couple sitting together on a sofa at home, each using their own phone',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Can I share my iPhone calendar with someone who has an Android phone?',
        a: 'Only to look at. A public iCloud calendar link can be opened on Android, but Apple says subscribers can view it and cannot change it. For a calendar both of you can add to, use a shared Google Calendar or a family app that runs on both phones.',
      },
      {
        q: 'What is the simplest shared calendar for a family with iPhone and Android?',
        a: 'One shared Google Calendar, when everyone has a Google account: it is built into Android and can be added to the iPhone. When a child is under the Google account age in your country, or you also want shared lists, a family app that runs on both phones is simpler.',
      },
      {
        q: 'Can an Android user join Apple Family Sharing?',
        a: 'No. Apple requires a personal Apple Account signed in to iCloud, and there is no Android client. This is not a setting you have missed.',
      },
      {
        q: 'Why does a shared calendar take so long to update?',
        a: 'If it is a subscribed calendar (an ICS feed), the receiving app only refreshes periodically, and Google does not publish how often. If it is a genuinely shared calendar where you have edit rights, updates should be quick — so a long delay usually means you are subscribed to a feed rather than sharing a calendar, which are different things.',
      },
      {
        q: 'Do we all need the same app?',
        a: 'For a calendar everyone can add to, effectively yes — everyone needs to be in the same system, whether that is a Google calendar or a family app. What you do not need is the same phone.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili runs on iOS and Android, and both are the same app: everyone in the family can add, edit and see the same events, shopping lists and to-dos, whichever phone they have. There is no read-only tier for the person on the wrong platform.</p>
<p>It can also subscribe to external calendars, so school terms and fixtures land in the same place as everything else.</p>
<p class="post-cta-link"><a href="/">See how it works on both platforms →</a></p>`,
    },
  },
  {
    slug: 'switch-family-app-without-losing-lists',
    cluster: 'cozi',
    features: ['lists', 'todos'],
    title: 'Switch Family Apps Without Losing Your Lists',
    description: 'Calendars move with a feed. Shopping lists, to-dos and recipes do not. A step-by-step switch plan that keeps both apps running until the new one is trusted.',
    h1: 'Switch Family Apps Without Losing Your Lists',
    published: '2026-09-14',
    updated: '2026-09-14',
    body: 'switch-family-app-without-losing-lists.en.html',
    image: '/assets/img/blog/switch-family-app-without-losing-lists.webp',
    imageAlt: 'A mother and daughter shopping together in a supermarket aisle',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'How long should I run both apps?',
        a: 'Two weeks is enough for most families. Longer than three and you have two live systems rather than a transition, which is worse than either app on its own.',
      },
      {
        q: 'What if my partner keeps using the old one?',
        a: 'Expect it for the first week — it is habit, not resistance. Move their entries across and tell them you did, without making it a thing. If it is still happening in week three, the problem is adoption rather than migration, and that is a different conversation.',
      },
      {
        q: 'Can I import a CSV of my lists?',
        a: 'Rarely. Most family apps have no list import. Copy-and-paste from a printed or web view is the realistic route, which is why moving only active items matters — you are doing this by hand.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili can subscribe to an external calendar feed, so the calendar half of the overlap plan works without re-typing. Lists are the part you move by hand, in daili as anywhere else — which is why the advice above is to move only what is still alive.</p>
<p class="post-cta-link"><a href="/">See how shared lists work →</a></p>`,
    },
  },
  {
    slug: 'teenagers-private-events-family-calendar',
    cluster: 'adoption',
    features: ['calendar', 'family'],
    title: 'Should Teenagers Have Private Events on the Family Calendar?',
    description: 'Where the line sits between coordinating and monitoring — what to insist on, what to let go, and how to set it up so the argument happens only once.',
    h1: 'Should Teenagers Have Private Events on the Family Calendar?',
    published: '2026-09-15',
    updated: '2026-09-15',
    body: 'teenagers-private-events-family-calendar.en.html',
    image: '/assets/img/blog/teenagers-private-events-family-calendar.webp',
    // Describes the photo, not the post, and not the relationship: a woman
    // watching from across a room is what is in the frame. The draft's front
    // matter said "living room" and "her mother standing behind her"; neither
    // survives looking at the file.
    imageAlt: 'A teenage girl sitting on a bed looking at her phone, with a woman standing across the room watching her',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Should a 13-year-old have a private calendar?',
        a: 'Usually partial rather than full: private events allowed, time blocks still visible, and anything needing a lift or money stays open. Thirteen is a good age to start practising the arrangement while most plans still involve you anyway.',
      },
      {
        q: 'What if they hide something important?',
        a: 'Then the arrangement gets revisited, calmly and once. But be careful about reading a private block as concealment — a teenager wanting privacy about an ordinary evening is developmentally normal, not evidence of a problem.',
      },
      {
        q: 'Can I see the location without seeing the event?',
        a: 'That is exactly what a time block with a rough area does, and it is the honest middle ground. Live location tracking is a different thing with a different weight, and it deserves its own conversation rather than being folded silently into the calendar.',
      },
    ],
    // States a feature and stops. An article about a family's trust boundaries
    // that ends with a hard sell reads badly and deservedly; do not expand this.
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili has private events and per-person roles, so a teenager can hold their own account and mark an event private while it still occupies a visible block in the family week. That is the arrangement this article describes, without anyone having to police it.</p>
<p class="post-cta-link"><a href="/">See how member roles work →</a></p>`,
    },
  },
  {
    slug: 'family-organiser-apps-gdpr',
    cluster: 'privacy',
    features: ['family'],
    title: 'Family Organiser Apps and GDPR: What Parents Should Ask',
    description: 'GDPR gives you six concrete rights over your family\'s data, and children get extra protection. How to test whether a family app actually honours any of them.',
    h1: 'Family Organiser Apps and GDPR: What Parents in Europe Should Ask',
    published: '2026-09-16',
    updated: '2026-09-16',
    body: 'family-organiser-apps-gdpr.en.html',
    image: '/assets/img/blog/family-organiser-apps-gdpr.webp',
    imageAlt: 'A woman reading printed papers beside an open laptop at a kitchen table',
    imageWidth: 1200,
    imageHeight: 895,
    faq: [
      {
        q: 'Does GDPR apply to a US family app?',
        a: 'Generally yes, if it offers its service to people in the EU. Where the company is based does not remove the obligation. What differs is how easy it is to enforce in practice, which is a real consideration.',
      },
      {
        q: 'Can I demand my child\'s data be deleted?',
        a: 'You can make the request as the holder of parental responsibility. Erasure is not absolute — a company may keep data where it has a legal reason to — but for a family calendar there is rarely such a reason, so a refusal deserves a follow-up question.',
      },
      {
        q: 'Is a parent\'s consent enough for a child\'s account?',
        a: 'Under Article 8, where consent is the legal basis, yes — consent given or authorised by the holder of parental responsibility is what the law asks for below the applicable age. The company is also expected to make reasonable efforts to verify that.',
      },
    ],
    // Every line here is checkable against /privacy.html, and the Firebase
    // sentence stays next to "Germany" for the same reason it does on post 9:
    // "EU-hosted" on its own is a half-truth, and this post spends a whole
    // section saying so. Do not trim this box to make it read cleaner — the
    // article's argument is that a company should state its exceptions.
    cta: {
      h2: 'What daili does with this',
      html: `<p>The point of this article is to be tested rather than trusted, so:</p>
<p><strong>Where the data lives:</strong> Germany, with Host Europe GmbH. <strong>Firebase</strong> (Google) handles sign-in and push notifications and processes limited technical data, such as device tokens, outside the EU under standard contractual clauses.</p>
<p><strong>Portability:</strong> there is a data export endpoint.</p>
<p><strong>Erasure:</strong> account deletion with a 30-day grace period, then a hard delete.</p>
<p><strong>Children's data in the vault:</strong> photos and documents are stored <strong>on your device</strong> — unless you share a folder or album (then end-to-end encrypted), never uploaded to our servers, not in any backup we hold.</p>
<p>Run the test in this article on us.</p>
<p class="post-cta-link"><a href="/privacy.html">Read our privacy policy →</a></p>`,
    },
  },
  {
    slug: 'share-calendar-with-android-family-member',
    cluster: 'devices',
    features: ['calendar'],
    title: 'How to Share a Calendar With Someone on Android',
    description: 'You are on iPhone, they are on Android. Three ways to share a calendar that survive both phones — the public link, a shared Google Calendar, and a family app.',
    h1: 'How to Share a Calendar with a Family Member Who Has an Android',
    published: '2026-09-17',
    updated: '2026-09-17',
    body: 'share-calendar-with-android-family-member.en.html',
    image: '/assets/img/blog/share-calendar-with-android-family-member.webp',
    // Describes the photo: the screen is the Android version screen, not a
    // setup screen as the draft's front matter had it. See the report — the
    // legible "11" is why this hero wants swapping.
    imageAlt: 'A hand holding an Android phone showing the Android version screen, over a patterned tiled floor',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Can an Android phone edit a shared Apple calendar?',
        a: 'Not through a public link — Apple states that subscribers can view but not change. Apple\'s editing option requires the other person to have an Apple account, so for an Android user the practical answer is no. Use a shared Google Calendar instead.',
      },
      {
        q: 'Why does the shared calendar take hours to update?',
        a: 'Because it is almost certainly a subscription rather than a share. Subscribed calendars are refreshed periodically by the receiving app, and Google does not publish the interval. A properly shared calendar with edit rights does not have this problem.',
      },
      {
        q: 'Is there a way to do this without a Google account?',
        a: 'Yes — a cross-platform family app, which is method 3. Every other route ends up depending on either an Apple account or a Google account, and your Android family member is unlikely to get the first.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili is method 3. iOS and Android are the same app: everyone in the family can add and edit the same events, and shared shopping lists and to-dos come with it, which is where the calendar-only methods stop.</p>
<p>It can also subscribe to external calendar feeds, so school terms and fixtures sit alongside everything else.</p>
<p class="post-cta-link"><a href="/">See how it works on both platforms →</a></p>`,
    },
  },
  {
    slug: 'family-app-month-three-cleanup',
    cluster: 'adoption',
    features: ['todos', 'lists'],
    title: 'Month Three: When the Family App Is Full of Dead To-Dos',
    description: 'Every family app works in week one. By month three the list has 200 items nobody trusts. A 30-minute reset, and four habits that stop it happening again.',
    h1: 'Month Three: When the Family App Is Full of Dead To-Dos',
    published: '2026-09-18',
    updated: '2026-09-18',
    body: 'family-app-month-three-cleanup.en.html',
    image: '/assets/img/blog/family-app-month-three-cleanup.webp',
    imageAlt: 'A desk covered in colourful sticky notes, checklists and notebooks around a laptop',
    imageWidth: 1200,
    imageHeight: 725,
    faq: [
      {
        q: 'How often should we clear the list?',
        a: 'Ten minutes monthly. Families who do it quarterly end up doing the full thirty-minute reset every time, because three months is long enough for the list to become unpleasant to look at, and unpleasant tasks get postponed.',
      },
      {
        q: 'What if my partner adds things and never finishes them?',
        a: 'Then the item has an owner, which is progress. The problem is capacity or priority, not the app. It is worth looking at the list together and asking which things are genuinely going to happen — deleting the ones that are not is kinder than leaving them as a standing reproach.',
      },
      {
        q: 'Is it better to start a fresh account?',
        a: 'Almost never. A new account means everyone re-installs, re-invites and re-learns, and you lose the calendar history along with the mess. Deleting one bad list is cheap; restarting the whole system costs you the adoption you already have.',
      },
    ],
    // The last line stays. A cleanup article that ends by implying the right
    // app makes cleanup unnecessary is selling something untrue, and this box
    // is the only place the post speaks as us.
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili keeps completed items out of the way rather than deleting them, so a monthly sweep does not mean losing the record of what was actually done. To-dos carry an owner and a date, which is the rule above built into the form rather than left to discipline.</p>
<p>None of that removes the need for the ten minutes a month. No app does.</p>
<p class="post-cta-link"><a href="/">See how shared to-dos work →</a></p>`,
    },
  },
  {
    slug: 'how-to-export-cozi-calendar',
    cluster: 'cozi',
    features: ['calendar'],
    title: 'How to Export Your Cozi Calendar (and What You Can\'t)',
    description: 'Cozi has no export button. Here is the one documented route out, what it does not carry, and the legal request that gets you everything else.',
    h1: 'How to Export Your Cozi Calendar',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'how-to-export-cozi-calendar.en.html',
    image: '/assets/img/blog/how-to-export-cozi-calendar.webp',
    imageAlt: 'Hands typing on a laptop at a white desk with archive file boxes behind it',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Does Cozi have a real export button?',
        a: 'No. Cozi\'s support site documents no export, download or backup feature. The outbound iCal URL is the only self-service way to get calendar data out, and it is a live read-only feed rather than a file.',
      },
      {
        q: 'Will my recurring events survive the feed?',
        a: 'Cozi\'s documentation does not say either way, and we have not been able to confirm it. Check a repeating event in the receiving calendar before you rely on it — and if you have checked, we would genuinely like to know.',
      },
      {
        q: 'Can I keep both apps running for a while?',
        a: 'Yes, and you should. Subscribe to the feed from the new app, run both for about two weeks, and only then close Cozi. That overlap is what stops a family reverting on day three.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili can subscribe to an external calendar feed, so the bridge described above works into daili without re-typing anything.</p>
<p>The lists are the part you move by hand — in daili as in any app. Nobody has solved that, and anyone claiming a one-click list import from Cozi has not tried it.</p>
<p class="post-cta-link"><a href="/">See how daili handles external calendars →</a></p>`,
    },
  },
  {
    slug: 'cozi-30-day-calendar-limit',
    cluster: 'cozi',
    features: ['calendar'],
    title: 'The Cozi 30-Day Calendar Limit, Explained',
    description: 'Free Cozi limits how far ahead you can add and view events. What the limit blocks, where it is actually documented, and three ways around it.',
    h1: 'The Cozi 30-Day Calendar Limit, Explained',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'cozi-30-day-calendar-limit.en.html',
    image: '/assets/img/blog/cozi-30-day-calendar-limit.webp',
    imageAlt: 'A paper month calendar with red push-pins in several dates and the 30th circled in red',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Can I see next year\'s events on free Cozi?',
        a: 'The Google Play listing puts adding, editing and viewing events more than 30 days ahead behind Cozi Gold. Cozi\'s own website does not document this, and Cozi\'s support has said free users can reach a month view by tapping the month name — so test it on your own account before you conclude anything.',
      },
      {
        q: 'Does the limit apply to birthdays?',
        a: 'Birthdays are a year out by nature, so anything that caps the horizon affects them. Cozi also sells a birthday tracker as a Gold feature, which suggests the free tier handles them differently.',
      },
      {
        q: 'Is there a free family app without this limit?',
        a: 'Yes, several — including ours, which is not a neutral thing for us to say. What matters more than the brand is checking before you commit: add an event six months out on day one, and see what happens.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>There is no limit on how far ahead you can add or see events in daili, on any plan, and no ads on any plan.</p>
<p>We would still rather you tested that yourself than took our word for it — which is the same advice this whole article gives about Cozi.</p>
<p class="post-cta-link"><a href="/">See what daili includes →</a></p>`,
    },
  },
  {
    slug: 'what-to-look-for-family-app',
    cluster: 'cozi',
    features: ['family'],
    title: 'What to Look For in a Family App Before You Switch',
    description: 'Twelve questions to ask before you move your household onto a new family app — the ones that matter in month three, not the feature list on the website.',
    h1: 'What to Look For in a Family App Before You Switch',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'what-to-look-for-family-app.en.html',
    image: '/assets/img/blog/what-to-look-for-family-app.webp',
    imageAlt: 'Two smartphones lying side by side on a grey surface, each showing a different app layout',
    imageWidth: 1200,
    imageHeight: 900,
    faq: [
      {
        q: 'How many apps should I trial?',
        a: 'Two, at most. Trialling five means your family is asked to learn five things and commits to none. Shortlist on the twelve questions, install the best one, and give it two weeks.',
      },
      {
        q: 'Should I pay before I know it works?',
        a: 'If a month\'s subscription is what unlocks the thing you actually need — usually the calendar horizon — then yes, pay for one month. It is cheaper than picking wrong and moving twice.',
      },
      {
        q: 'Is it worth switching at all if the current app mostly works?',
        a: 'Often not. Switching costs a family real effort and some goodwill. Switch when something is genuinely blocked — a person who cannot participate, a limit you keep hitting, or a privacy position you are not comfortable with — not because another app has a nicer screenshot.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Rather than claim we pass all twelve, here are the three where we can be specific: iOS and Android are the same app with the same rights for everyone; there is no limit on how far ahead you can look, on any plan; and there are no ads on any plan.</p>
<p>Question 10 through 12 are answered in our privacy policy, which is the right place to check us rather than take our word.</p>
<p class="post-cta-link"><a href="/privacy.html">Read our privacy policy →</a></p>`,
    },
  },
  {
    slug: 'free-vs-paid-family-apps',
    cluster: 'cozi',
    features: ['family'],
    title: 'Free vs Paid Family Apps: What You Actually Lose',
    description: 'Free family organisers are not crippled versions of paid ones. Here is what is usually held back, what it costs you in practice, and when paying is right.',
    h1: 'Free vs Paid Family Apps: What You Actually Lose on a Free Tier',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'free-vs-paid-family-apps.en.html',
    image: '/assets/img/blog/free-vs-paid-family-apps.webp',
    imageAlt: 'A child sitting on a wooden floor with a glass jar and coins scattered around',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Is a free family calendar app good enough?',
        a: 'For many households, yes — particularly if you mostly plan a few weeks out and the shared shopping list is what you actually use. It stops being enough when you need a longer horizon, when more than one adult needs to add things, or when the ad-funded model stops sitting comfortably.',
      },
      {
        q: 'Why do so many apps put the month view behind a paywall?',
        a: 'Because it is the feature people miss most, which makes it effective at converting. It is a business decision rather than a technical limit, and that is worth understanding rather than resenting.',
      },
      {
        q: 'Is paying for a family app worth it?',
        a: 'If it removes a limit you keep hitting, almost always — it is usually one subscription for the whole household and costs less than a couple of takeaways. If you are paying to fix a habit problem rather than a feature problem, no app will fix it.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>To be concrete rather than coy: daili has no ads on any plan, and no limit on how far ahead you can look. We are not a free-forever-with-ads product, and we would rather say that plainly than call ourselves free and fund it another way.</p>
<p class="post-cta-link"><a href="/">See what daili includes →</a></p>`,
    },
  },
  {
    slug: 'move-family-recipes-to-new-app',
    cluster: 'cozi',
    features: ['recipes', 'meal-plan'],
    title: 'How to Move Your Family\'s Recipes to a New App',
    description: 'Recipes almost never export. Here is the realistic way to move the ones you actually cook, why you should move far fewer than you think, and what to abandon.',
    h1: 'How to Move Your Family\'s Recipes to a New App',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'move-family-recipes-to-new-app.en.html',
    image: '/assets/img/blog/move-family-recipes-to-new-app.webp',
    imageAlt: 'A woman in an apron writing in a notebook at a bright kitchen counter',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Can I import recipes from a website into a family app?',
        a: 'Some apps can pull a recipe from a URL, with mixed results depending on how the site is built. It is worth testing with two or three of your usual sites before you rely on it — if it works, it is dramatically faster than typing.',
      },
      {
        q: 'What about recipes in photos of my grandmother\'s handwriting?',
        a: 'Keep the photograph — that has a value no typed version replaces. But also type it in, because a photograph cannot become a shopping list and cannot be read by somebody else in the family who wants to cook it. Do both.',
      },
      {
        q: 'How long does this actually take?',
        a: 'For ten to fifteen recipes, typed properly, about an hour. For everything in a recipe box of forty, an evening or two — which is exactly why the first step is deciding you do not need all forty.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili's recipes connect to the meal plan and the shopping list, which is the reason to type ingredients as a proper list rather than a paragraph — one tap puts a recipe's ingredients on the shopping list.</p>
<p>There is no magic import. Nobody has one, and an app claiming to import your recipes from another family app is worth testing before believing.</p>
<p class="post-cta-link"><a href="/">See how recipes and meal plans work →</a></p>`,
    },
  },
  {
    slug: 'family-app-shutting-down',
    cluster: 'cozi',
    features: ['documents', 'family'],
    title: 'Your Family App Is Shutting Down: What to Do',
    description: 'An app you trusted with your family\'s calendar is closing. What to save first, how long you really have, and the one thing most people forget until it is gone.',
    h1: 'Your Family App Is Shutting Down: What to Do',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'family-app-shutting-down.en.html',
    image: '/assets/img/blog/family-app-shutting-down.webp',
    imageAlt: 'A rustic wooden sign reading Sorry we\'re closed hanging in a doorway',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Can they really just delete my data?',
        a: 'Generally yes, once the service ends and any stated retention period passes. Deleting data at the end of a service is normal and often legally expected — keeping it forever would be the problem. What matters is that you are told when, and given a window to take a copy.',
      },
      {
        q: 'What if the app shuts down with no notice at all?',
        a: 'Then you have lost the self-service route, but not necessarily the legal one. If the company still exists, a data request is still a right. If it has been dissolved, there may be no one to ask, which is the honest and uncomfortable answer.',
      },
      {
        q: 'Should I keep a backup of the new app too?',
        a: 'A light one. Twice a year, export the calendar if the app allows it and keep the file. It takes ten minutes and it turns a future shutdown from a scramble into an inconvenience.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Two things that matter for this particular article, and they are the ones we would want to know as a user.</p>
<p>Daili has a data export, so you never have to ask permission to take a copy. And vault documents are stored <strong>on your device</strong> — never uploaded to our servers unless you share a folder, and then end-to-end encrypted — which means the files you care about most are not ours to lose, whatever happens to us.</p>
<p class="post-cta-link"><a href="/privacy.html">Read our privacy policy →</a></p>`,
    },
  },
  {
    slug: 'try-new-family-app-without-annoying-family',
    cluster: 'adoption',
    features: ['lists'],
    title: 'How to Try a New Family App Without Annoying Everyone',
    description: 'You have found an app you like. Your family has not. A two-week trial plan that asks almost nothing of them and tells you honestly whether it will stick.',
    h1: 'How to Try a New Family App Without Annoying Your Family',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'try-new-family-app-without-annoying-family.en.html',
    image: '/assets/img/blog/try-new-family-app-without-annoying-family.webp',
    imageAlt: 'A mother and two children sitting on a bed, the boy showing her something on a phone',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'How long before I know if it\'s working?',
        a: 'Two weeks, and the signal is somebody else adding something unprompted — not enthusiasm, not compliments. If that has not happened by day fourteen, more time rarely changes it.',
      },
      {
        q: 'What if only one person refuses?',
        a: 'Work around them rather than through them. If three of you use the shopping list, it still works. Adoption in a household is rarely all-or-nothing, and waiting for unanimity means never starting.',
      },
      {
        q: 'Should I ask everyone to choose the app together?',
        a: 'Choosing together sounds democratic and usually stalls — most people have no opinion until they have used something. Better to decide what problem you are solving together, then pick the app yourself and take responsibility for it.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Two things here are deliberate rather than accidental: every kind of notification has its own switch, set per person, so whoever hates pings can turn theirs down in week one without muting anyone else; and the shared shopping list is the fastest thing in the app to use, because it is the feature most likely to be somebody's first.</p>
<p>The two-week trial works in any app, including the one you already have.</p>
<p class="post-cta-link"><a href="/">See how shared lists work →</a></p>`,
    },
  },
  {
    slug: 'family-app-data-when-acquired',
    cluster: 'privacy',
    features: ['family', 'documents'],
    title: 'What Happens to Your Family\'s Data When an App Is Sold',
    description: 'Almost every family app reserves the right to hand your data to a buyer. What the law actually requires, what the policies really say, and what to check.',
    h1: 'What Happens to Your Family\'s Data When an App Is Acquired',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'family-app-data-when-acquired.en.html',
    image: '/assets/img/blog/family-app-data-when-acquired.webp',
    imageAlt: 'A couple shaking hands with a man in a suit across a desk with papers on it',
    imageWidth: 1200,
    imageHeight: 801,
    faq: [
      {
        q: 'Can a company really sell my family\'s data?',
        a: 'In an acquisition, data typically transfers to the buyer as part of the business, which is different from selling data to advertisers. The clause in your policy almost certainly permits it. What varies is whether you are told first, and what the new owner commits to.',
      },
      {
        q: 'Can I stop it?',
        a: 'Not usually — but you can leave. If the new arrangement is not one you accept, export your data, delete the account and go elsewhere. Which is exactly why "can I get my data out" is worth checking before you need it.',
      },
      {
        q: 'Does it matter more because it is children\'s data?',
        a: 'Yes. Children\'s data attracts specific protections and, on the evidence of the enforcement cases above, the most regulatory attention. An app built for families that says nothing about children in its acquisition clause has told you something.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili is not for sale and we have no acquisition to announce — but that is a statement about today, and today is not a commitment.</p>
<p>What is written down: our privacy policy says who we are, where the server is (Germany, with Host Europe GmbH), and that there is a data export. Vault documents are stored <strong>on your device</strong> and are never uploaded unless you share a folder (then end-to-end encrypted), so they are not part of any company's assets in the first place.</p>
<p>Hold us to the checklist above.</p>
<p class="post-cta-link"><a href="/privacy.html">Read our privacy policy →</a></p>`,
    },
  },
  {
    slug: 'school-term-dates-family-calendar',
    cluster: 'devices',
    features: ['calendar'],
    title: 'Getting School Term Dates Into Your Family Calendar',
    description: 'Only one of the UK, Ireland, Germany and Austria publishes school holidays as a calendar file. Where to find the official dates, and how to enter them once.',
    h1: 'Getting School Term Dates Into Your Family Calendar (UK, Ireland, Germany, Austria)',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'school-term-dates-family-calendar.en.html',
    image: '/assets/img/blog/school-term-dates-family-calendar.webp',
    imageAlt: 'Children at desks in a bright primary classroom, a teacher bending over to help one of them',
    imageWidth: 1200,
    imageHeight: 801,
    faq: [
      {
        q: 'Where do I find official term dates as a calendar feed?',
        a: 'For Germany, the KMK publishes an .ics download per Bundesland. For the UK, Ireland and Austria there is no official calendar file at all — the dates are published as web pages and PDFs, and you enter them by hand.',
      },
      {
        q: 'Why do German school holidays differ by state?',
        a: 'Education is a state responsibility. The summer holidays are coordinated nationally so the whole country does not travel in the same fortnight; the rest are set by each Bundesland.',
      },
      {
        q: 'Can I add two countries\' holidays at once?',
        a: 'Yes, and for cross-border families it is worth it — add both sets as separate all-day events with different colours. It is also the clearest possible demonstration of why a shared calendar beats a wall planner.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili can subscribe to an external calendar feed, which covers Germany's KMK files and any calendar your school does publish. For the three countries where you type the dates in, all-day events spanning a whole break are what the month view is built to show.</p>
<p class="post-cta-link"><a href="/">See how external calendars work →</a></p>`,
    },
  },
  {
    slug: 'shared-calendar-wrong-time',
    cluster: 'devices',
    features: ['calendar', 'birthdays'],
    title: 'Why Your Shared Calendar Shows the Wrong Time',
    description: 'An event lands an hour out, or on the wrong day entirely. The four causes — time zones, all-day events, daylight saving and subscribed feeds — and how to tell them apart.',
    h1: 'Why Your Shared Calendar Shows the Wrong Time',
    published: '2026-10-20',
    updated: '2026-10-20',
    body: 'shared-calendar-wrong-time.en.html',
    image: '/assets/img/blog/shared-calendar-wrong-time.webp',
    imageAlt: 'A row of round wall clocks along a dark wall, each showing a different time',
    imageWidth: 1200,
    imageHeight: 800,
    faq: [
      {
        q: 'Should I turn off time zone support in my calendar?',
        a: 'Usually not. It is doing the right thing, and switching it off tends to trade a rare problem for a permanent one. The exception is a household that never travels and repeatedly gets confused — then a fixed setting can be simpler. Most people are better off fixing the device that is set wrong.',
      },
      {
        q: 'Why does a birthday sometimes show a day early?',
        a: 'Almost always because it was created as a timed event rather than an all-day one. Recreate it as all-day and it will be correct everywhere.',
      },
      {
        q: 'Why did my weekly call with family abroad move?',
        a: 'Daylight saving, in the fortnight where two countries have changed clocks on different weekends. It will correct itself. If the call matters, check it twice a year rather than assuming.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>Daili stores the kinds of event that are about a day — birthdays, celebrations, holidays — as dates rather than moments, which is why they do not drift across devices. Timed events carry their zone.</p>
<p>None of that helps if a device in the house is set to the wrong time zone, which remains the most common cause by a distance.</p>
<p class="post-cta-link"><a href="/">See how the family calendar works →</a></p>`,
    },
  },
  {
    slug: 'cozi-alternative',
    cluster: 'cozi',
    features: ['calendar', 'lists'],
    title: 'Cozi Alternative: What to Check Before Your Family Switches',
    description: 'Thinking of leaving Cozi? What its free plan limits today, what Gold and Max add, how to take your calendar with you, and what to test in any new family app.',
    h1: 'Looking for a Cozi Alternative? Start Here',
    published: '2026-12-07',
    updated: '2026-12-07',
    body: 'cozi-alternative.en.html',
    image: '/assets/img/blog/cozi-alternative.webp',
    imageAlt: 'A man in a suit talking on the phone and writing notes at a kitchen counter, next to a baby car seat',
    imageWidth: 1200,
    imageHeight: 800,
    storeBadges: true,
    faq: [
      {
        q: 'Is there a free Cozi alternative without the 30-day limit?',
        a: 'Yes. Several family apps have no limit on how far ahead you can plan on their free plan — daili is one of them, which is not a neutral thing for us to say. Whatever you pick, test it on day one: add an event six months ahead and a birthday for next year.',
      },
      {
        q: 'Can I move my Cozi calendar to another app?',
        a: 'Cozi describes a calendar link (a "Cozi URL") that other calendar apps can subscribe to, and says these connections are read-only. A new app that can follow a calendar link can show your Cozi events while you test it. Lists have to be moved by hand.',
      },
      {
        q: 'Should I just pay for Cozi Gold instead?',
        a: 'If Cozi works for your family and the calendar limit is the only problem, Gold at $39 a year (checked on 3 December 2026) is often the simpler answer. Switch when more than one thing is in your way, or when someone in the family will not use Cozi.',
      },
      {
        q: 'How long should I run two apps side by side?',
        a: 'About two weeks. Long enough for every regular event to come round once, short enough that nobody gets tired of checking two places.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>We make a family planner, so this is an interested view, not a neutral one. Two things we can say plainly: daili has no limit on how far ahead you can plan, and no ads on any plan.</p>
<p>If you try it, start with the five tests above — they work on us too.</p>`,
    },
  },
  {
    slug: 'timetree-alternative',
    cluster: 'cozi',
    features: ['calendar', 'lists'],
    title: 'TimeTree Alternative: More Than a Shared Family Calendar',
    description: 'Moving on from TimeTree? What its free and Premium plans include, what to check before you switch, and how to keep lists and meals next to the calendar.',
    h1: 'A TimeTree Alternative for Families Who Plan More Than Dates',
    published: '2026-12-07',
    updated: '2026-12-07',
    body: 'timetree-alternative.en.html',
    image: '/assets/img/blog/timetree-alternative.webp',
    imageAlt: 'A couple sitting on a sofa at home, one reading and one looking at a smartphone',
    imageWidth: 1200,
    imageHeight: 794,
    storeBadges: true,
    faq: [
      {
        q: 'Is TimeTree free?',
        a: 'TimeTree says it is free to start. Its Premium plan was listed at 4.49 USD a month or 44.99 USD a year when we checked on 3 December 2026, and its Premium page lists "no ads" as a Premium feature.',
      },
      {
        q: 'Can TimeTree hold my shopping list and meal plan?',
        a: 'The TimeTree pages we read on 3 December 2026 describe shared calendars, comments and files, not shopping lists or meal plans. Its help center did not load for us, so check there if you need these.',
      },
      {
        q: 'Can I export my TimeTree calendar?',
        a: 'We found no export described on TimeTree\'s website. The safe way to switch is to run both apps for about two weeks and move the coming months by hand.',
      },
      {
        q: 'Will my family actually switch?',
        a: 'Only if the new app saves them effort in the first week. Start with the shopping list — it is the thing everyone opens — and add the calendar once that habit is there.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>We make a family planner, so this is an interested view. What we can say plainly: daili keeps the calendar, the lists, the meal plan and the chores in one app, and there are no ads on any plan.</p>
<p>Try it for two weeks next to TimeTree before you decide.</p>`,
    },
  },
  {
    slug: 'familywall-alternative',
    cluster: 'cozi',
    features: ['family', 'calendar'],
    title: 'FamilyWall Alternative: What Is Free and What Costs Extra',
    description: 'Comparing FamilyWall with other family apps? What its free plan includes, what Premium adds, and what the chat and the family map in daili can do.',
    h1: 'Looking for a FamilyWall Alternative? An Honest Comparison',
    published: '2026-12-07',
    updated: '2026-12-31',
    body: 'familywall-alternative.en.html',
    image: '/assets/img/blog/familywall-alternative.webp',
    imageAlt: 'A father and his young son coming through the front door of their flat',
    imageWidth: 1200,
    imageHeight: 800,
    storeBadges: true,
    faq: [
      {
        q: 'Is FamilyWall free?',
        a: 'Yes. Its "Standard" plan is free for the whole family and includes the shared calendar, lists, a messenger, a contact book and a recipe box. Its pricing table lists the free plan as "With ads" (checked on 3 December 2026).',
      },
      {
        q: 'How much is FamilyWall Premium?',
        a: '$44.99 a year or $7.99 a month in US dollars, with a 30-day free trial, according to FamilyWall\'s pricing page on 3 December 2026. One subscription covers the family.',
      },
      {
        q: 'Is there a FamilyWall alternative with chat and location sharing?',
        a: 'Yes. daili has both in its free app for iPhone and Android: a family chat with photos, voice messages and files, and a family map that shows only the people who chose to share their location. It has no video messages, and chat and map are not in the web app. In FamilyWall, the messenger is free and the family locator is part of Premium (checked on 3 December 2026).',
      },
      {
        q: 'Can I connect Google Calendar for free in another app?',
        a: 'In daili, yes: connecting a Google calendar is part of the free app, and you can switch it to two-way. In FamilyWall, its help center marks adding a Google calendar as a Premium feature (checked on 3 December 2026).',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>We make a family planner, so this is an interested view. What we can say plainly: daili has no ads on any plan, and the calendar connections, the meal plan and the budget do not need a subscription.</p>
<p>A family chat and a family map are in the free app too. What it does not have: video messages. If you need those, keep the app that has them.</p>`,
    },
  },
  {
    slug: 'best-family-calendar-apps-iphone-android',
    cluster: 'devices',
    features: ['calendar', 'lists'],
    title: 'Best Family Calendar Apps for iPhone and Android (2027)',
    description: 'Seven family calendar apps that work on iPhone and Android, compared on the same five points: price, ads, lists and meals, and who can add events.',
    h1: 'The Best Family Calendar Apps for iPhone and Android',
    published: '2026-12-21',
    updated: '2026-12-31',
    body: 'best-family-calendar-apps-iphone-android.en.html',
    image: '/assets/img/blog/best-family-calendar-apps-iphone-android.webp',
    imageAlt: 'A father with a mug looking at his phone in a kitchen while two children eat breakfast at the table',
    imageWidth: 1200,
    imageHeight: 801,
    storeBadges: true,
    faq: [
      {
        q: 'Is there a shared calendar app for both iPhone and Android?',
        a: 'Yes, several. Google Calendar works on both when everyone has a Google account. Family apps such as Cozi, TimeTree, FamilyWall, OurCal and daili also run on both phones. Apple Family Sharing does not include Android.',
      },
      {
        q: 'What is the best free family calendar app?',
        a: 'It depends on what "free" has to include. A shared Google Calendar has no price on its own. Cozi and FamilyWall have free plans with ads, and Cozi\'s free plan lets you enter events for the next 30 days (checked on 21 December 2026). daili is free without ads; its paid plan is mainly for AI features.',
      },
      {
        q: 'Is Cozi better than Google Calendar?',
        a: 'For a calendar alone, Google Calendar is simpler when everyone has a Google account. Cozi adds shopping lists, to-dos and recipes in the same app, with ads and a 30-day limit on its free plan (checked on 21 December 2026).',
      },
      {
        q: 'Do all family members need the same phone?',
        a: 'No. They need the same calendar system: one shared Google Calendar, or one family app that runs on iPhone and Android. What does not cross over is each phone maker\'s own family feature.',
      },
    ],
    cta: {
      h2: 'What daili does with this',
      html: `<p>We make daili, so weigh our view with that in mind. It runs on iPhone and Android as the same app, everyone can add events, and the lists, the meal plan and the chores come with it. No ads on any plan.</p>
<p>A family chat and a family map come with it too. What it does not have: a separate chat in each event. If you need that, pick one of the apps above that has it.</p>`,
    },
  },
];

/**
 * The languages the blog is written in (Ammar, 2026-11-17: every NEW post goes
 * out in these six). English is the source and always exists; a post exists in
 * another of these languages only when its two translation files do —
 * blog/<slug>.<loc>.html (the body) and blog/<slug>.<loc>.json (title,
 * description, h1, imageAlt, faq, cta, and itemList when the English post has
 * one). No fallback: never English text on a translated address. A
 * translation lives at /<loc>/blog/<slug>/ with the English slug. Every entry
 * must be in LOCALES (build.mjs throws).
 *
 * The fixed words of a blog page — "Frequently asked questions", the
 * newsletter block, "Keep reading", "From the blog", the /blog/ index's
 * title, description, h1 and intro, … — live in blog/ui/<loc>.json, one file
 * per language here, the same keys as blog/ui/en.json. Not in
 * content/<locale>.json: check-content.mjs demands every key there in all 28
 * locale files. blog/ui/en.json's index.h1 and index.description double as the
 * RSS channel title and description; the feed stays English.
 *
 * nav.blog DOES live in all 28 content files: it renders in the header and
 * footer of every locale, so it is real translated copy.
 */
export const BLOG_LOCALES = ['en', 'de', 'nb', 'uk', 'sv', 'nl'];

/**
 * The "what's new" page's own copy, EN + DE.
 *
 * Literals here rather than keys in content/<locale>.json for the same reason
 * the blog's words are in blog/ui/: check-content.mjs enforces key-set equality across all 23
 * locale files, so four keys for a two-language page would mean 84 untranslated
 * entries in files that will never render them.
 *
 * The release notes themselves are NOT here — they live in changelog/, one
 * <section class="release"> per version, because a release prompt prepends a
 * block to a file and must never have to edit config.
 */
export const WHATS_NEW = {
  en: {
    title: "What's new in Daili — release notes",
    description: 'Every Daili update in plain words: what was added, what was fixed, and when. One entry per released version.',
    h1: "What's new in Daili",
    intro: 'Every update, in plain words.',
  },
  de: {
    title: 'Neu in Daili — Was sich geändert hat',
    description: 'Jedes Daili-Update in einfachen Worten: was neu ist, was repariert wurde und wann. Ein Eintrag pro veröffentlichter Version.',
    h1: 'Neu in Daili',
    intro: 'Jedes Update, in einfachen Worten.',
  },
};

/**
 * The help center (daili.app/help/ plus help/en.json for the app).
 *
 * The articles themselves live in help/en/<topic>/<slug>.md and are parsed by
 * tools/help-lib.mjs; what is here is the structure around them.
 *
 * HELP_PUBLIC is the switch. While it is false every help page is noindex, none
 * is in the sitemap and the footer has no Help link — the pages build and can
 * be previewed, but nothing points at them. en.json is built either way,
 * because the app reads it. Public since 2026-09-24.
 *
 * LIVE_APP_VERSION is the version people can download today. The pages hide an
 * article whose `since` is newer, so a help page never explains a button the
 * reader's app does not have yet. en.json keeps every article: the app filters
 * by its own version. The release help sync bumps this on release day.
 */
export const HELP_PUBLIC = true;

/**
 * The wall display guide (daili.app/wall-display/, 2026-11-12/001). Public
 * since 2026-11-21 (Ammar, 2026-11-21/001): indexable, in the sitemap at
 * priority 0.6, and linked from the header menu of every page ("Wall
 * display", home.nav.wall). English only; every word is in wall/en.json, so
 * every language links to the one English page (hreflang="en" on a
 * non-English page) and the page stays outside every hreflang cluster
 * (check-build section 24). false hides it again: noindex, out of the
 * sitemap, and no page may link to it. A link from the help article
 * anywhere-wall comes in its own prompt.
 */
export const WALL_GUIDE_PUBLIC = true;
export const LIVE_APP_VERSION = '1.20.0';

/**
 * The topic icons, a fixed vocabulary: the app maps each name to its own icon
 * and the site to its own glyph, so a name outside this list is something one
 * of them cannot draw. tools/check-help.mjs fails on it.
 */
export const HELP_ICONS = ['start', 'people', 'calendar', 'list', 'meal', 'cake', 'paw', 'folder', 'widget', 'bell', 'user', 'note', 'wallet', 'cycle'];

/** The help topics, in the order the help home and the app list them. The key
 *  is the folder name under help/<locale>/ and the `topic` every article
 *  declares. Their titles and summaries are words, so they live with the other
 *  page words in help/<locale>/_ui.json under `topics`.
 *  `tone` is the feature's own colour in the app, for the website's cards and the
 *  field behind the phone (white text on it: at least 4.5:1). `glyph` is a
 *  website-only drawing; the app only ever sees `icon`. */
export const HELP_TOPICS = {
  start:         { icon: 'start', tone: '#04613C' },
  family:        { icon: 'people', tone: '#6F63B8' },
  chat:          { icon: 'people', tone: '#3E6B58', glyph: 'chat' },
  calendar:     { icon: 'calendar', tone: '#A25E89' },
  lists:         { icon: 'list', tone: '#4E7A97' },
  meals:         { icon: 'meal', tone: '#AD613E' },
  notes:         { icon: 'note', tone: '#94691A' },
  budget:        { icon: 'wallet', tone: '#4E7A97' },
  birthdays:     { icon: 'cake', tone: '#148558' },
  contacts:      { icon: 'people', tone: '#2F7F7C' },
  habits:       { icon: 'paw', tone: '#A25E89' },
  'screen-time': { icon: 'widget', tone: '#2F7F7C', glyph: 'hourglass' },
  cycle:         { icon: 'cycle', tone: '#B4566A' },
  nutrition:     { icon: 'meal', tone: '#3E6B58' },
  vault:         { icon: 'folder', tone: '#94691A' },
  anywhere:      { icon: 'widget', tone: '#04613C' },
  notifications: { icon: 'bell', tone: '#6F63B8' },
  account:       { icon: 'user', tone: '#AD613E' },
};

/**
 * The help locales that are complete and get built: pages under
 * dirFor(code) + 'help/' and a dist/help/<code>.json for the app. English
 * first, always. A code joins once help/<code>/ has every article and a full
 * _ui.json and the build is green (tools/check-help.mjs refuses a listed locale
 * with anything missing). A help/<code>/ folder not listed here is still
 * checked, just not built. Only the app's languages get a help center — ru, hi
 * and ar are website-only and keep linking to the English one.
 */
export const HELP_LOCALES = ['en', 'de', 'nl', 'sv', 'da', 'nb', 'fi', 'fr', 'it', 'es', 'pt', 'pl', 'cs', 'sk', 'ro', 'tr', 'el', 'uk', 'bg', 'ja', 'ko', 'zh-Hans', 'zh-Hant', 'th', 'id'];

/** The web app the header, the hero, the final section and the footer point at. */
export const WEB_APP_URL = 'https://app.daili.app';

/**
 * The home page's member count, in the members headline (home.members.h2a,
 * {count}), formatted per locale with Intl.NumberFormat.
 * Real, current user count — Ammar updates it by hand. Never round up.
 * (2026-12-25: 4,417 accounts on the dashi page "Growth".)
 */
export const MEMBERS_COUNT = 4400;

/**
 * Real app-store reviews for the home page. The reviews section renders only
 * when there are at least three; with fewer there is no section and no markup
 * at all. Never put placeholder or invented text here.
 *
 * Shape, one object per review, in the reviewer's own language:
 *   { id: 'anna-k-2026-09-20',  // required, kebab-case, unique; NEVER changes
 *                      // once set — content/reviews/<loc>.json is keyed by it
 *     title: 'Finally one app for all of us',  // optional — Google Play reviews
 *                      // have none, so leave it out (the card shows no title
 *                      // line); never invent a title for a real review
 *     text: 'We used three apps and a paper calendar…',  // the reviewer's own
 *                      // words, spelling untouched; a shortened excerpt only
 *                      // when the cut is marked with "…"
 *     name: 'Anna K.',
 *     source: 'App Store' | 'Google Play',
 *     stars: 5,          // 1..5 — five stars are drawn, this many filled
 *     lang: 'en',        // the review's own language, written as lang= on its words
 *     date: '2026-09-20' }  // as the store shows it; formatted per page locale
 * name is the first name (and initial) exactly as the store shows it; the
 * exact name 'Google Play user' (Play's anonymous reviewer) is shown as the
 * page's home.reviews.anonymous instead.
 *
 * Every page shows each review in the PAGE's language (2026-11-03/003): a
 * translation from content/reviews/<loc>.json, labelled "Translated from
 * <language>", with the words here one tap away in a <details>. A page whose
 * language is the review's (Intl.Locale(loc).language === lang, so zh-Hans
 * and zh-Hant both count as zh) shows these words as they are, unlabelled.
 * ADDING A REVIEW means adding its translation to every content/reviews/
 * <loc>.json whose language differs from `lang` (tools/check-reviews.mjs
 * fails the build otherwise). The section is a moving row of cards;
 * check-build §15 matches every card's original words back to an entry here,
 * by [title or '', text], in order.
 */
export const REVIEWS = [
  { id: "valentino-2026-10-31",
    text: "VERAMENTE OTTIMA PIENA DI FUNZIONI ECCELLENTI. Ne ho usate tantissime di calendari sopratutto per condividerli anche a pagamento. Questa App lì supera tutti, non c'è funzione che manchi. Veramente complimenti a chi l'ha realizzata",
    name: "Valentino R.", source: "Google Play", stars: 5, lang: "it", date: "2026-10-31" },
  { id: "willoo98-2026-10-02",
    title: "Complete and in-depth app",
    text: "Google Calendar got a bit too hard to manage, mostly for my aging parents. This app is perfect for our scheduling. It has a simple and intuitive UI, so my parents got used to it easily. Being able to manage multiple families also allows me to set scheduling with my friend groups! Kudos to the developers and will be using this app from now on.",
    name: "willoo98", source: "App Store", stars: 5, lang: "en", date: "2026-10-02" },
  { id: "kathii19866-2026-10-26",
    title: "Erstaunlich gut!",
    text: "Auf der Suche nach einer App, mit der ich unsere Familien-Orga mit Mann und drei Kindern unter einen Hut bekomme, bin ich auf diese App gestoßen. Nachdem ich mir drei andere bekannte Apps runtergeladen habe, aber nicht fand, was ich suchte, war ich umso überraschter, dass die Funktionen hier echt gut sind. … Echt durchdacht!",
    name: "Kathii19866", source: "App Store", stars: 5, lang: "de", date: "2026-10-26" },
  { id: "cordis23-2026-10-01",
    title: "Skvělá app",
    text: "Skvělá aplikace pro rodinu, sdílení úkolů, nákupů, přiřazování kdo/co, sdílený kalendář. Teprve si zvykáme, ale už teď jsem moc spokojený. Doporučuji stáhnout",
    name: "Cordis23", source: "App Store", stars: 5, lang: "cs", date: "2026-10-01" },
  { id: "google-play-user-2026-10-30",
    text: "Genau das, was ich gesucht habe! Alles was man braucht, um als Familie den Überblick zu behalten und sich den Alltag zu erleichtern. Außerdem ein fantastischer Support, der Fragen sehr zügig beantwortet und Wünsche umsetzt!",
    name: "Google Play user", source: "Google Play", stars: 5, lang: "de", date: "2026-10-30" },
  { id: "agranger3722-2026-09-16",
    title: "Great app",
    text: "This app has everything I need to create to-do’s, family meal plans and more. Love the features. No fluff.",
    name: "agranger3722", source: "App Store", stars: 5, lang: "en", date: "2026-09-16" },
  { id: "marc-a-2026-10-19",
    text: "Bisher sehr zufrieden. Es läuft alles rund und lässt sich intuitiv bedienen. Vorallem die Einkaufsliste ist Klasse.",
    name: "Marc A.", source: "Google Play", stars: 5, lang: "de", date: "2026-10-19" },
];

/**
 * The home page (claude-prompts/2026-09-28/bevel-mock/index.html): the drawing
 * around the words. Every string is in content/<loc>.json under home.*; this is
 * only what is not translated — glyphs, colours, positions, file names.
 *
 * HOME_ICONS: 24×24 line glyphs (stroke = currentColor), keyed by name.
 */
export const HOME_ICONS = {
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  cart: '<path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
  note: '<path d="M5 4h10l4 4v12H5z"/><path d="M9 11h6M9 15h4"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
  todo: '<rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M8 12l2.5 2.5L16 9"/>',
  meal: '<path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M7 7h4M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
  cake: '<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15c2 1.5 4 1.5 5.3 0 1.4 1.5 4 1.5 5.4 0 1.3 1.5 3.3 1.5 5.3 0"/><path d="M12 11V7"/><path d="M12 3.5c.8.8 1 1.6 0 2.3-1-.7-.8-1.5 0-2.3z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  watch: '<rect x="6" y="6" width="12" height="12" rx="3.5"/><path d="M9 6l.6-3h4.8l.6 3M9 18l.6 3h4.8l.6-3"/>',
  widgets: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="17" height="7" rx="2"/>',
  eink: '<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M7 9h6M7 12h10M7 15h4"/>',
  outlook: '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 9h5.5v9H15"/><circle cx="9" cy="12" r="2.6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
  // A plain speech bubble for AI apps — never an AI company's logo.
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',
  lang: '<path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5 7M11 5c-.8 4-3.5 7-7 8.5"/><path d="M12.5 20l4-9 4 9M14 17h5"/>',
  mountain: '<path d="M3 19l6-10 4 6 2-3 6 7z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.3.2 4 1.9 4.5 4.8"/>',
  photo: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="15.5" cy="7.5" r="1.8"/><circle cx="18" cy="11.5" r="1.8"/><path d="M8.5 17.5c0-2.5 2-4.5 4-4.5s4 2 4 4.5c0 1.5-1.2 2.5-2.5 2.2-1-.2-2-.2-3 0-1.3.3-2.5-.7-2.5-2.2z"/>',
  noads: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M7.5 15l2-6 2 6M8.2 13h2.6M14 9v6h1.2a2.5 2.5 0 0 0 0-6z"/><path d="M4 4l16 16"/>',
  notrack: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M4 4l16 16"/>',
  nosell: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5a4 4 0 1 0 0 7M7.5 11h6M7.5 13.5h6"/>',
  folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  wallet: '<path d="M17 7V5.5A1.5 1.5 0 0 0 15.5 4H5a2 2 0 0 0-2 2"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M21 11h-4a2 2 0 0 0 0 4h4"/>',
  drop: '<path d="M12 3c3.5 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.8 6-11z"/>',
  rain: '<path d="M7 15.5a4 4 0 0 1-.4-8 5.5 5.5 0 0 1 10.6 1.3 3.4 3.4 0 0 1 .3 6.7z"/><path d="M8.5 18.5l-1 2M12.5 18.5l-1 2M16.5 18.5l-1 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  repeat: '<path d="M17 3l3 3-3 3"/><path d="M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3"/><path d="M4 18h12a4 4 0 0 0 4-4v-1"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  bell: '<path d="M18 9.5a6 6 0 0 0-12 0c0 6.5-2.5 8-2.5 8h17s-2.5-1.5-2.5-8"/><path d="M13.7 20.5a2 2 0 0 1-3.4 0"/>',
  pin: '<path d="M12 21.5c4.4-4.6 6.8-8 6.8-11.3a6.8 6.8 0 0 0-13.6 0c0 3.300 2.400 6.700 6.800 11.300z"/><circle cx="12" cy="10" r="2.600"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.800M9.500 2.800h5"/>',
  shift: '<circle cx="8.500" cy="9" r="3"/><path d="M8.500 2.500v1.200M8.500 14.300v1.200M2 9h1.200M3.900 4.400l.9.900M3.900 13.600l.9-.9M13.100 4.400l-.9.900"/><path d="M21 16.200a5.200 5.200 0 1 1-6.300-6.700 4.300 4.300 0 0 0 6.300 6.700z"/>',
  move: '<path d="M6.500 8v8M17.500 8v8M3.500 10v4M20.500 10v4M6.500 12h11"/>',
  card: '<rect x="4.500" y="3.500" width="15" height="17" rx="3"/><circle cx="12" cy="10" r="2.500"/><path d="M8 16.500c.6-1.900 2.100-3 4-3s3.400 1.100 4 3M2.800 8h1.700M2.800 12h1.700M2.800 16h1.700"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z" fill="currentColor" stroke="none"/>',
};

/**
 * The hero's scene loop, in home.hero.scenes order: which screenshot the phone
 * shows and the glyph + tone of each of its three cards. `id` must equal
 * home.hero.scenes[i].id in every locale (build.mjs checks it). Where each
 * card sits is CSS (.hcard[data-k]): card 1 top inline-start, card 2 middle
 * inline-end, card 3 lower inline-start, each overlapping the phone's edge.
 *
 * `watch` is the hero watch's screen for the scene (2026-10-22/008): the
 * part after shot-watch- in WATCH_SHOT_SOURCES (build.mjs throws on any
 * other), or null to keep whatever the watch shows. The watch changes with
 * the phone, at the same moment, only when the key differs.
 */
export const HERO_SCENES = [
  { id: 'calendar', shot: 'shot-calendar', watch: 'todos', cards: [['cal', 'lake'], ['cal', 'berry'], ['people', 'honey']] },
  { id: 'todos', shot: 'shot-todos', watch: 'todos', cards: [['todo', 'leaf'], ['todo', 'lake'], ['todo', 'berry']] },
  { id: 'shopping', shot: 'shot-shopping', watch: 'shopping', cards: [['cart', 'leaf'], ['cart', 'honey'], ['cart', 'clay']] },
  { id: 'habits', shot: 'shot-habits', watch: 'habits', cards: [['flame', 'honey'], ['flame', 'lake'], ['star', 'leaf']] },
  { id: 'notes', shot: 'shot-notes', watch: 'note', cards: [['note', 'berry'], ['note', 'lake'], ['note', 'honey']] },
  { id: 'birthdays', shot: 'shot-birthdays', watch: 'todos', cards: [['cake', 'honey'], ['todo', 'leaf'], ['cake', 'berry']] },
  { id: 'meals', shot: 'shot-mealplan', watch: 'shopping', cards: [['meal', 'honey'], ['meal', 'leaf'], ['meal', 'clay']] },
];

/**
 * The rating row under the hero buttons, one entry per store. `key` is the line
 * in home.hero ({rating}); its screen-reader label is `<key>Alt`.
 * Copy the real numbers from the stores by hand. Never round up. An empty list
 * hides the row.
 * (2026-12-25: Google Play shows 4.8, 52 ratings. The App Store shows one number
 * per country; all 66 ratings together are 4.86.)
 */
export const RATINGS = [
  { key: 'ratingApple', value: 4.8, url: 'https://apps.apple.com/app/id6800427546' },
  { key: 'rating', value: 4.8, url: 'https://play.google.com/store/apps/details?id=app.daili' },
];

/**
 * "Start the day together": every feature, one card each, in ONE horizontal
 * row (2026-10-16/005), in home.day.cards order. Adding a feature = one entry
 * here + its card in every content/<loc>.json (h3, p, t, s).
 *
 * `slug` is the feature's URL part (/features/<slug>/, English in every
 * language) and is data, never translated: home.day.cards[i].slug must equal
 * it. `shot` is the screenshot, `tint` the card's ground (two neighbours never
 * share one — build.mjs throws), `icon`/`tone` the floating widget's glyph and
 * colour, `done` draws it ticked. `amount`
 * fills the card's {amount} with BUDGET_PER_DAY in the page's currency.
 * `newUntil` shows the "New" badge while the build date is on or before it.
 *
 * `page: true` gives the feature its own page, /features/<slug>/ (English) and
 * /<loc>/features/<slug>/ (every other locale), with the home card linking to
 * it and opening it in a sheet (2026-10-16/006). Its words are
 * features.pages.<slug> in every content/<loc>.json; `benefits` are the
 * HOME_ICONS glyphs of its benefit rows, in order. `shot2` adds a second
 * phone on the page.
 * 🔴 These URLs must NEVER move or change slug once live: they become the
 * app's deep links, and Google, shared links and the sitemap point at them.
 */
export const HOME_FEATURES = [
  { slug: 'calendar', shot: 'shot-calendar', tint: 'lake', icon: 'cal', tone: 'lake', page: true, benefits: ['repeat', 'bell', 'cal'] },
  { slug: 'lists', shot: 'shot-shopping', tint: 'leaf', icon: 'cart', tone: 'leaf', done: true, page: true, benefits: ['cart', 'lock', 'meal'] },
  { slug: 'todos', shot: 'shot-todos', tint: 'honey', icon: 'todo', tone: 'leaf', page: true, benefits: ['people', 'bell', 'lock'] },
  { slug: 'chat', shot: 'shot-chat', tint: 'berry', icon: 'chat', tone: 'berry', newUntil: '2027-02-28', page: true, benefits: ['people', 'photo', 'lock'] },
  { slug: 'family-map', shot: 'shot-map', tint: 'lake', icon: 'pin', tone: 'leaf', newUntil: '2027-02-28', page: true, benefits: ['eye', 'bell', 'lock'] },
  { slug: 'meal-plan', shot: 'shot-mealplan', tint: 'clay', icon: 'meal', tone: 'lake', page: true, benefits: ['cal', 'meal', 'cart'] },
  { slug: 'recipes', shot: 'shot-recipes', tint: 'leaf', icon: 'meal', tone: 'clay', page: true, benefits: ['play', 'cart', 'star'] },
  { slug: 'habits', shot: 'shot-habits', tint: 'honey', icon: 'star', tone: 'honey', page: true, benefits: ['people', 'cal', 'star'] },
  { slug: 'voice', shot: 'shot-voice', tint: 'berry', icon: 'mic', tone: 'berry', newUntil: '2027-02-28', page: true, benefits: ['mic', 'check', 'lock'] },
  { slug: 'notes', shot: 'shot-notes', tint: 'lake', icon: 'note', tone: 'berry', page: true, benefits: ['note', 'lock', 'star'] },
  { slug: 'budget', shot: 'shot-budget', tint: 'clay', icon: 'wallet', tone: 'clay', amount: true, page: true, shot2: 'shot-budget-split', benefits: ['eye', 'repeat', 'people', 'lock'] },
  { slug: 'birthdays', shot: 'shot-birthdays', tint: 'leaf', icon: 'cake', tone: 'honey', page: true, benefits: ['cake', 'bell', 'phone'] },
  { slug: 'shift-plan', shot: 'shot-shifts', tint: 'lake', icon: 'shift', tone: 'lake', page: true, benefits: ['shift', 'people', 'globe'] },
  { slug: 'exercise', shot: 'shot-exercise', tint: 'honey', icon: 'move', tone: 'honey', page: true, benefits: ['play', 'move', 'star'] },
  { slug: 'focus', shot: 'shot-focus', tint: 'berry', icon: 'timer', tone: 'berry', page: true, benefits: ['timer', 'bell', 'phone'] },
  { slug: 'contacts', shot: 'shot-contacts', tint: 'leaf', icon: 'card', tone: 'leaf', newUntil: '2027-02-28', page: true, benefits: ['people', 'phone', 'star'] },
  { slug: 'cycle', shot: 'shot-cycle', tint: 'berry', icon: 'drop', tone: 'berry', page: true, benefits: ['phone', 'cal', 'bell'] },
  { slug: 'weather', shot: 'shot-weather', tint: 'lake', icon: 'rain', tone: 'lake', page: true, benefits: ['widgets', 'rain', 'cal'] },
  { slug: 'documents', shot: 'shot-documents', tint: 'honey', icon: 'folder', tone: 'honey', page: true, benefits: ['phone', 'folder', 'repeat'] },
  { slug: 'family', shot: 'shot-family', tint: 'clay', icon: 'people', tone: 'berry', page: true, benefits: ['plus', 'eye', 'people'] },
];

/**
 * The budget card's "{amount} left per day": 24 euros, in the currency the
 * locale's budget screenshot (shot-budget) shows. The currencies and rough
 * euro rates are the app's help-shot demo data
 * (familyplanner-app/test_driver/help_shots/help_demo_strings.dart and
 * help_demo_1_10.dart `_euroRates`), rounded the same way: euro-like
 * currencies keep the number, the rest to three significant figures. A locale
 * without its own screenshot (ru, hi, ar) shows the English one, so pounds.
 */
export const BUDGET_PER_DAY = 24;
export const BUDGET_CURRENCY = {
  en: 'GBP', de: 'EUR', es: 'EUR', pt: 'EUR', fr: 'EUR', nl: 'EUR', it: 'EUR',
  sk: 'EUR', fi: 'EUR', el: 'EUR', bg: 'EUR',
  sv: 'SEK', da: 'DKK', nb: 'NOK', pl: 'PLN', tr: 'TRY', cs: 'CZK', ro: 'RON',
  uk: 'UAH', id: 'IDR', th: 'THB', ja: 'JPY', ko: 'KRW',
  'zh-Hans': 'CNY', 'zh-Hant': 'TWD',
  ru: 'GBP', hi: 'GBP', ar: 'GBP',
};
export const EURO_RATES = {
  EUR: 1, GBP: 1, SEK: 11, DKK: 7.5, NOK: 11.5, PLN: 4.3, TRY: 40, CZK: 25,
  RON: 5, UAH: 45, IDR: 18000, THB: 38, JPY: 165, KRW: 1500, CNY: 8, TWD: 35,
};

/**
 * The drawn home-screen widgets in "On every screen" (the light variants of
 * ios/FamCanvasWidgets/*.swift). Words are home.screens.widgets.* and the
 * hero's scene cards; this is the data a widget shows that is not a word.
 * `next` = the two events' times and bar colours, `habits` = per row the
 * count ring (null = done) and whose it is (HOME_FAMILY index).
 */
export const HOME_WIDGETS = {
  next: [{ time: '16:30', color: '#4F86B0' }, { time: '18:30', color: '#2F7D4F' }],
  toBuy: 5,
  habits: [{ ring: '2/5', who: 0, color: '#A9628F' }, { ring: null, who: 4, color: '#E0A032' }, { ring: '0/1', who: 3, color: '#4F86B0' }],
};

/** The "Works with" row, in home.works.items order. ChatGPT and Claude share the plain chat bubble (no brand logos). */
export const WORKS_ICONS = ['phone', 'phone', 'watch', 'widgets', 'eink', 'cal', 'outlook', 'chat', 'chat', 'globe'];

/** The two badges above the members headline, in home.members.badges order. */
export const MEMBER_BADGES = [{ icon: 'lang', tone: 'lake' }, { icon: 'mountain', tone: 'leaf' }];

/**
 * The members carousel: eight photo cards, in home.members.cards order, with
 * the two tiles (home.members.tiles) at positions 3 and 7. `done` draws the
 * widget ticked. Photos are static/assets/img/home/<photo>.webp.
 */
export const MEMBER_CARDS = [
  { photo: 'p_kitchen', icon: 'note', tone: 'berry', done: false },
  { photo: 'p_market', icon: 'cart', tone: 'leaf', done: true },
  { photo: 'p_teen', icon: 'flame', tone: 'honey', done: true },
  { photo: 'p_cake', icon: 'cake', tone: 'honey', done: false },
  { photo: 'p_football', icon: 'cal', tone: 'lake', done: false },
  { photo: 'p_super', icon: 'cart', tone: 'leaf', done: true },
  { photo: 'p_desk', icon: 'todo', tone: 'leaf', done: true },
  { photo: 'p_balcony', icon: 'flame', tone: 'honey', done: true },
];
/** After which photo card (0-based) each tile sits: 3rd and 7th in the row. */
export const MEMBER_TILES_AFTER = [1, 4];

/**
 * The demo family in the Daili Plus avatar strip. Names are data, not content:
 * they are the demo family's names in every language. `av` is the app's avatar
 * file (static/assets/img/home/av-<av>.webp).
 */
export const HOME_FAMILY = [
  { name: 'Lena', av: 'adult_1' },
  { name: 'Marco', av: 'adult_7' },
  { name: 'Emma', av: 'child_5' },
  { name: 'Noah', av: 'child_1' },
  { name: 'Mia', av: 'child_9' },
  { name: 'Oma Rosi', av: 'adult_31' },
  { name: 'Opa Karl', av: 'adult_20' },
  { name: 'Lukas', av: 'child_14' },
  { name: 'Sofia', av: 'adult_12' },
];

/**
 * The calendars Daili can connect, each with the picture the app itself uses
 * (its calendar_source_tile.dart): Google's and Microsoft's own marks as they
 * are, never recoloured, and our own drawings for the rest. iCloud is a plain
 * cloud: Apple's logo may not be used.
 */
export const CALENDAR_ART = {
  google: { img: 'google.png' },
  outlook: { img: 'outlook.svg' },
  icloud: { svg: '<path fill="#3F87BD" d="M6.500 19.500a5.500 5.500 0 0 1-.6-10.960 6.900 6.900 0 0 1 13.100 1.560A4.800 4.800 0 0 1 18.300 19.500z"/>' },
  phone: { svg: '<rect x="5.500" y="1.500" width="13" height="21" rx="3.200" fill="#18865A"/><rect x="7.700" y="4.300" width="8.600" height="13.400" rx="1" fill="#CFEFC6"/><circle cx="12" cy="20.100" r="1.100" fill="#fff"/>' },
  link: { svg: '<g fill="none" stroke="#2F9A96" stroke-width="2.800" stroke-linecap="round"><path d="M9.300 7H7a5 5 0 0 0 0 10h2.300M14.700 7H17a5 5 0 0 1 0 10h-2.300M8.500 12h7"/></g>' },
  file: { svg: '<path fill="#D0913A" d="M6 1.500h7.800L19.500 7.200V20.300a2.200 2.200 0 0 1-2.200 2.200H6a2.200 2.200 0 0 1-2.200-2.200V3.700A2.200 2.200 0 0 1 6 1.500z"/><path d="M11.700 18.700v-7.200M8.500 14.500l3.200-3.200 3.200 3.200" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"/>' },
};

/** The calendars card's three floating cards, in home.calendars.cards order. */
export const CALENDAR_CARDS = ['google', 'outlook', 'icloud'];

/**
 * The calendar orbit: three rings at equal steps (radius in px) and the tiles
 * on them: a CALENDAR_ART picture or a glyph with its colour, ring (0 = inner),
 * angle on the ring (degrees, 0 = top, clockwise) and the tile's own tilt. The
 * inner ring has the three accounts, the middle one the other ways in (phone,
 * link, file), the outer one what Daili adds by itself (holidays, birthdays,
 * shifts, meals). The whole orbit turns once in ~90 s (home.css); the tiles
 * turn back so they stay upright.
 */
export const ORBIT_RINGS = [190, 330, 470];
export const ORBIT_TILES = [
  { art: 'google', ring: 0, a: 30 },
  { art: 'outlook', ring: 0, a: 150 },
  { art: 'icloud', ring: 0, a: 270 },
  { art: 'phone', ring: 1, a: 90 },
  { art: 'link', ring: 1, a: 210 },
  { art: 'file', ring: 1, a: 330 },
  { icon: 'flag', color: '#D9714A', ring: 2, a: 45 },
  { icon: 'cake', color: '#E0A032', ring: 2, a: 135 },
  { icon: 'shift', color: '#4F86B0', ring: 2, a: 225 },
  { icon: 'meal', color: '#18A06A', ring: 2, a: 315 },
];

/**
 * "See it in action": per step the button's glyph and tone, the ground tint
 * behind the phone, the toast's glyph and tone, and the film. Words are
 * home.flow.items[i] and home.flow.toasts[i].
 *
 * `video`: the real app with the demo family, recorded by familyplanner-app's
 * `tool/site-shots.sh films` (tool/site-films.json) and drawn by
 * `python3 tools/make-site-films.py`: static/assets/video/<loc>/<video>.mp4 and
 * its first picture as .webp, FLOW_VIDEO_SIZE. A locale without its own film
 * shows the English one. home.js plays a film on screen only; its toast comes
 * at the end and the next step 1 s later.
 */
export const FLOW_STEPS = [
  { icon: 'cal', tone: 'lake', tint: '#E4EEF6', toast: 'cal', toastTone: 'lake', video: 'flow-calendar' },
  { icon: 'mic', tone: 'berry', tint: '#F4E8F0', toast: 'cal', toastTone: 'lake', video: 'flow-voice' },
  { icon: 'cart', tone: 'leaf', tint: '#E8F6E2', toast: 'cart', toastTone: 'leaf', video: 'flow-shopping' },
  { icon: 'meal', tone: 'clay', tint: '#FBEAE1', toast: 'cart', toastTone: 'leaf', video: 'flow-dinner' },
  { icon: 'todo', tone: 'leaf', tint: '#EEF3E6', toast: 'todo', toastTone: 'leaf', video: 'flow-todos' },
  { icon: 'star', tone: 'honey', tint: '#FAEFD6', toast: 'star', toastTone: 'honey', video: 'flow-habits' },
];
/** The languages with their own films; check-build stops when one is missing. */
export const FILM_LOCALES = ['en', 'de'];
export const FLOW_VIDEO_SIZE = { width: 590, height: 1278 };

/** The six privacy chips' glyphs, in home.privacy.chips order. */
export const PRIVACY_ICONS = ['noads', 'notrack', 'nosell', 'flag', 'folder', 'spark'];

/**
 * The photo mosaic above "Made with care": seven columns, each with its drift
 * speed, its top offset (px) and its photos with their heights (px).
 */
export const MOSAIC = [
  { speed: 2, top: 40, photos: [['p_hall', 230], ['p_grandpa', 200]] },
  { speed: 1, top: 120, photos: [['p_kitchen', 300]] },
  { speed: 1, top: 0, photos: [['p_bike', 230], ['p_picnic', 200]] },
  { speed: 1, top: 90, photos: [['p_table', 300]] },
  { speed: 3, top: 20, photos: [['p_stretch', 230], ['p_market', 200]] },
  { speed: 3, top: 140, photos: [['p_cake', 300]] },
  { speed: 3, top: 50, photos: [['p_super', 230], ['p_balcony', 200]] },
];

/**
 * The flat-lay around the last phone: twelve objects, each with its place
 * (inset-inline-start %, top px), width, tilt and where it slides in from
 * (fx/fy px; fx flips in RTL). home.js also turns each one in from its tilt
 * ± 10–14° (alternating) as it slides.
 */
export const FLAT_OBJECTS = [
  { obj: 'o_tote', start: 4, top: 40, w: 250, rot: -10, fx: -300, fy: -80 },
  { obj: 'o_notebook', start: 22, top: 330, w: 200, rot: 12, fx: -260, fy: 120 },
  { obj: 'o_cake', start: 2, top: 420, w: 190, rot: 0, fx: -300, fy: 160 },
  { obj: 'o_calendar', start: 20, top: 20, w: 170, rot: -6, fx: -200, fy: -200 },
  { obj: 'o_mug', start: 32, top: 520, w: 120, rot: 0, fx: -120, fy: 220 },
  { obj: 'o_keys', start: 62, top: 520, w: 150, rot: 18, fx: 160, fy: 220 },
  { obj: 'o_lunch', start: 64, top: 30, w: 200, rot: 8, fx: 220, fy: -200 },
  { obj: 'o_photos', start: 80, top: 60, w: 210, rot: -12, fx: 300, fy: -80 },
  { obj: 'o_shoes', start: 76, top: 330, w: 220, rot: 10, fx: 280, fy: 120 },
  { obj: 'o_folder', start: 88, top: 420, w: 170, rot: -4, fx: 300, fy: 160 },
  { obj: 'o_cat', start: 50, top: 590, w: 150, rot: -8, fx: 0, fy: 260 },
  { obj: 'o_crayons', start: 62, top: 290, w: 150, rot: 20, fx: 200, fy: 60 },
];

/**
 * Which store-screenshot set each site locale shows.
 *
 * The screenshots come from the store pipeline in ../store-shots/raw/, whose
 * folders are store locales (`en-US`, `pt-PT`) rather than the site's short
 * codes, so the two have to be mapped. A site locale that is absent here has no
 * capture of its own: build.mjs resolves it to `en`, per file.
 *
 * That fallback is deliberate, and it is only for screenshots. A missing
 * *string* is still a hard error (check-content.mjs), because a silently
 * English sentence rots unnoticed — a silently English screenshot is just a
 * screenshot of an app the reader is about to see in English anyway.
 *
 * tools/make-site-shots.py reads this map out of this file, so adding a
 * language is one line here plus a re-run of the converter.
 */
export const SHOT_LOCALE = {
  en: 'en-US', de: 'de', fr: 'fr-FR', es: 'es-ES', it: 'it', nl: 'nl',
  pt: 'pt-PT', sv: 'sv', da: 'da', nb: 'nb', pl: 'pl', cs: 'cs', fi: 'fi',
  tr: 'tr',
  el: 'el', uk: 'uk', bg: 'bg', ro: 'ro', sk: 'sk',
  id: 'id', th: 'th', ja: 'ja', ko: 'ko',
  'zh-Hans': 'zh-Hans', 'zh-Hant': 'zh-Hant',
  // ru, hi, ar — no capture yet, so they resolve to en. Add the line when
  // ../store-shots/raw/<store-locale>/ exists.
};

/**
 * The app screens the site shows, one file per name in shots/<loc>/. Made from
 * the real app with the demo family by familyplanner-app's
 * `tool/site-shots.sh shots <dir> all` (tool/site-shots.json, the same names)
 * and converted by `python3 tools/make-site-shots.py --app <dir>`, which reads
 * this list and is the only thing that writes shots/. Every locale in
 * SHOT_LOCALE has all of them; ru, hi and ar show the English ones.
 */
export const APP_SHOTS = [
  'shot-home', 'shot-calendar', 'shot-shopping', 'shot-todos', 'shot-mealplan',
  'shot-birthdays', 'shot-family', 'shot-notes', 'shot-recipes', 'shot-budget',
  'shot-budget-split', 'shot-cycle', 'shot-habits', 'shot-weather',
  'shot-documents', 'shot-chat', 'shot-map', 'shot-contacts', 'shot-exercise',
  'shot-focus', 'shot-shifts', 'shot-voice', 'shot-cookwith',
];

/**
 * The Apple Watch on the home page: raw file in
 * ../store-listings/watch-shots/<store-locale>/ → site name. Converted by
 * `python3 tools/make-site-shots.py --watch <dir>`, which lays each screen into
 * Apple's own watch picture. The order is the order the bento watch shows them;
 * the first is on the hero's watch when the page opens.
 */
export const WATCH_SHOT_SOURCES = {
  '3-todos': 'shot-watch-todos',
  '2-shopping': 'shot-watch-shopping',
  '4-habits': 'shot-watch-habits',
  '5-quick-note': 'shot-watch-note',
};

/** Intrinsic pixel sizes, measured from the files. Used for width/height so the
 *  page stops shifting layout on every load. */
export const IMAGE_SIZES = {
  'shot-': { width: 640, height: 1391 },
  // The whole watch, screen and band (WATCH_SHOT_SOURCES), 2× its 168 px.
  'shot-watch-': { width: 336, height: 528 },
  'ill-': { width: 840, height: 688 },
  // The web app in a browser window: static/assets/img/web-calendar.webp.
  // 16:10, the aspect the browser frame in the hero and in the "also on your
  // computer" block are both drawn to.
  'web-': { width: 1600, height: 1000 },
  'logo': { width: 512, height: 512 },
  // The home page's generated photos (3:4) and flat-lay objects (square),
  // static/assets/img/home/p_*.webp and o_*.webp.
  'p_': { width: 720, height: 956 },
  'o_': { width: 520, height: 520 },
};

export const imageSize = (name) => {
  if (name.startsWith('shot-watch-')) return IMAGE_SIZES['shot-watch-'];
  if (name.startsWith('shot-')) return IMAGE_SIZES['shot-'];
  if (name.startsWith('ill-')) return IMAGE_SIZES['ill-'];
  if (name.startsWith('web-')) return IMAGE_SIZES['web-'];
  if (name.startsWith('p_')) return IMAGE_SIZES['p_'];
  if (name.startsWith('o_')) return IMAGE_SIZES['o_'];
  return IMAGE_SIZES['logo'];
};

/**
 * Brand transliterations that must never appear. A model translating into
 * Arabic, Japanese or Chinese will transliterate a brand name by default, and
 * that is the failure the positive "contains Daili" check cannot catch.
 */
export const BRAND_TRANSLITERATIONS = [
  'دايلي', 'ديلي', 'デイリー', 'ダイリ', '데일리', '戴利', 'дейли', 'дэйли', 'ไดลี', 'डेली',
];

/** The old product name. Must appear nowhere. */
export const FORBIDDEN_STRINGS = ['FamCanvas'];
