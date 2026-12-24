#!/usr/bin/env node
// Builds the whole site into dist/. Node standard library only — no npm
// dependencies, no node_modules, nothing to audit or upgrade. That is a
// deliberate constraint: it is what makes `git checkout <sha> && npm run build`
// still work years from now, which in turn is what makes gitignoring dist/ safe.
//
// The one rule that matters: a missing content key THROWS. It never falls back
// to English and never renders an empty string. Silent fallback is how
// translations rot unnoticed, and avoiding it is the reason this file exists
// instead of an off-the-shelf static site generator.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  BASE_URL, LOCALES, DEFAULT_LOCALE, dirFor, endonyms, RTL, stores, contact,
  PAGES, imageSize, SHOT_LOCALE, WATCH_SHOT_SOURCES, WEB_APP_URL,
  MEMBERS_COUNT, REVIEWS, HOME_ICONS, HERO_SCENES, RATING, WORKS_ICONS, MEMBER_BADGES, MEMBER_CARDS,
  MEMBER_TILES_AFTER, HOME_FAMILY, HOME_FEATURES, BUDGET_PER_DAY, BUDGET_CURRENCY, EURO_RATES,
  HOME_WIDGETS, ORBIT_RINGS, ORBIT_TILES,
  FLOW_STEPS, FLOW_VIDEO_SIZE, PRIVACY_ICONS, MOSAIC, FLAT_OBJECTS,
  BLOG_POSTS, BLOG_AUTHOR, BLOG_CLUSTERS, BLOG_LOCALES, WHATS_NEW,
  HELP_PUBLIC, LIVE_APP_VERSION, HELP_TOPICS, HELP_ICONS, HELP_LOCALES,
  WALL_GUIDE_PUBLIC,
} from './site.config.mjs';
import { loadAllHelp, visibleHelp, mediaFor } from './tools/help-lib.mjs';
import { loadBlogUi, loadBlogTranslations } from './tools/blog-i18n.mjs';

/** Where the help pages send their anonymous counts (api commit a19d079).
 *  static/.htaccess allows exactly this origin in connect-src. */
const HELP_EVENTS_URL = 'https://api.daili.app/v1/help/events';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
let DIST = path.join(ROOT, 'dist'); // a help test build moves it (see HELP_TEST_ROOT)
const p = (...s) => path.join(ROOT, ...s);

const BUILD_DATE = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// tiny template engine
// ---------------------------------------------------------------------------

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Resolve a dotted path. Throws — never returns undefined. */
function lookup(data, dotted, where) {
  let cur = data;
  for (const part of dotted.split('.')) {
    if (cur === null || typeof cur !== 'object' || !(part in cur)) {
      throw new Error(`missing key '${dotted}' in ${where}`);
    }
    cur = cur[part];
  }
  if (cur === undefined) throw new Error(`key '${dotted}' is undefined in ${where}`);
  return cur;
}

/** Substitute {{{ raw }}} then {{ escaped }} against a resolver. */
function substitute(tpl, resolve) {
  return tpl
    .replace(/\{\{\{\s*([\w.$]+)\s*\}\}\}/g, (_m, key) => String(resolve(key)))
    .replace(/\{\{\s*([\w.$]+)\s*\}\}/g, (_m, key) => escapeHtml(resolve(key)));
}

function render(tpl, data, includes, where) {
  // 1. includes — resolved before anything else; a partial may include
  // another one (the feature sheet holds the store badges), up to 3 deep
  for (let depth = 0; /\{\{>/.test(tpl); depth++) {
    if (depth === 3) throw new Error(`includes nested more than 3 deep in ${where}`);
    tpl = tpl.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_m, name) => {
      if (!(name in includes)) throw new Error(`unknown include '${name}' in ${where}`);
      return includes[name];
    });
  }

  // 2. conditionals — {{? path }}…{{/}} keeps the block only if truthy/non-empty.
  // Innermost first, pass after pass, so a block may hold another one: the
  // store-badge partial has its own {{? site.* }} blocks, and a blog post wraps
  // it in {{? post.storeBadges }} (2026-12-03/003). A block that holds no other
  // matches exactly as before, so pages without nesting render unchanged.
  const cond = /\{\{\?\s*([\w.]+)\s*\}\}((?:(?!\{\{\?)[\s\S])*?)\{\{\/\}\}/g;
  for (let prev = null; prev !== tpl;) {
    prev = tpl;
    tpl = tpl.replace(cond, (_m, key, inner) => {
      let v;
      try { v = lookup(data, key, where); } catch { v = false; }
      const keep = Array.isArray(v) ? v.length > 0 : Boolean(v);
      return keep ? inner : '';
    });
  }

  // 3. loops — {{# path }}…{{/}} with {{ . }} for scalars and {{ .field }} for objects
  tpl = tpl.replace(/\{\{#\s*([\w.]+)\s*\}\}([\s\S]*?)\{\{\/\}\}/g, (_m, key, inner) => {
    const arr = lookup(data, key, where);
    if (!Array.isArray(arr)) throw new Error(`'${key}' is not an array in ${where}`);
    return arr.map((item, i) => substitute(inner, (k) => {
      if (k === '.') return item;
      if (k.startsWith('.')) {
        const f = k.slice(1);
        if (item === null || typeof item !== 'object' || !(f in item)) {
          throw new Error(`missing field '${f}' in ${key}[${i}] in ${where}`);
        }
        return item[f];
      }
      return lookup(data, k, where);
    })).join('');
  });

  // 4. plain substitution
  return substitute(tpl, (k) => lookup(data, k, where));
}

// ---------------------------------------------------------------------------
// load inputs
// ---------------------------------------------------------------------------

const read = (rel) => fs.readFileSync(p(rel), 'utf8');

const content = Object.fromEntries(
  LOCALES.map((loc) => {
    const file = `content/${loc}.json`;
    if (!fs.existsSync(p(file))) {
      throw new Error(`locale '${loc}' is in LOCALES but ${file} does not exist`);
    }
    return [loc, JSON.parse(read(file))];
  }),
);

const templates = Object.fromEntries(
  fs.readdirSync(p('templates')).filter((f) => f.endsWith('.html'))
    .map((f) => [f, read(`templates/${f}`)]),
);

const includes = { storebadges: templates['_storebadges.html'], featuresheet: templates['_featuresheet.html'] };

// ---------------------------------------------------------------------------
// per-locale/page helpers
// ---------------------------------------------------------------------------

const pageById = Object.fromEntries(PAGES.map((pg) => [pg.id, pg]));

/** A page's own literal meta, if it carries any. Plain object, or a function of
 *  locale for a page that exists in more than one language. */
const ownMeta = (pg, loc) => (typeof pg.meta === 'function' ? pg.meta(loc) : pg.meta);

/** A page body's file: relative to legal/ unless it names its own folder. */
const bodyFile = (pg, loc) => (pg.body[loc].includes('/') ? pg.body[loc] : `legal/${pg.body[loc]}`);

/** The text of a legal body's <h1>, tags dropped and entities decoded. Throws
 *  without one: the page's <title> is its own heading. */
function legalH1(file) {
  const m = read(file).match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!m) throw new Error(`${file} has no <h1> — a legal page's <title> is its own heading`);
  const text = m[1].replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' })[n])
    .replace(/\s+/g, ' ').trim();
  if (!text) throw new Error(`${file} has an empty <h1>`);
  return text;
}

/**
 * Privacy and Terms carry their own <title> and description (2026-10-29/002),
 * not the home page's: the body's <h1> + " — Daili", so no title needs a
 * translation of its own, and meta.privacyDescription / termsDescription.
 */
const LEGAL_DESCRIPTION = { privacy: 'meta.privacyDescription', terms: 'meta.termsDescription' };

/** A page's own meta, if it carries any: a literal (plain object, or a
 *  function of locale for a page in more than one language), or a legal
 *  page's. Undefined for the pages that read content/<loc>.json's meta. */
const metaFor = (pg, loc) => {
  if (pg.id in LEGAL_DESCRIPTION) {
    return {
      title: `${legalH1(bodyFile(pg, loc))} — Daili`,
      description: lookup(content[loc], LEGAL_DESCRIPTION[pg.id], `content/${loc}.json`),
    };
  }
  return ownMeta(pg, loc);
};

/**
 * The blog in several languages (2026-11-17/001). BLOG_LOCALES names the
 * languages; blog/ui/<loc>.json holds each one's fixed words; a post exists in
 * a language other than English only when blog/<slug>.<loc>.html and .json
 * both exist (tools/blog-i18n.mjs reads and checks them). Anything wrong
 * throws here, before a page is written: never English words on a translated
 * page, never half a translation.
 */
for (const l of BLOG_LOCALES) {
  if (!LOCALES.includes(l)) throw new Error(`BLOG_LOCALES has '${l}', which is not in LOCALES`);
}
if (BLOG_LOCALES[0] !== DEFAULT_LOCALE || new Set(BLOG_LOCALES).size !== BLOG_LOCALES.length) {
  throw new Error(`BLOG_LOCALES must start with '${DEFAULT_LOCALE}' (the source) and name each language once`);
}
const blogUiLoaded = loadBlogUi({ root: ROOT, blogLocales: BLOG_LOCALES });
if (blogUiLoaded.errors.length) throw new Error(`blog/ui/ has ${blogUiLoaded.errors.length} error(s):\n${blogUiLoaded.errors.join('\n')}`);
const blogUi = blogUiLoaded.ui;
const blogTrLoaded = loadBlogTranslations({ root: ROOT, posts: BLOG_POSTS, blogLocales: BLOG_LOCALES });
if (blogTrLoaded.errors.length) throw new Error(`blog/ has ${blogTrLoaded.errors.length} translation error(s):\n${blogTrLoaded.errors.join('\n')}`);
/** slug → loc → { meta, body, html, json } for every translation. */
const blogTr = blogTrLoaded.byPost;
/** The languages a post exists in, English first. */
const postLocales = (post) => BLOG_LOCALES.filter((l) => l === DEFAULT_LOCALE || Boolean(blogTr[post.slug]?.[l]));
/** A post's words in a language it exists in: the English entry with the translation's words over it. */
const postIn = (post, loc) => (loc === DEFAULT_LOCALE ? post : { ...post, ...blogTr[post.slug][loc].meta });
/** A post's body in a language it exists in. */
const postBodyIn = (post, loc) => (loc === DEFAULT_LOCALE ? read(`blog/${post.body}`) : blogTr[post.slug][loc].body);
/** The languages with at least one post: each gets its own /<loc>/blog/. */
const blogIndexLocales = BLOG_LOCALES.filter((l) => BLOG_POSTS.some((post) => postLocales(post).includes(l)));
/** '/blog/' for English, '/de/blog/', … */
const blogHome = (loc) => `${dirFor(loc)}blog/`;
/**
 * The header's and footer's Blog link: a language with its own index links
 * there; every other one to the English blog, saying so with hreflang/lang.
 * English keeps exactly the attributes it always had.
 */
const blogLinkAttrs = (loc) => (loc !== DEFAULT_LOCALE && blogIndexLocales.includes(loc)
  ? `href="${blogHome(loc)}"`
  : `href="/blog/" hreflang="en" lang="en"`);
/**
 * The header's Wall display link (2026-11-21/001): the one English guide from
 * every language, so a non-English page says so with hreflang="en" (the link
 * text stays in the page's language, so no lang=). Empty while
 * WALL_GUIDE_PUBLIC is false, which drops the link from the menu.
 */
const wallLinkAttrs = (loc) => (!WALL_GUIDE_PUBLIC ? ''
  : loc === DEFAULT_LOCALE ? 'href="/wall-display/"'
  : 'href="/wall-display/" hreflang="en"');

/**
 * Blog posts become pages here rather than being hand-written into PAGES.
 * Twenty posts is twenty near-identical entries, and the one thing that must be
 * identical across all of them is the cluster rule below.
 *
 * A post that exists in English only has `cluster: null`, and that is
 * load-bearing: a blog page that claimed alternates it does not have would
 * emit hreflang links to pages that never point back — exactly the "hreflang
 * has no return tag" trap the comment above renderHead's hreflang block warns
 * about. A post with a translation gets its own cluster, `blog:<slug>`, of
 * exactly the languages it exists in (x-default the English page).
 * tools/check-build.mjs section 11 asserts both, so a refactor cannot quietly
 * undo them.
 */
const blogPages = BLOG_POSTS.map((post) => {
  const locales = postLocales(post);
  return {
    id: `blog:${post.slug}`,
    template: 'blogpost.html',
    locales,
    cluster: locales.length > 1 ? `blog:${post.slug}` : null,
    out: (loc) => `${blogHome(loc).slice(1)}${post.slug}/index.html`,
    priority: () => '0.6',
    meta: (loc) => {
      const w = postIn(post, loc);
      return { title: w.title, description: w.description };
    },
    post,
  };
});

/**
 * A post's cluster has to be one of the five in BLOG_CLUSTERS. Nothing renders
 * clusters yet, which is exactly why this throws: an unrendered typo is
 * invisible until the day /blog/ starts grouping by it, and then it is a silent
 * sixth cluster containing one post.
 */
for (const post of BLOG_POSTS) {
  if (!(post.cluster in BLOG_CLUSTERS)) {
    throw new Error(`BLOG_POSTS '${post.slug}' has cluster '${post.cluster}', which is not a key in BLOG_CLUSTERS (${Object.keys(BLOG_CLUSTERS).join(', ')})`);
  }
}

/**
 * `storeBadges` is optional and means one thing: `true` puts the store buttons
 * at the end of the post's CTA box (2026-12-03/003). Anything else that is set
 * ('yes', 1, false) is a typo or a doubt, so it throws rather than guessing.
 */
for (const post of BLOG_POSTS) {
  if ('storeBadges' in post && post.storeBadges !== true) {
    throw new Error(`BLOG_POSTS '${post.slug}' has storeBadges ${JSON.stringify(post.storeBadges)}; use storeBadges: true or leave it out`);
  }
}

/**
 * A post's `features` drive the links between the blog and the feature pages,
 * so each one has to be a feature that has a page. Same reasoning as the
 * cluster check above: a typo would otherwise be a link to a 404, or a post
 * silently missing from its feature page.
 */
const pagedFeatures = HOME_FEATURES.filter((d) => d.page).map((d) => d.slug);
for (const post of BLOG_POSTS) {
  if (!Array.isArray(post.features) || post.features.length < 1 || post.features.length > 2) {
    throw new Error(`BLOG_POSTS '${post.slug}' must have features: ['<slug>'] with 1–2 entries, the first the primary`);
  }
  for (const f of post.features) {
    if (!pagedFeatures.includes(f)) {
      throw new Error(`BLOG_POSTS '${post.slug}' has feature '${f}', which is not a HOME_FEATURES slug with page: true (${pagedFeatures.join(', ')})`);
    }
  }
}

/** The blog index: /blog/, plus /<loc>/blog/ for every language with a post.
 *  While only English exists it is outside every cluster, like an
 *  English-only post; with more, the indexes form their own cluster. */
const blogIndexPage = {
  id: 'blogindex',
  template: 'blogindex.html',
  locales: blogIndexLocales,
  cluster: blogIndexLocales.length > 1 ? 'blogindex' : null,
  out: (loc) => `${blogHome(loc).slice(1)}index.html`,
  priority: () => '0.6',
  meta: (loc) => ({ title: blogUi[loc].index.title, description: blogUi[loc].index.description }),
};

/**
 * The help center: help/<locale>/<topic>/<slug>.md, parsed by
 * tools/help-lib.mjs. English is the source; a translation is its text only.
 * tools/check-help.mjs has already run by the time this does, so an error here
 * means someone ran build.mjs on its own — it still refuses to render a broken
 * article rather than half of one.
 *
 * Every HELP_LOCALES locale gets the same pages under dirFor(loc) + 'help/'
 * (English at /help/), in that locale's layout. With more than one of them the
 * pages form their own hreflang cluster ('help'), x-default English; with
 * English alone there is no cluster and no hreflang, as before. While
 * HELP_PUBLIC is false every help page is noindex, which also keeps it out of
 * the sitemap. Pages show only what the live app has (`since` <=
 * LIVE_APP_VERSION); help/<locale>.json carries everything.
 *
 * HELP_TEST_ROOT / HELP_TEST_LOCALES / HELP_TEST_DIST exist for
 * tools/test-check-help.mjs alone: they build a fixture's help (and the rest of
 * the site) into a scratch folder, to prove a translated locale renders. Such a
 * build never passes check-build, and says so loudly.
 */
const HELP_TEST = Boolean(process.env.HELP_TEST_ROOT);
if (HELP_TEST && !(process.env.HELP_TEST_LOCALES && process.env.HELP_TEST_DIST)) {
  throw new Error('HELP_TEST_ROOT needs HELP_TEST_LOCALES and HELP_TEST_DIST too');
}
if (HELP_TEST) console.warn(`!! HELP_TEST_ROOT=${process.env.HELP_TEST_ROOT} — a help test build into ${process.env.HELP_TEST_DIST}, never deploy it`);
const HELP_ROOT = HELP_TEST ? path.resolve(process.env.HELP_TEST_ROOT) : ROOT;
const helpLocales = HELP_TEST ? process.env.HELP_TEST_LOCALES.split(',') : HELP_LOCALES;
if (HELP_TEST) DIST = path.resolve(process.env.HELP_TEST_DIST);

const helpAll = loadAllHelp({ root: HELP_ROOT, topics: HELP_TOPICS, icons: HELP_ICONS, helpLocales, locales: LOCALES, liveVersion: LIVE_APP_VERSION });
if (helpAll.errors.length) {
  throw new Error(`help/ has ${helpAll.errors.length} error(s) — run node tools/check-help.mjs:\n${helpAll.errors.join('\n')}`);
}
const help = helpAll.en;
/** locale → its help (loadHelp/loadTranslation shape), for every built locale. */
const helpByLocale = Object.fromEntries(helpAll.built.map((h) => [h.locale, h]));
/** locale → what its pages show. Every built locale has every article, so the
 *  set is the same everywhere; only the words differ. */
const helpShownByLocale = Object.fromEntries(helpAll.built.map((h) => [h.locale, visibleHelp(h, LIVE_APP_VERSION)]));
const helpShown = helpShownByLocale.en;
/** '/help/' for English, '/de/help/', '/zh-hant/help/', … */
const helpHome = (loc) => `${dirFor(loc)}help/`;
const helpOut = (loc, rest) => `${helpHome(loc).slice(1)}${rest}`;
const helpArticleUrl = (a, loc) => `${helpHome(loc)}${a.topic}/${a.slug}/`;
/** A _ui.json string, escaped, with its {placeholders} filled by ready HTML. */
const uiHtml = (s, vars = {}) => escapeHtml(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
const uiText = (s, vars = {}) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

const helpBase = {
  locales: helpLocales,
  cluster: helpLocales.length > 1 ? 'help' : null,
  noindex: !HELP_PUBLIC,
  priority: () => '0.5',
};
const helpArticleIn = (id, loc) => helpByLocale[loc].articles.find((a) => a.id === id);
/**
 * The attributes of a link from a site page to one help article: the page's
 * own language where the help has it, else the English article, saying so
 * with hreflang like the footer's help link. Throws if the article is not shown yet
 * (since > LIVE_APP_VERSION), so a page never links to a missing page.
 */
function helpLinkAttrs(id, loc) {
  const own = helpLocales.includes(loc);
  const hl = own ? loc : DEFAULT_LOCALE;
  const a = helpShownByLocale[hl]?.articles.find((x) => x.id === id);
  // A help test build has fixture articles only: point at its help home.
  if (!a && HELP_TEST) return `href="${helpHome(hl)}"`;
  if (!a) throw new Error(`help article '${id}' is not shown in ${hl} (missing, or since > LIVE_APP_VERSION ${LIVE_APP_VERSION}) — a site page links to it`);
  // hreflang only, no lang: the link's words are in the page's language.
  return `href="${helpArticleUrl(a, hl)}"${own ? '' : ` hreflang="${DEFAULT_LOCALE}"`}`;
}
/** The home page's link to the AI-apps article (home.screens.ai.more). */
const AI_APPS_HELP = 'anywhere-ai-apps';
/** The footer's and home page's link to the safety article (footer.safety, home.privacy.safetyLink). */
const SAFETY_HELP = 'account-safety';
/**
 * A faq.items answer with every {help:<article id>} filled by that help
 * article's link attributes (`<a {help:anywhere-watch}>More in Help</a>`), in
 * the page's language where the help has it. An unknown or not-yet-live id
 * throws in helpLinkAttrs, so the FAQ never links to a missing page.
 */
const faqAnswer = (a, loc) => a.replace(/\{help:([a-z0-9-]+)\}/g, (_, id) => helpLinkAttrs(id, loc));
const helpPages = [
  {
    ...helpBase,
    id: 'helpindex',
    template: 'helpindex.html',
    out: (loc) => helpOut(loc, 'index.html'),
    meta: (loc) => ({ title: helpByLocale[loc].ui.metaTitle, description: helpByLocale[loc].ui.metaDescription }),
    help: { kind: 'index' },
  },
  ...helpShown.topics.map((t) => ({
    ...helpBase,
    id: `help:${t}`,
    template: 'helptopic.html',
    out: (loc) => helpOut(loc, `${t}/index.html`),
    meta: (loc) => {
      const { ui } = helpByLocale[loc];
      return { title: uiText(ui.pageTitle, { title: ui.topics[t].title }), description: ui.topics[t].summary };
    },
    help: { kind: 'topic', topic: t },
  })),
  ...helpShown.articles.map((en) => ({
    ...helpBase,
    id: `help:${en.id}`,
    template: 'helparticle.html',
    out: (loc) => helpOut(loc, `${en.topic}/${en.slug}/index.html`),
    meta: (loc) => {
      const a = helpArticleIn(en.id, loc);
      return { title: uiText(helpByLocale[loc].ui.pageTitle, { title: a.title }), description: a.summary };
    },
    help: { kind: 'article', id: en.id },
  })),
];

/**
 * The feature pages (2026-10-16/006): one per HOME_FEATURES entry with
 * `page: true`, in every locale, each its own hreflang cluster. English at
 * /features/<slug>/, every other locale at /<loc>/features/<slug>/, the
 * English slug everywhere. 🔴 These URLs never move: they become the app's
 * deep links (site.config.mjs HOME_FEATURES says the same).
 *
 * The title is the card's feature name + " · daili", the description the
 * page's lead, so neither can drift from what the page shows.
 */
const featureOut = (slug, loc) => `${dirFor(loc).slice(1)}features/${slug}/index.html`;
const featureUrl = (slug, loc) => `${dirFor(loc)}features/${slug}/`;
const featureCard = (d, loc) => lookup(content[loc], `home.day.cards.${HOME_FEATURES.indexOf(d)}`, `content/${loc}.json`);
const featurePages = HOME_FEATURES.filter((d) => d.page).map((d) => ({
  id: `feature:${d.slug}`,
  template: 'feature.html',
  locales: 'all',
  cluster: `feature:${d.slug}`,
  out: (loc) => featureOut(d.slug, loc),
  priority: () => '0.7',
  meta: (loc) => ({
    title: `${featureCard(d, loc).h3} · daili`,
    description: lookup(content[loc], `features.pages.${d.slug}.lead`, `content/${loc}.json`),
  }),
  feature: d,
}));

/**
 * The wall display guide (2026-11-12/001): daili.app/wall-display/, English
 * only and outside every cluster, like an English-only blog post. Every word is in
 * wall/en.json; a translation would be a wall/<loc>.json of the same shape
 * plus its locale here. The page is rendered complete (every device's guide
 * is in the HTML), wall.js only shows one device at a time. While
 * WALL_GUIDE_PUBLIC is false it is noindex, which also keeps it out of the
 * sitemap.
 */
const wallFile = (loc) => `wall/${loc}.json`;
/** The device list's line drawings (from the mock), keyed by a device's
 *  `icon`. Plain shapes, never a brand logo. */
const WALL_ICONS = {
  'tablet-portrait': '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  'tablet-landscape': '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M18.5 11v2"/>',
  laptop: '<rect x="4.5" y="5" width="15" height="10.5" rx="1.8"/><path d="M2.5 19h19"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  tv: '<rect x="2.5" y="6" width="19" height="12.5" rx="2"/><path d="M8 3l4 3 4-3"/>',
};
/** The hero's screenshot of the wall board (2026-11-12/002), 1600×900. A
 *  placeholder that will be swapped for a new file of the same name and size:
 *  nothing may depend on what it shows. versionAssets() adds its ?v=. */
const WALL_BOARD_IMG = '/assets/img/wall/board.webp';
/** Ids already used on the page: a device may not take one of them. */
const WALL_RESERVED_IDS = ['main', 'guide', 'navmenu'];

/** Reads wall/en.json and refuses a broken one, naming where. */
function loadWall(file) {
  let w;
  try { w = JSON.parse(read(file)); } catch (e) { throw new Error(`${file} is not valid JSON: ${e.message}`); }
  const bad = (where, msg) => { throw new Error(`${file}: ${where} ${msg}`); };
  const str = (obj, key, where) => {
    const v = obj && obj[key];
    if (typeof v !== 'string' || !v.trim()) bad(`${where}.${key}`, 'must be a non-empty string');
    return v;
  };
  const list = (obj, key, where, n) => {
    const v = obj && obj[key];
    if (!Array.isArray(v) || !v.length) bad(`${where}.${key}`, 'must be a non-empty list');
    if (n && v.length !== n) bad(`${where}.${key}`, `must have exactly ${n} entries, has ${v.length}`);
    return v;
  };
  const strs = (obj, key, where, n) => list(obj, key, where, n).forEach((_, i, a) => str(a, i, `${where}.${key}`));
  for (const k of ['title', 'description']) str(w.meta, k, 'meta');
  if (w.meta.description.length > 155) bad('meta.description', `is ${w.meta.description.length} characters, at most 155`);
  for (const k of ['eyebrow', 'h1', 'intro']) str(w.hero, k, 'hero');
  strs(w.hero, 'how', 'hero');
  str(w, 'tabletAlt', '');
  for (const k of ['devicesLabel', 'devicesHeading', 'guessed', 'progress', 'done', 'copy', 'copied']) str(w.ui, k, 'ui');
  if (!w.ui.progress.includes('{n}') || !w.ui.progress.includes('{total}')) bad('ui.progress', 'must contain {n} and {total}');
  const seen = new Set();
  list(w, 'devices', '').forEach((d, i) => {
    const at = `devices[${i}]`;
    const id = str(d, 'id', at);
    if (!/^[a-z][a-z0-9-]*$/.test(id)) bad(`${at}.id`, `"${id}" must be lowercase letters, digits and dashes`);
    if (seen.has(id)) bad(`${at}.id`, `"${id}" is a duplicate id`);
    if (WALL_RESERVED_IDS.includes(id)) bad(`${at}.id`, `"${id}" is already an id on the page`);
    seen.add(id);
    const where = `devices[${i}] (${id})`;
    for (const k of ['name', 'sub', 'lead']) str(d, k, where);
    if (!(str(d, 'icon', where) in WALL_ICONS)) bad(`${where}.icon`, `"${d.icon}" is not an icon key (${Object.keys(WALL_ICONS).join(', ')})`);
    // "plain": true = information, not a setup: no "Done" ticks, no progress bar.
    if ('plain' in d && typeof d.plain !== 'boolean') bad(`${where}.plain`, 'must be true or false');
    list(d, 'facts', where).forEach((f, j) => { str(f, 'label', `${where}.facts[${j}]`); str(f, 'value', `${where}.facts[${j}]`); });
    if (!Array.isArray(d.jobs) || !d.jobs.length) bad(where, 'has no jobs');
    d.jobs.forEach((j, k) => {
      const jat = `${where}.jobs[${k}]`;
      str(j, 'title', jat);
      if (!Array.isArray(j.steps) || !j.steps.length) bad(jat, 'has no steps');
      j.steps.forEach((_, s) => str(j.steps, s, `${jat}.steps`));
      if (j.extra === undefined) return;
      if (!Array.isArray(j.extra)) bad(`${jat}.extra`, 'must be a list');
      j.extra.forEach((x, e) => {
        const keys = x && typeof x === 'object' ? Object.keys(x) : [];
        if (keys.length !== 1 || !['command', 'note', 'tip'].includes(keys[0])) bad(`${jat}.extra[${e}]`, 'must be exactly one of { "command" }, { "note" }, { "tip" }');
        str(x, keys[0], `${jat}.extra[${e}]`);
      });
    });
  });
  for (const k of ['hangUp', 'safety', 'help']) { str(w[k], 'title', k); list(w[k], 'items', k); }
  w.hangUp.items.forEach((_, i) => str(w.hangUp.items, i, 'hangUp.items'));
  w.safety.items.forEach((_, i) => str(w.safety.items, i, 'safety.items'));
  w.help.items.forEach((it, i) => { str(it, 'q', `help.items[${i}]`); str(it, 'a', `help.items[${i}]`); });
  return w;
}
/** English is the source; any other wall/<loc>.json of a LOCALES locale is a
 *  translation and builds its page with no other change. It must list the
 *  same devices with the same number of jobs (the ticks are kept per device
 *  and job number). */
const wallByLocale = { en: loadWall(wallFile('en')) };
for (const f of fs.readdirSync(p('wall')).filter((f) => f.endsWith('.json')).sort()) {
  const loc = f.slice(0, -'.json'.length);
  if (loc === 'en') continue;
  if (!LOCALES.includes(loc)) throw new Error(`${wallFile(loc)}: '${loc}' is not a locale in LOCALES`);
  const w = loadWall(wallFile(loc));
  const shape = (x) => x.devices.map((d) => `${d.id}:${d.jobs.length}`).join(' ');
  if (shape(w) !== shape(wallByLocale.en)) throw new Error(`${wallFile(loc)}: devices and job counts must match wall/en.json (${shape(wallByLocale.en)}), found ${shape(w)}`);
  wallByLocale[loc] = w;
}
const wall = wallByLocale.en;
const wallLocales = LOCALES.filter((l) => l in wallByLocale);

/** One line of guide text as HTML: escaped, then **bold** → <b> and
 *  `code` → <code>. A < or a lone ** or ` is a typo, so it throws. */
function wallInline(s, where) {
  if (/[<>]/.test(s)) throw new Error(`wall: ${where} contains < or > — write **bold** and \`code\`, not HTML`);
  const html = escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  if (html.includes('**') || html.includes('`')) throw new Error(`wall: ${where} has an unclosed ** or \` in "${s}"`);
  return html;
}

/** The pieces templates/wall.html places. Words from wall/<loc>.json only. */
function renderWall(w) {
  // The hero picture: loaded at once and first, it is the largest thing above the fold.
  const tablet = `  <figure class="tablet"><img src="${WALL_BOARD_IMG}" width="1600" height="900" alt="${escapeHtml(w.tabletAlt)}" loading="eager" fetchpriority="high"></figure>`;
  const how = w.hero.how.map((s, i) => `      <li><b>${i + 1}</b> ${escapeHtml(s)}</li>`).join('\n');
  const devList = w.devices.map((d) => `      <li><a class="dev" href="#${d.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${WALL_ICONS[d.icon]}</svg><span>${escapeHtml(d.name)}<small>${escapeHtml(d.sub)}</small></span></a></li>`).join('\n');
  const extra = (x, where) => {
    if ('command' in x) return `<div class="cmd"><pre>${escapeHtml(x.command)}</pre><button type="button" data-copy hidden>${escapeHtml(w.ui.copy)}</button></div>`;
    if ('tip' in x) return `<p class="tip">${wallInline(x.tip, where)}</p>`;
    return `<p>${wallInline(x.note, where)}</p>`;
  };
  const sections = w.devices.map((d) => {
    const at = `devices (${d.id})`;
    const jobs = d.jobs.map((j, i) => `      <section class="job">
        <span class="num">${i + 1}</span>
        <div>
          <h3>${escapeHtml(j.title)}</h3>
          <ol>${j.steps.map((s, k) => `<li>${wallInline(s, `${at} jobs[${i}].steps[${k}]`)}</li>`).join('')}</ol>
          ${(j.extra || []).map((x, k) => extra(x, `${at} jobs[${i}].extra[${k}]`)).join('')}${d.plain ? '' : `
          <label class="check" hidden><input type="checkbox" data-k="${d.id}${i}"> ${escapeHtml(w.ui.done)}</label>`}
        </div>
      </section>`).join('\n');
    // A plain device (information, not a setup) has no ticks and no progress bar.
    const progress = d.plain ? '' : `
      <div class="progress" hidden><span aria-live="polite">${escapeHtml(uiText(w.ui.progress, { n: 0, total: d.jobs.length }))}</span><span class="bar"><i></i></span></div>`;
    return `    <section class="wall-dev" id="${d.id}" aria-labelledby="${d.id}-name">
      <h2 id="${d.id}-name">${escapeHtml(d.name)}</h2>
      <p class="lead">${escapeHtml(d.lead)}</p>
      <dl class="facts">${d.facts.map((f) => `<div class="fact"><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`).join('')}</dl>${progress}
      <div class="steps">
${jobs}
      </div>
    </section>`;
  }).join('\n');
  return {
    hero: w.hero, ui: w.ui, hangUp: w.hangUp, safety: w.safety, help: w.help,
    how, tablet, devList, sections,
    hangUpItems: w.hangUp.items.map((s, i) => `        <li>${wallInline(s, `hangUp.items[${i}]`)}</li>`).join('\n'),
    safetyItems: w.safety.items.map((s, i) => `        <li>${wallInline(s, `safety.items[${i}]`)}</li>`).join('\n'),
    helpItems: w.help.items.map((it, i) => `      <details><summary>${wallInline(it.q, `help.items[${i}].q`)}</summary><p>${wallInline(it.a, `help.items[${i}].a`)}</p></details>`).join('\n'),
  };
}

/** English alone: no cluster and no hreflang, like an English-only blog post. With a
 *  translation the guide's pages form their own cluster ('wall'). */
const wallPage = {
  id: 'wall',
  template: 'wall.html',
  locales: wallLocales,
  cluster: wallLocales.length > 1 ? 'wall' : null,
  noindex: !WALL_GUIDE_PUBLIC,
  out: (loc) => `${dirFor(loc).slice(1)}wall-display/index.html`,
  priority: () => '0.6',
  meta: (loc) => ({ title: wallByLocale[loc].meta.title, description: wallByLocale[loc].meta.description }),
  wall: wallByLocale,
};

/** Everything the build loops over: the manifest, the index, one page per post,
 *  the help center, the feature pages and the wall display guide. */
const allPages = [...PAGES, blogIndexPage, ...blogPages, ...helpPages, ...featurePages, wallPage];

/** "2 September 2026" — the byline's readable half. The machine-readable half
 *  is the raw ISO string in <time datetime>. */
const formatDate = (iso, loc = 'en') => new Intl.DateTimeFormat(loc === 'en' ? 'en-GB' : loc, {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${iso}T00:00:00Z`));

/** RFC 822, which is what RSS requires — not ISO 8601. Built by hand from UTC
 *  parts rather than toUTCString() so the format cannot drift with the locale
 *  or the host's clock: 'Wed, 02 Sep 2026 00:00:00 GMT'. */
const RFC822_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const RFC822_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const rfc822 = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`);
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${RFC822_DAYS[d.getUTCDay()]}, ${dd} ${RFC822_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} 00:00:00 GMT`;
};

/**
 * Posts newest first, with the derived fields the index and the feed both need.
 * One list, so the page and the feed can never disagree about what exists or
 * what order it is in.
 */
const blogListIn = (loc) => [...BLOG_POSTS]
  .filter((post) => postLocales(post).includes(loc))
  .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug))
  .map((post) => ({
    ...postIn(post, loc),
    url: `${blogHome(loc)}${post.slug}/`,
    absUrl: `${BASE_URL}${blogHome(loc)}${post.slug}/`,
    publishedLabel: formatDate(post.published, loc),
    pubDate: rfc822(post.published),
  }));
/** The English list: the /blog/ index and the feed (which stays English). */
const blogList = blogListIn(DEFAULT_LOCALE);

/** Text for between tags: &, < and > escaped, quotes left as typed. The
 *  English newsletter sentence ("What's new …") was inline in the template
 *  with a bare apostrophe; this keeps it letter for letter. */
const escapeText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** A blog page's fixed words (blog/ui/<loc>.json) for templates/blogpost.html,
 *  ready for {{{ }}}: text escaped as text, the placeholder as an attribute. */
const blogUiHtml = (loc) => {
  const u = blogUi[loc];
  const n = u.newsletter;
  return {
    faqHeading: escapeText(u.faqHeading),
    newsletter: {
      heading: escapeText(n.heading), text: escapeText(n.text), label: escapeText(n.label),
      placeholder: escapeHtml(n.placeholder), button: escapeText(n.button), honeypot: escapeText(n.honeypot),
      unsubscribe: escapeText(n.unsubscribe), privacy: escapeText(n.privacy),
    },
    // The policy in the page's language where it exists, like the footer's.
    privacyHref: pageExistsIn(pageById.privacy, loc) ? urlFor(pageById.privacy, loc) : urlFor(pageById.privacy, DEFAULT_LOCALE),
  };
};

/**
 * The links between the blog and the feature pages (2026-10-20/002), all from
 * each post's `features`, and only ever to posts in the page's own language:
 * a feature page in language L lists the posts that exist in L, so a reader
 * is never sent to an article in another language from there. The words are
 * blog/ui/<loc>.json's.
 */
const blogLinkItem = (p, pad) => `${pad}<li><a href="${p.url}">${escapeHtml(p.title)}</a><p>${escapeHtml(p.description)}</p></li>`;

/** A feature page's "From the blog": the 3 newest tagged posts in its
 *  language, or nothing at all (no empty heading) when there is none. */
function featureBlogBlock(slug, loc) {
  if (!BLOG_LOCALES.includes(loc)) return '';
  const posts = blogListIn(loc).filter((p) => p.features.includes(slug)).slice(0, 3);
  if (!posts.length) return '';
  return `      <section class="fs-blog" aria-labelledby="fs-blog-h">
        <h2 id="fs-blog-h">${escapeHtml(blogUi[loc].fromTheBlog)}</h2>
        <ul>
${posts.map((p) => blogLinkItem(p, '          ')).join('\n')}
        </ul>
        <a class="fs-blog-all" href="${blogHome(loc)}">${escapeHtml(blogUi[loc].allArticles)}</a>
      </section>`;
}

/** A post's CTA line to its primary feature's page in the post's language,
 *  named as that page's <h1> (the feature card's name). */
function postFeatureLink(post, loc) {
  const d = HOME_FEATURES.find((f) => f.slug === post.features[0]);
  return `<p class="post-cta-link"><a href="${featureUrl(d.slug, loc)}">${uiHtml(blogUi[loc].seeHowFeature, { feature: escapeHtml(featureCard(d, loc).h3) })}</a></p>`;
}

/** "Keep reading": 2 other posts of the same language, those sharing the
 *  primary feature first, then the same cluster, newest first in each group.
 *  Nothing when there are none. */
function postKeepReading(post, loc) {
  const others = blogListIn(loc).filter((p) => p.slug !== post.slug);
  const byFeature = others.filter((p) => p.features.includes(post.features[0]));
  const byCluster = others.filter((p) => p.cluster === post.cluster && !byFeature.includes(p));
  const posts = [...byFeature, ...byCluster].slice(0, 2);
  if (!posts.length) return '';
  return `  <section class="post-more" aria-labelledby="post-more-h">
    <h2 id="post-more-h">${escapeHtml(blogUi[loc].keepReading)}</h2>
    <ul>
${posts.map((p) => blogLinkItem(p, '      ')).join('\n')}
    </ul>
  </section>`;
}

const localesFor = (pg) => (pg.locales === 'all' ? LOCALES : pg.locales.filter((l) => LOCALES.includes(l)));
const urlFor = (pg, loc) => {
  const out = pg.out(loc);
  return '/' + (out.endsWith('/index.html') ? out.slice(0, -'index.html'.length) : out === 'index.html' ? '' : out);
};
const absUrl = (pg, loc) => BASE_URL + urlFor(pg, loc);

/** Pages that exist in a given locale, used by the language picker. */
const pageExistsIn = (pg, loc) => localesFor(pg).includes(loc);

/** The chip's label. Both Chinese builds read ZH — 3.5 characters of "简体中文"
 *  in a pill is unreadable, and the menu underneath is where 简体 and 繁體 are
 *  told apart. */
const langCode = (loc) => loc.split('-')[0].toUpperCase();

/**
 * The language navigation.
 *
 * With two locales a dropdown is worse than a single pill, so this renders the
 * toggle the hand-written site had. Past two it becomes a <details> disclosure —
 * the only widget that gives a real popover with zero JavaScript, keyboard
 * accessible for free and no focus-trap code.
 *
 * Either way every entry is a real <a href> to a real URL, so the picker doubles
 * as 23 crawlable internal links reinforcing the hreflang cluster. And every
 * label is an endonym: a picker written in the current page's language is
 * unreadable to the person trying to escape it.
 */
function renderLangNav(pg, loc) {
  // A locale that does not have this page falls back to its landing page, so
  // the picker can never link to a 404.
  const target = (other) => (pageExistsIn(pg, other) ? urlFor(pg, other) : dirFor(other));
  const others = LOCALES.filter((l) => l !== loc);

  if (LOCALES.length === 2) {
    const other = others[0];
    return `      <a class="lang" href="${target(other)}" hreflang="${other}" lang="${other}" data-lang="${other}">${endonyms[other]}</a>`;
  }

  const rows = [...LOCALES]
    .sort((a, b) => new Intl.Collator('en').compare(endonyms[a], endonyms[b]))
    .map((l) => {
      const current = l === loc ? ' aria-current="true"' : '';
      // <bdi>, not dir="rtl" on the row. The row is a flex line — code, then
      // endonym — and dir on the <a> reverses that line, so on an LTR page the
      // Arabic row alone came out mirrored and fell out of the column. <bdi>
      // isolates the name's own direction without touching the layout, and it
      // needs no attribute: it detects RTL from the text itself.
      return `          <li><a href="${target(l)}" hreflang="${l}" lang="${l}" data-lang="${l}"${current}><small>${langCode(l)}</small><bdi>${endonyms[l]}</bdi></a></li>`;
    }).join('\n');

  // The summary is the code, not the endonym: at 23 locales the chip has to fit
  // beside a burger on a 390px phone, and "Bahasa Indonesia" does not. The
  // aria-label stays the translated word for "Language", so what a screen
  // reader announces is a sentence rather than two letters.
  return `      <details class="langpicker">
        <summary aria-label="${escapeHtml(content[loc].nav.language)}"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/></svg>${langCode(loc)}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
        <div class="langpicker-menu">
          <ul>
${rows}
          </ul>
        </div>
      </details>`;
}

/** One consistent footer everywhere. The hand-written pages each had a
 *  different one; generating it is how they stop drifting. */
function renderFooterLinks(loc) {
  const c = content[loc];
  const support = loc === DEFAULT_LOCALE ? '/support.html' : `${dirFor(loc)}support.html`;
  const whatsNew = loc === 'de' ? '/neuigkeiten.html' : '/whats-new.html';
  const whatsNewLang = loc === 'de' ? 'de' : 'en';
  const whatsNewLabel = loc === 'de' ? 'Neuigkeiten' : "What's new";
  // Privacy and Terms exist in all 23 locales now, so the footer resolves them
  // through the page objects rather than the old two-arm ternary — a Japanese
  // footer that linked to the English policy was correct while only en+de
  // existed and is simply wrong now that /ja/privacy.html is a real page.
  const legalHref = (id) => (pageExistsIn(pageById[id], loc)
    ? urlFor(pageById[id], loc)
    : urlFor(pageById[id], DEFAULT_LOCALE));
  const privacy = legalHref('privacy');
  const terms = legalHref('terms');
  const parts = [
    // Absolute, because the web app is a different host. Same tab and the same
    // account, so it is not marked up as leaving the site — only rel=noopener,
    // which costs nothing and is the right default for any cross-origin link.
    `<a href="https://app.daili.app" rel="noopener">${escapeHtml(c.nav.webApp)}</a>`,
    `<a href="${support}">${escapeHtml(c.nav.support)}</a>`,
    // Same target and same attributes as the header link (blogLinkAttrs): a
    // language with its own blog index links there; every other one to the
    // English blog, and hreflang/lang say so rather than leaving a reader to
    // find out by clicking.
    `<a ${blogLinkAttrs(loc)}>${escapeHtml(c.nav.blog)}</a>`,
    // The help center, linked from nowhere until HELP_PUBLIC flips: before that
    // its pages are a noindex preview. A locale with its own help links there;
    // every other one to the English help, and says so like the blog link.
    ...(HELP_PUBLIC ? [helpLocales.includes(loc) && loc !== DEFAULT_LOCALE
      ? `<a href="${helpHome(loc)}">${escapeHtml(c.nav.help)}</a>`
      : `<a href="/help/" hreflang="en" lang="en">${escapeHtml(c.nav.help)}</a>`] : []),
    // The release notes exist in English and German only. Every other locale's
    // footer points at the English page and says so, the same way the blog link
    // does. The label is a literal rather than a content key: adding one to all
    // 23 files for a two-language page would be 23 untranslated entries.
    `<a href="${whatsNew}" hreflang="${whatsNewLang}" lang="${whatsNewLang}">${escapeHtml(whatsNewLabel)}</a>`,
    `<a href="${privacy}">${escapeHtml(c.footer.privacy)}</a>`,
    // The safety article: the page's language where the help has it, else the
    // English article (ru, hi, ar), which helpLinkAttrs says with hreflang.
    ...(HELP_PUBLIC ? [`<a ${helpLinkAttrs(SAFETY_HELP, loc)}>${escapeHtml(c.footer.safety)}</a>`] : []),
    `<a href="${terms}">${escapeHtml(c.footer.terms)}</a>`,
    `<a href="/impressum.html">${escapeHtml(c.footer.imprint)}</a>`,
  ];
  // No separator: .flinks is a flex row with its own gaps, so a wrapped line
  // never ends on a stranded "·".
  return parts.join('\n      ');
}

/** One consistent footer everywhere, after </main> on every page. */
function renderFooter(loc) {
  return `<footer>
  <div class="wrap cols">
    <div>${content[loc].footer.copyright}</div>
    <div class="flinks">${renderFooterLinks(loc)}</div>
  </div>
</footer>`;
}

/**
 * Where a screenshot lives for a given locale.
 *
 * Screenshots are the one asset that is translated: `shots/<loc>/<name>.webp`
 * when the file exists, `shots/en/` when it does not. Two locales fall back for
 * two different reasons and both end up here — a locale with no capture set at
 * all (ja, ar, …: absent from SHOT_LOCALE) and a single screen no locale has
 * yet (shot-recipes, shot-photos, shot-documents: in shots/en/ only). Missing
 * in both places throws, because a broken <img> is not something to discover in
 * production.
 *
 * Illustrations (`ill-*`) and the logo are not localized and keep their paths.
 * The existence check reads static/, not dist/, because this runs while dist/
 * is still being written.
 */
function imgSrc(name, loc) {
  if (!name.startsWith('shot-')) return `/assets/img/${name}.webp`;
  const dir = loc in SHOT_LOCALE ? loc : DEFAULT_LOCALE;
  for (const d of dir === DEFAULT_LOCALE ? [dir] : [dir, DEFAULT_LOCALE]) {
    const url = `/assets/img/shots/${d}/${name}.webp`;
    if (fs.existsSync(p('static', url.slice(1)))) return url;
  }
  throw new Error(`no screenshot '${name}' in static/assets/img/shots/${dir}/ or shots/${DEFAULT_LOCALE}/ — run tools/make-site-shots.py`);
}

/**
 * The home page's lists (claude-prompts/2026-09-28/bevel-mock/index.html). The
 * words come from content/<loc>.json (home.*, hero.*), the drawing around them
 * — glyphs, tones, positions, photos — from site.config.mjs. Built here rather
 * than looped in landing.html because almost every item carries per-item data
 * the template engine has no index for. A list whose length does not match its
 * data throws, naming the locale: a card rendered half-empty is not something
 * to find in production.
 */
function homeIcon(name, width = 2) {
  if (!(name in HOME_ICONS)) throw new Error(`HOME_ICONS has no '${name}' (${Object.keys(HOME_ICONS).join(', ')})`);
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HOME_ICONS[name]}</svg>`;
}

const homeImg = (name) => `/assets/img/home/${name}.webp`;

/**
 * What a feature card on the home page and a feature page draw alike: the
 * floating card, the phone, a screenshot's widget. One copy, so the sheet a
 * card opens shows exactly the card's own widget.
 */
function homeKit(loc) {
  const where = `content/${loc}.json`;
  const c = content[loc];
  const h = (key) => lookup(c, key, where);
  const e = escapeHtml;
  const ico = (name, tone, style = '') => `<span class="ico c-${tone}"${style ? ` style="${style}"` : ''}>${homeIcon(name)}</span>`;
  const ck = `<span class="ck">${homeIcon('check', 3)}</span>`;
  const fcIn = (icon, tone, t, s, tick) => `<div class="fc-in">${ico(icon, tone)}<span class="fc-tx"><b>${e(t)}</b><span>${e(s)}</span></span>${tick ? ck : ''}</div>`;
  const phone = (shot, { cls = '', style = '', alt = h(`home.alt.${shot}`), eager = false } = {}) => {
    const { width, height } = imageSize(shot);
    return `<div class="phone${cls ? ` ${cls}` : ''}"${style ? ` style="${style}"` : ''}><div class="scr"><img src="${imgSrc(shot, loc)}" alt="${e(alt)}" width="${width}" height="${height}"${eager ? '' : ' loading="lazy"'} decoding="async"></div></div>`;
  };
  const fill = (key, vars) => {
    const s = h(key);
    for (const k of Object.keys(vars)) {
      if (s.split(`{${k}}`).length !== 2) throw new Error(`${key} in ${where} must contain {${k}} exactly once`);
    }
    return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  };
  // The budget card's amount: BUDGET_PER_DAY euros in the currency this
  // locale's budget screenshot shows, rounded like the app's demo data.
  const budgetAmount = () => {
    const cur = BUDGET_CURRENCY[loc];
    if (!cur || !(cur in EURO_RATES)) throw new Error(`BUDGET_CURRENCY has no currency with a rate for ${loc}`);
    let v = BUDGET_PER_DAY * EURO_RATES[cur];
    if (EURO_RATES[cur] !== 1) {
      const step = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 2);
      v = Math.round(v / step) * step;
    }
    return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
  };
  /** HOME_FEATURES[i]'s floating widget, with home.day.cards[i]'s words. */
  const widget = (d, i) => {
    const card = h(`home.day.cards.${i}`);
    const t = d.amount ? fill(`home.day.cards.${i}.t`, { amount: budgetAmount() }) : card.t;
    return `<div class="fc fly${d.done ? ' done' : ''}" aria-hidden="true">${fcIn(d.icon, d.tone, t, card.s, Boolean(d.done))}</div>`;
  };
  return { where, c, h, e, ico, ck, fcIn, phone, fill, widget };
}

function renderHome(loc) {
  const { where, h, e, ico, fcIn, phone, fill, widget } = homeKit(loc);
  const list = (key, n) => {
    const v = h(key);
    if (!Array.isArray(v) || v.length !== n) throw new Error(`${key} in ${where} must have exactly ${n} entries, has ${Array.isArray(v) ? v.length : 'none'}`);
    return v;
  };
  // alt: a photo is decorative ("") unless the caller passes its description —
  // only the member cards do; the mosaic and the flat-lay sit in aria-hidden
  // boxes. Every app screenshot is described (home.alt.<shot>, a missing key
  // throws), even in an aria-hidden phone: screen readers still skip it, the
  // alt is there for image search (2026-10-29/002). The watch screens stay "".
  const photo = (name, extra = '', alt = '') => {
    const { width, height } = imageSize(name);
    return `<img src="${homeImg(name)}" alt="${e(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"${extra}>`;
  };
  // Headline words, one span each, for the intro. A line with no spaces (CJK,
  // Thai) is one word, which is exactly right for those scripts.
  const words = (s) => e(s).split(/\s+/).filter(Boolean).map((w) => `<span class="w">${w}</span>`).join(' ');
  // The watch shows the real watch app (2026-10-22/005): the store captures
  // in this page's language (WATCH_SHOT_SOURCES, shots/<loc>/shot-watch-*).
  // Both the hero's and the bento card's carry all five, each with its key
  // (data-ws, the part after shot-watch-): Up next with a src, the other four
  // with data-src only, so they cost nothing until home.js loads them. The
  // bento's are in WATCH_SHOT_SOURCES order and turn on their own timer
  // (`cycle`, 2026-10-22/007); the hero's are in HERO_SCENES order and follow
  // the hero phone (2026-10-22/008). Without JS or with reduced motion, Up
  // next stays.
  const watchKey = (name) => name.slice('shot-watch-'.length);
  const watchShots = Object.values(WATCH_SHOT_SOURCES);
  const heroWatchShots = [watchShots[0]];
  for (const sc of HERO_SCENES) {
    if (sc.watch === null) continue;
    const name = watchShots.find((w) => watchKey(w) === sc.watch);
    if (!name) throw new Error(`HERO_SCENES '${sc.id}' has watch '${sc.watch}', not a watch screen (${watchShots.map(watchKey).join(', ')}) or null`);
    if (!heroWatchShots.includes(name)) heroWatchShots.push(name);
  }
  const watch = (cls, shotList, { cycle = false, eager = false } = {}) => {
    const { width, height } = imageSize(shotList[0]);
    const img = (name, i) => `<img class="ws" data-ws="${watchKey(name)}" ${i ? 'data-src' : 'src'}="${imgSrc(name, loc)}" alt="" width="${width}" height="${height}"${i || eager ? '' : ' loading="lazy"'} decoding="async">`;
    const shots = shotList.map(img).join('');
    return `<div class="watch${cls ? ` ${cls}` : ''}" aria-hidden="true"><div class="band t"></div><div class="band b"></div><div class="case"><span class="crown"></span><div class="face"${cycle ? ' data-watch-cycle' : ''}>${shots}</div></div></div>`;
  };
  const num = (n, digits = 0) => new Intl.NumberFormat(loc, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);

  // ---- hero ----
  // The phone plays the seven scenes (home.js). Every screenshot is in the
  // markup, the first on top; the cards of scene 1 are the only ones shown
  // without JavaScript or with reduced motion, unticked. Each screenshot's
  // data-watch is the hero watch screen its scene turns to (HERO_SCENES).
  const scenes = list('home.hero.scenes', HERO_SCENES.length);
  const heroShots = HERO_SCENES.map((sc, i) => {
    if (scenes[i].id !== sc.id) throw new Error(`home.hero.scenes[${i}].id in ${where} is '${scenes[i].id}', HERO_SCENES says '${sc.id}' — the id is data, never translated`);
    const { width, height } = imageSize(sc.shot);
    return `<img class="hs" data-scene="${i}"${sc.watch ? ` data-watch="${sc.watch}"` : ''} src="${imgSrc(sc.shot, loc)}" alt="${e(h(`home.alt.${sc.shot}`))}" width="${width}" height="${height}"${i ? ' loading="lazy"' : ''} decoding="async">`;
  }).join('');
  const heroPhone = `<div class="phone hphone" aria-hidden="true"><div class="scr">${heroShots}</div></div>`;
  const heroCards = HERO_SCENES.map((sc, i) => {
    if (!Array.isArray(scenes[i].cards) || scenes[i].cards.length !== 3) throw new Error(`home.hero.scenes[${i}].cards in ${where} must have exactly 3 entries`);
    return scenes[i].cards.map((card, k) => `      <div class="fc hcard" data-scene="${i}" data-k="${k}" aria-hidden="true">${fcIn(sc.cards[k][0], sc.cards[k][1], card.t, card.s, true)}</div>`).join('\n');
  }).join('\n');
  const works = list('home.works.items', WORKS_ICONS.length)
    .map((t, i) => `      <span class="wk">${homeIcon(WORKS_ICONS[i])}${e(t)}</span>`).join('\n');
  // The rating row: RATING's number as the store shows it, in this page's
  // number format. The last star is filled by the fraction (4.9 -> 90 %).
  let rating = '';
  if (RATING) {
    const r = num(RATING.value, 1);
    const stars = [0, 1, 2, 3, 4].map((i) => {
      const f = Math.max(0, Math.min(1, RATING.value - i));
      return `<span class="star">${homeIcon('star')}<span class="sf" style="width:${Math.round(f * 100)}%">${homeIcon('star')}</span></span>`;
    }).join('');
    rating = `      <a class="rating" href="${e(RATING.url)}" target="_blank" rel="noopener" data-hi data-rating="${RATING.value}"><span class="stars" role="img" aria-label="${e(fill('home.hero.ratingAlt', { rating: r }))}">${stars}</span><span class="rt">${e(fill('home.hero.rating', { rating: r }))}</span></a>`;
  }

  // ---- members ----
  const badges = list('home.members.badges', MEMBER_BADGES.length).map((b, i) =>
    `        <div class="badge">${ico(MEMBER_BADGES[i].icon, MEMBER_BADGES[i].tone)}<div><b>${e(b.t)}</b><span>${e(b.s)}</span></div></div>`).join('\n');
  const h2a = h('home.members.h2a');
  if (h2a.split('{count}').length !== 2) throw new Error(`home.members.h2a in ${where} must contain {count} exactly once`);
  const count = new Intl.NumberFormat(loc).format(MEMBERS_COUNT);
  const membersH2 = `${e(h2a).replace('{count}', `<span data-count="${MEMBERS_COUNT}">${count}</span>`)}<br>${e(h('home.members.h2b'))}`;
  const cards = list('home.members.cards', MEMBER_CARDS.length);
  const tiles = list('home.members.tiles', MEMBER_TILES_AFTER.length);
  const tileHtml = [
    `<div class="mcard tile g-lake">${ico('cal', 'lake')}<div><div class="big">${e(tiles[0].big)}</div><b>${e(tiles[0].t)}</b></div></div>`,
    `<div class="mcard tile g-honey">${ico('star', 'honey')}<div><b>${e(tiles[1].t)}</b></div></div>`,
  ];
  const row = [];
  cards.forEach((card, i) => {
    const d = MEMBER_CARDS[i];
    row.push(`<div class="mcard">${photo(d.photo, ' class="ph"', h(`home.alt.${d.photo}`))}<div class="cap">${e(card.cap)}</div><div class="ov"><div class="fc${d.done ? ' done' : ''}">${fcIn(d.icon, d.tone, card.t, card.s, true)}</div></div></div>`);
    const k = MEMBER_TILES_AFTER.indexOf(i);
    if (k !== -1) row.push(tileHtml[k]);
  });
  // Twice, for the endless loop: the CSS moves the track by exactly one set.
  // The copy is hidden from screen readers, so the row is read once.
  const marquee = `      <div class="marq-set">${row.join('')}</div>\n      <div class="marq-set" aria-hidden="true">${row.join('')}</div>`;

  // ---- start the day: every feature in one row ----
  // One card per HOME_FEATURES entry. Each widget is wider than its phone
  // (home.css .dv .fc) and moves with its own parallax. The row scrolls sideways by itself without
  // JavaScript; home.js pins it on a computer (2026-10-16/005).
  const day = list('home.day.cards', HOME_FEATURES.length);
  HOME_FEATURES.forEach((d, i) => {
    if (day[i].slug !== d.slug) throw new Error(`home.day.cards[${i}].slug in ${where} is '${day[i].slug}', HOME_FEATURES says '${d.slug}' — the slug is data, never translated`);
    if (i && HOME_FEATURES[i - 1].tint === d.tint) throw new Error(`HOME_FEATURES: '${HOME_FEATURES[i - 1].slug}' and '${d.slug}' are neighbours with the same tint '${d.tint}'`);
  });
  const newBadge = `<span class="fnew">${e(h('home.day.new'))}</span>`;
  // A feature with its own page is a link to it, in this page's language;
  // home.js opens that page in a sheet. The rest stay focusable articles.
  const dayCards = HOME_FEATURES.map((d, i) => {
    const c = day[i];
    const isNew = Boolean(d.newUntil) && BUILD_DATE <= d.newUntil;
    const [tag, attrs] = d.page ? ['a', ` href="${featureUrl(d.slug, loc)}" data-feature-link`] : ['article', ' tabindex="0"'];
    return `        <${tag} class="fcard g-${d.tint}" data-slug="${d.slug}"${attrs}><h3>${e(c.h3)}${isNew ? ` ${newBadge}` : ''}</h3><p>${e(c.p)}</p>
          <div class="dv">${phone(d.shot, { cls: 'par' })}${widget(d, i)}</div></${tag}>`;
  }).join('\n');
  // Above the row: the counter and the two arrows (no progress bar since
  // 2026-10-22/004). Without JavaScript they hold their place but stay
  // invisible (home.css), so nothing moves when home.js shows them.
  const counterTpl = h('home.day.counter');
  // data-close: the sheet's close-button label (home.js builds the sheet).
  const dayRow = `    <div class="frow" data-frow data-close="${e(h('features.close'))}">
      <div class="wrap frow-head">
        <p class="frow-count" data-frow-count data-tpl="${e(counterTpl)}" aria-hidden="true">${e(fill('home.day.counter', { n: num(1), total: num(HOME_FEATURES.length) }))}</p>
        <div class="frow-nav"><button class="frow-btn prev" type="button" data-frow-prev aria-label="${e(h('home.day.prev'))}">${homeIcon('arrow', 2.2)}</button><button class="frow-btn" type="button" data-frow-next aria-label="${e(h('home.day.next'))}">${homeIcon('arrow', 2.2)}</button></div>
      </div>
      <div class="frow-vp" data-frow-vp><div class="frow-track" data-frow-track>
${dayCards}
      </div></div>
    </div>`;
  // The orbit: three rings at equal steps, the tiles on them. Its box is the
  // outer ring's diameter; a tile's place is a % of that box.
  const box = ORBIT_RINGS[ORBIT_RINGS.length - 1] * 2;
  const orbit = ORBIT_TILES.map((t) => {
    const rad = (t.a * Math.PI) / 180;
    const R = ORBIT_RINGS[t.ring];
    const x = (50 + (Math.sin(rad) * R * 100) / box).toFixed(2);
    const y = (50 - (Math.cos(rad) * R * 100) / box).toFixed(2);
    return `<div class="tile" style="left:${x}%;top:${y}%"><div class="tile-in" style="--r:${t.r}deg;color:${t.color}">${homeIcon(t.icon)}</div></div>`;
  }).join('');
  const rings = ORBIT_RINGS.map((R) => `<div class="ring" style="width:${R * 2}px;height:${R * 2}px;margin:-${R}px 0 0 -${R}px"></div>`).join('');
  // Apple's calendar icon, drawn: a white tile with a red top and a date. Not
  // Apple's logo.
  const appleCal = '<span class="ico ico-acal"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#fff" stroke="#E3E3E3"/><path d="M2.5 7a4.5 4.5 0 0 1 4.5-4.5h10A4.5 4.5 0 0 1 21.5 7v1.5h-19z" fill="#E8453C"/><rect x="7" y="11" width="10" height="1.8" rx=".9" fill="#1C1C1E"/><rect x="7" y="14.6" width="10" height="1.8" rx=".9" fill="#1C1C1E"/><rect x="7" y="18.2" width="6" height="1.8" rx=".9" fill="#1C1C1E"/></svg></span>';
  const calendarsVis = `<div class="orbit" aria-hidden="true" style="width:${box}px;height:${box}px;margin:-${box / 2}px 0 0 -${box / 2}px">${rings}${orbit}</div>${phone('shot-calendar', { cls: 'cal-phone' })}<div class="cal-cards" aria-hidden="true"><div class="fc">${fcIn('cal', 'lake', h('home.calendars.t'), h('home.calendars.s'), false)}</div><div class="fc"><div class="fc-in">${appleCal}<span class="fc-tx"><b>${e(h('home.calendars.apple.t'))}</b><span>${e(h('home.calendars.apple.s'))}</span></span></div></div></div>`;

  // ---- Daili Plus ----
  const avatars = [0, 1, 2].map(() => HOME_FAMILY.map((m) =>
    `<div class="av"><div class="ring-av"><img src="${homeImg(`av-${m.av}`)}" alt="" width="200" height="200" loading="lazy" decoding="async"></div><span class="nm">${e(m.name)}</span></div>`).join('')).join('');
  const aiHead = (s) => `<div class="hd">${homeIcon('spark')}${e(s)}</div>`;
  const aiRow = (icon, tone, t, s) => `<div class="row">${ico(icon, tone, 'width:30px;height:30px')}<div><b>${e(t)}</b><span>${e(s)}</span></div></div>`;
  const rows = list('home.plus.letter.rows', 3);
  // The phone and its card sit in .ifix: in the card on a phone, with reduced
  // motion or without JavaScript; fixed in the middle of the screen, clipped
  // by each passing card, once home.js turns the section to .fx.
  const icard = (tone, key, shot, pos, inner) => `      <article class="icard i-${tone}"><div class="tx"><h3>${e(h(`home.plus.${key}.h3`))}</h3><p>${e(h(`home.plus.${key}.p`))}</p></div>
        <div class="vis"><div class="ifix">${phone(shot)}<div class="ai-card" style="${pos}" aria-hidden="true">${inner}</div></div></div></article>`;
  const icards = [
    icard('berry', 'video', 'shot-recipes', 'top:180px',
      `${aiHead(h('home.plus.video.hd'))}<div class="vid"><span>${homeIcon('play')}</span></div><div class="ttl">${e(h('home.plus.video.title'))}</div>${aiRow('meal', 'clay', h('home.plus.video.t'), h('home.plus.video.s'))}`),
    icard('clay', 'letter', 'shot-calendar', 'top:160px',
      `${aiHead(h('home.plus.letter.hd'))}${aiRow('cal', 'lake', rows[0].t, rows[0].s)}${aiRow('people', 'berry', rows[1].t, rows[1].s)}${aiRow('photo', 'honey', rows[2].t, rows[2].s)}<span class="add">${e(h('home.plus.letter.add'))}</span>`),
    icard('leaf', 'ideas', 'shot-mealplan', 'top:190px',
      `${aiHead(h('home.plus.ideas.hd'))}<div class="ttl">${e(h('home.plus.ideas.title'))}</div>${aiRow('meal', 'leaf', h('home.plus.ideas.t'), h('home.plus.ideas.s'))}<span class="add">${e(h('home.plus.ideas.add'))}</span>`),
  ].join('\n');

  // ---- workflows ----
  const items = list('home.flow.items', FLOW_STEPS.length);
  const toasts = list('home.flow.toasts', FLOW_STEPS.length);
  const prog = '<svg class="prog" viewBox="0 0 26 26" aria-hidden="true"><circle class="bg" cx="13" cy="13" r="11"/><circle class="fg" cx="13" cy="13" r="11"/></svg>';
  const flowList = items.map((it, i) => `          <button class="fl${i === 0 ? ' on' : ''}" type="button" data-fl="${i}" data-tint="${FLOW_STEPS[i].tint}"><span class="tp">${ico(FLOW_STEPS[i].icon, FLOW_STEPS[i].tone)}<b>${e(it.t)}</b>${prog}</span><span class="desc"><span>${e(it.d)}</span></span></button>`).join('\n');
  // The overlays sit on the screenshot at the mock's measured places (% of the
  // screen), physical left on purpose: the screenshot does not mirror in /ar/.
  // Step 1's overlays carry .go in the markup, so a reader without JavaScript
  // sees step 1 finished; home.js restarts them per step.
  // A step with a clip shows it instead of the screenshot and loses its drawn
  // overlay (round 3). preload="none" and no autoplay: home.js plays it only
  // on screen, tab visible, no reduced motion, no Save-Data; else the poster.
  const shots = FLOW_STEPS.map((s, i) => {
    if (s.video) {
      for (const ext of ['mp4', 'webp']) {
        if (!fs.existsSync(p(`static/assets/video/${s.video}.${ext}`))) throw new Error(`FLOW_STEPS[${i}].video: static/assets/video/${s.video}.${ext} does not exist`);
      }
      const { width, height } = FLOW_VIDEO_SIZE;
      return `<video class="sx${i === 0 ? ' on' : ''}" data-sx="${i}" data-flow-video src="/assets/video/${s.video}.mp4" poster="/assets/video/${s.video}.webp" width="${width}" height="${height}" muted playsinline preload="none"></video>`;
    }
    const { width, height } = imageSize(s.shot);
    return `<img class="sx${i === 0 ? ' on' : ''}" data-sx="${i}" src="${imgSrc(s.shot, loc)}" alt="${e(h(`home.alt.${s.shot}`))}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
  }).join('');
  const tap = (i, style) => (FLOW_STEPS[i].video ? '' : `<span class="tap" data-ov="${i}" style="${style}">${homeIcon('check', 3)}</span>`);
  const pill = FLOW_STEPS[0].video ? '' : `<span class="pillev go" data-ov="0" style="left:20%;top:75.5%;width:24%">${e(h('home.flow.pill'))}</span>`;
  const flowVis = `        <div class="bgc" data-bgc style="background:${FLOW_STEPS[0].tint}"></div>
        <div class="phone" aria-hidden="true"><div class="scr">${shots}${pill}${tap(1, 'left:11.5%;top:23.2%')}${tap(2, 'left:11.5%;top:28.5%')}${tap(3, 'left:88.2%;top:23.5%')}</div></div>
${toasts.map((t, i) => `        <div class="fc toast${i === 0 ? ' go' : ''}" data-to="${i}" aria-hidden="true">${fcIn(FLOW_STEPS[i].toast, FLOW_STEPS[i].toastTone, t.t, t.s, false)}</div>`).join('\n')}`;

  // ---- every screen ----
  // The widgets, drawn after the light variants of the app's own
  // (ios/FamCanvasWidgets: CalendarWidget small, ShoppingWidget small,
  // HabitsWidget medium). The date is the build date in this page's language.
  const wgItems = list('home.screens.widgets.items', 3);
  const cal = scenes[0].cards;
  const habitCards = scenes[3].cards;
  const today = new Date(`${BUILD_DATE}T12:00:00Z`);
  const weekday = new Intl.DateTimeFormat(loc, { weekday: 'long', timeZone: 'UTC' }).format(today);
  const dayNum = new Intl.DateTimeFormat(loc, { day: 'numeric', timeZone: 'UTC' }).formatToParts(today).find((pt) => pt.type === 'day').value;
  const W = HOME_WIDGETS;
  const wNext = `<div class="wgt wgt-s wgt-next"><div class="wn-top"><div><span class="wn-day">${e(weekday)}</span><span class="wn-num">${e(dayNum)}</span></div><span class="wn-add">${homeIcon('plus', 2.6)}</span></div>
            ${[cal[0].t, cal[2].t].map((t, i) => `<div class="wn-ev"><i style="background:${W.next[i].color}"></i><div><b>${e(t)}</b><span>${W.next[i].time}</span></div></div>`).join('')}</div>`;
  const wShop = `<div class="wgt wgt-s wgt-shop"><span class="ws-chip">${homeIcon('cart', 2.2)}${e(h('home.screens.widgets.groceries'))}</span><b class="ws-n">${e(fill('home.screens.widgets.toBuy', { count: num(W.toBuy) }))}</b>
            ${wgItems.slice(0, 2).map((t) => `<div class="ws-row"><i></i><span>${e(t)}</span></div>`).join('')}</div>`;
  const doneCount = W.habits.filter((r) => !r.ring).length;
  // The medium widget since Habits 3: a mint column with today's progress
  // ring, then the rows; the header no longer repeats "x/y".
  const wHabits = `<div class="wgt wgt-m wgt-habits"><div class="wh-side"><span class="wh-pring" style="--p:${Math.round((doneCount / W.habits.length) * 100)}%"><b>${num(doneCount)}/${num(W.habits.length)}</b></span></div>
            <div class="wh-list"><div class="wh-head"><b>${e(h('home.screens.widgets.habits'))}</b></div>
            ${W.habits.map((r, i) => `<div class="wh-row"><span class="wh-ring${r.ring ? '' : ' done'}">${r.ring ? e(r.ring) : homeIcon('check', 3)}</span><span class="wh-name">${e(habitCards[i].t)}</span><span class="wh-av" style="background:${r.color}">${e(HOME_FAMILY[r.who].name.slice(0, 1))}</span></div>`).join('')}</div></div>`;
  const { width: ww, height: wh } = imageSize('web-');
  const bento = [
    `        <article class="bx g-leaf" data-r><h3>${e(h('home.screens.watch.h3'))}</h3><p>${e(h('home.screens.watch.p'))}</p>${watch('bx-watch', watchShots, { cycle: true })}</article>`,
    `        <article class="bx g-berry" data-r><h3>${e(h('home.screens.widgets.h3'))}</h3><p>${e(h('home.screens.widgets.p'))}</p>
          <div class="wgrid" aria-hidden="true">${wNext}${wShop}${wHabits}</div></article>`,
    `        <article class="bx span2 g-honey" data-r><h3>${e(h('home.screens.web.h3'))}</h3><p>${e(h('home.screens.web.p'))}</p>
          <div class="browser"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>app.daili.app</span></div><img src="${imgSrc('web-calendar', loc)}" alt="${e(h('home.screens.web.alt'))}" width="${ww}" height="${wh}" loading="lazy" decoding="async"></div></article>`,
    `        <article class="bx span2 g-lake bx-low bx-tab" data-r><h3>${e(h('home.screens.tablet.h3'))}</h3><p>${e(h('home.screens.tablet.p'))}</p>
          <div class="tablet"><div class="tab-scr"><img src="${imgSrc('web-calendar', loc)}" alt="${e(h('home.screens.tablet.alt'))}" width="${ww}" height="${wh}" loading="lazy" decoding="async"></div></div></article>`,
    `        <article class="bx span2 g-clay bx-low" data-r><h3>${e(h('home.screens.phones.h3'))}</h3><p>${e(h('home.screens.phones.p'))}</p>
          <div class="phones" aria-hidden="true">${phone('shot-birthdays', { cls: 'tilt-a' })}${phone('shot-notes', { cls: 'tilt-b' })}</div></article>`,
    // A drawn chat with an AI app, in the site's own colours: no AI company's
    // logo, colours or type. The full width under the four, text then chat.
    `        <article class="bx bx-ai g-leaf" data-r><div class="ai-tx"><h3>${e(h('home.screens.ai.h3'))}</h3><p>${e(h('home.screens.ai.p'))}</p><a class="bx-more" ${helpLinkAttrs(AI_APPS_HELP, loc)}>${e(h('home.screens.ai.more'))}</a></div>
          <div class="chat" aria-hidden="true"><p class="cb-q">${e(h('home.screens.ai.q'))}</p><div class="cb-a"><p class="cb-ev"><i></i>${e(h('home.screens.ai.a1'))}</p><p class="cb-ev"><i></i>${e(h('home.screens.ai.a2'))}</p><p class="cb-foot">${homeIcon('cal', 2.2)}${e(h('home.screens.ai.foot'))}</p></div></div></article>`,
  ].join('\n');

  // ---- privacy, care ----
  const glass = list('home.privacy.chips', PRIVACY_ICONS.length)
    .map((t, i) => `        <span>${homeIcon(PRIVACY_ICONS[i])}${e(t)}</span>`).join('\n');
  const safetyLink = `<a class="bx-more" ${helpLinkAttrs(SAFETY_HELP, loc)}>${e(h('home.privacy.safetyLink'))}</a>`;
  const mosaic = MOSAIC.map((col) => `      <div class="mcol" data-speed="${col.speed}" style="margin-top:${col.top}px">${col.photos.map(([p, ht]) => `<div style="height:${ht}px">${photo(p)}</div>`).join('')}</div>`).join('\n');

  // ---- reviews: real ones only, and only from three up ----
  // A moving row of cards: five stars (the first `stars` filled), the title
  // (App Store only — Google Play reviews have none, so no <b> line), first
  // name · source · date (in this page's date format), the text.
  // In the PAGE's language (2026-11-03/003): a review in another language
  // shows its translation (content/reviews/<loc>.json, lang = the page's),
  // then one quiet line "Translated from <language> · Show original" — a
  // <details> whose summary opens the reviewer's own title + text (lang =
  // the review's), exactly as in REVIEWS. A review in the page's language
  // shows those words as they are, with no label and no <details>. A
  // translation never shows without its label. Play's anonymous reviewer
  // ('Google Play user') is named in the page's words. The aria-hidden copy
  // (the marquee's loop) takes no keyboard focus: its summaries are
  // tabindex="-1", still clickable. §15 checks every card against REVIEWS.
  let reviews = '';
  if (REVIEWS.length >= 3) {
    const date = new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
    const pageLang = new Intl.Locale(loc).language;
    const langName = new Intl.DisplayNames([loc], { type: 'language' });
    const trFile = path.join(ROOT, 'content', 'reviews', `${loc}.json`);
    const translations = JSON.parse(fs.readFileSync(trFile, 'utf8'));
    const card = (r, copy) => {
      for (const k of ['id', 'text', 'name', 'source', 'stars', 'lang', 'date']) {
        if (!(k in r)) throw new Error(`REVIEWS entry ${JSON.stringify(r).slice(0, 60)} has no '${k}'`);
      }
      if (!Number.isInteger(r.stars) || r.stars < 1 || r.stars > 5) throw new Error(`REVIEWS entry '${r.id}': stars must be 1..5, is ${r.stars}`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) throw new Error(`REVIEWS entry '${r.id}': date must be YYYY-MM-DD, is ${r.date}`);
      const stars = [0, 1, 2, 3, 4].map((i) => `<span class="${i < r.stars ? 'on' : 'off'}">${homeIcon('star')}</span>`).join('');
      const when = date.format(new Date(`${r.date}T12:00:00Z`));
      const anon = r.name === 'Google Play user';
      const who = `<div class="who"><span lang="${e(anon ? loc : r.lang)}">${e(anon ? h('home.reviews.anonymous') : r.name)}</span> · ${e(r.source)} · <time datetime="${r.date}">${e(when)}</time></div>`;
      const head = `<article class="rv" data-review="${e(r.id)}"><div class="st" role="img" aria-label="${num(r.stars)}/${num(5)}">${stars}</div>`;
      if (r.lang === pageLang) {
        const title = r.title ? `<b lang="${e(r.lang)}">${e(r.title)}</b>` : '';
        return `${head}${title}${who}<p lang="${e(r.lang)}">${e(r.text)}</p></article>`;
      }
      // check-reviews.mjs guarantees the entry and its fields; this is the
      // build's own refusal to show a review untranslated or unlabelled.
      const t = translations[r.id];
      if (!t || !t.text || Boolean(t.title) !== Boolean(r.title)) throw new Error(`content/reviews/${loc}.json: '${r.id}' needs ${r.title ? 'title + text' : 'text'} (run tools/check-reviews.mjs)`);
      const label = h('home.reviews.translated').replace('{language}', langName.of(r.lang));
      const title = r.title ? `<b lang="${e(loc)}">${e(t.title)}</b>` : '';
      const orig = `${r.title ? `<b lang="${e(r.lang)}">${e(r.title)}</b>` : ''}<p lang="${e(r.lang)}">${e(r.text)}</p>`;
      return `${head}${title}${who}<p lang="${e(loc)}">${e(t.text)}</p><details class="rv-or"><summary${copy ? ' tabindex="-1"' : ''}><span class="rv-tr">${e(label)}</span><span aria-hidden="true">·</span><span class="rv-sh">${e(h('home.reviews.original'))}</span></summary><div class="rv-og" dir="auto">${orig}</div></details></article>`;
    };
    const set = (copy) => REVIEWS.map((r) => card(r, copy)).join('');
    reviews = `  <section class="revs" id="reviews"><div class="marq"><div class="marq-track marq-slow"><div class="marq-set">${set(false)}</div><div class="marq-set" aria-hidden="true">${set(true)}</div></div></div></section>\n`;
  }

  // ---- the flat-lay ----
  const flat = `${FLAT_OBJECTS.map((o) => `        <div class="obj" data-obj data-fx="${o.fx}" data-fy="${o.fy}" data-rot="${o.rot}" style="inset-inline-start:${o.start}%;top:${o.top}px;width:${o.w}px;transform:rotate(${o.rot}deg)">${photo(o.obj)}</div>`).join('\n')}
        ${phone('shot-home', { cls: 'fphone' })}`;

  return {
    h1: `${words(h('hero.h1a'))}<br>${words(h('hero.h1b'))}`,
    checkIcon: homeIcon('check'),
    sparkIcon: homeIcon('spark'),
    globeIcon: homeIcon('globe'),
    heroPhone,
    heroWatch: watch('hwatch', heroWatchShots, { eager: true }),
    heroCards, rating, works, badges, membersH2, marquee,
    dayRow, calendarsVis,
    avatars, icards, flowList, flowVis, bento, glass, safetyLink, mosaic, reviews, flat,
  };
}

/**
 * The FAQ. Rendered here rather than looped in the template for one reason: the
 * first question is open on load, as in the mock, and the template engine's
 * `{{# }}` has no index. A page whose FAQ is eight identical closed rows reads
 * as a wall of chrome; one open answer shows the reader what they are.
 */
function renderFaq(loc) {
  const where = `content/${loc}.json`;
  const items = lookup(content[loc], 'faq.items', where);
  return items.map((item, i) => {
    for (const k of ['q', 'a']) {
      if (!(k in item)) throw new Error(`missing field '${k}' in faq.items[${i}] in ${where}`);
    }
    // .a carries inline <a> markup in every locale, so it is written raw — the
    // tag parity between locales is what check-content.mjs guards.
    return `      <details${i === 0 ? ' open' : ''}><summary>${escapeHtml(item.q)}</summary><p>${faqAnswer(item.a, loc)}</p></details>`;
  }).join('\n');
}

/**
 * A feature page's parts (templates/_featuresheet.html), from
 * features.pages.<slug> and the feature's home card. The same fragment is the
 * full page and, fetched by home.js, the sheet on the home page.
 */
function renderFeature(d, loc) {
  const { where, h, e, ico, phone, widget } = homeKit(loc);
  const pg = h(`features.pages.${d.slug}`);
  const card = featureCard(d, loc);
  const benefits = h(`features.pages.${d.slug}.benefits`);
  if (!Array.isArray(benefits) || benefits.length !== d.benefits.length) {
    throw new Error(`features.pages.${d.slug}.benefits in ${where} must have exactly ${d.benefits.length} entries (HOME_FEATURES benefits), has ${Array.isArray(benefits) ? benefits.length : 'none'}`);
  }
  const faq = h(`features.pages.${d.slug}.faq`);
  if (!Array.isArray(faq)) throw new Error(`features.pages.${d.slug}.faq in ${where} must be a list (empty for none)`);
  const tone = d.tone || d.tint;
  const visual = `<div class="fs-stage${d.shot2 ? ' two' : ''}"><div class="dv">${phone(d.shot, { eager: true })}${widget(d, HOME_FEATURES.indexOf(d))}</div>${d.shot2 ? phone(d.shot2, { cls: 'p2' }) : ''}</div>`;
  return {
    slug: d.slug,
    tint: d.tint,
    name: card.h3,
    lead: pg.lead,
    visual,
    benefits: benefits.map((b, i) => `        <li>${ico(d.benefits[i], tone)}<div><b>${e(b.t)}</b><p>${e(b.p)}</p></div></li>`).join('\n'),
    faq: faq.length ? `      <section class="fs-faq" aria-labelledby="fs-faq-h">
        <h2 id="fs-faq-h">${e(h('features.questions'))}</h2>
        <div class="faq">
${faq.map((it) => `          <details><summary>${e(it.q)}</summary><p>${e(it.a)}</p></details>`).join('\n')}
        </div>
      </section>` : '',
    // Only posts in this page's language (featureBlogBlock says why).
    blog: featureBlogBlock(d.slug, loc),
    allHref: `${dirFor(loc)}#features`,
  };
}

// ---------------------------------------------------------------------------
// help center
// ---------------------------------------------------------------------------

/**
 * The topic glyphs, keyed by the HELP_ICONS vocabulary. The app maps the same
 * names to its own icons; these are the site's drawings of them. A name in
 * HELP_ICONS with no glyph here throws, so the vocabulary cannot grow on one
 * side only.
 */
const HELP_GLYPHS = {
  start: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  list: '<path d="M10 6h10M10 12h10M10 18h10M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17"/>',
  meal: '<path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v5M18 21V3c-2 1-3.5 3.5-3.5 7v4H18"/>',
  cake: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16h16M12 11V7M12 7a2 2 0 1 0 0-4"/>',
  paw: '<circle cx="5.5" cy="10" r="1.8"/><circle cx="9.5" cy="5.5" r="1.8"/><circle cx="14.5" cy="5.5" r="1.8"/><circle cx="18.5" cy="10" r="1.8"/><path d="M12 11c-3 0-5.5 3.5-5.5 6a3 3 0 0 0 3 3c1 0 1.6-.5 2.5-.5s1.5.5 2.5.5a3 3 0 0 0 3-3c0-2.5-2.5-6-5.5-6z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  widget: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8.5 12h7M8.5 16h5"/>',
  wallet: '<path d="M17 7V5.5A1.5 1.5 0 0 0 15.5 4H5a2 2 0 0 0-2 2"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M21 11h-4a2 2 0 0 0 0 4h4"/>',
  cycle: '<path d="M12 3c3.5 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.8 6-11z"/>',
  // Website only (HELP_TOPICS `glyph`): the app draws chat with its own icon.
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
};
for (const name of HELP_ICONS) {
  if (!(name in HELP_GLYPHS)) throw new Error(`HELP_ICONS has '${name}' but build.mjs HELP_GLYPHS has no drawing for it`);
}
/** A topic's drawing: its website-only glyph, else its icon. */
const topicSvg = (t) => `<svg viewBox="0 0 24 24" aria-hidden="true">${HELP_GLYPHS[HELP_TOPICS[t].glyph || HELP_TOPICS[t].icon]}</svg>`;
const CHEVRON = '<svg class="help-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

/** A file's cache-buster. Help pictures are re-shot under the same name and
 *  images are cached for 30 days, so the URL has to change when the bytes do. */
const fileSha8 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 8);

/**
 * Every unhashed file a page names that can change in place — the home page's
 * pictures, the screenshots, the vendor scripts, the flow clips and their
 * posters — gets `?v=<sha8 of the file>` (009 C). The 30-day image and
 * one-week script caches stay; a changed file simply has a new URL. Run over
 * the finished HTML so no template or renderer can forget one.
 */
const assetVersions = new Map();
function versionAssets(html) {
  return html.replace(/((?:src|href|poster)=")(\/assets\/(?:img|vendor|video)\/[^"?#]+)"/g, (m, attr, url) => {
    if (!assetVersions.has(url)) {
      const file = p('static', url.slice(1));
      if (!fs.existsSync(file)) throw new Error(`a page names ${url}, which is not in static/`);
      assetVersions.set(url, fileSha8(file));
    }
    return `${attr}${url}?v=${assetVersions.get(url)}"`;
  });
}

/** Site-absolute URL of a help media file, with its ?v= cache-buster. */
function helpMediaUrl(file, locale = 'en') {
  return `/help/media/${locale}/${file}?v=${fileSha8(path.join(HELP_ROOT, 'static/help/media', locale, file))}`;
}

/** Article text: escaped, then **bold** — the only inline markup there is. */
const helpInline = (s) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** Plain text of an article's body, for the search index. */
const helpPlain = (a) => a.blocks.map((b) => (b.type === 'steps' ? b.items.join(' ') : b.text || ''))
  .join(' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

const helpRow = (a, loc) => `      <li><a class="help-row" href="${helpArticleUrl(a, loc)}"><span><b>${escapeHtml(a.title)}</b><small>${escapeHtml(a.summary)}</small></span>${CHEVRON}</a></li>`;

/** Every shown article of a locale in reading order: topic by topic. */
const helpInOrder = (loc) => {
  const { topics, articles } = helpShownByLocale[loc];
  return topics.flatMap((t) => articles.filter((a) => a.topic === t));
};

/**
 * The index of the whole help, on the left of every help page: one <details>
 * per topic with links to all its articles. Plain HTML, so it opens and leads
 * everywhere without a script; help-search.js adds the search, the phone's
 * sheet and brings the open article into view. `topic` starts open, `current`
 * is the article the page shows. Every page but the start page, which has the
 * large search field, carries the search in here.
 */
const helpNavSections = new Map();
function renderHelpNav(loc, { topic = null, current = null, search = true }) {
  const { ui } = helpByLocale[loc];
  if (!helpNavSections.has(loc)) {
    const arts = helpInOrder(loc);
    helpNavSections.set(loc, helpShownByLocale[loc].topics.map((t) => {
      const mine = arts.filter((a) => a.topic === t);
      return { t, html: `<details class="help-sec" style="--c:${HELP_TOPICS[t].tone}"><summary><i>${topicSvg(t)}</i><span>${escapeHtml(ui.topics[t].title)}</span><small>${mine.length}</small></summary><ul>
${mine.map((a) => `<li><a href="${helpArticleUrl(a, loc)}">${escapeHtml(a.title)}</a></li>`).join('\n')}
</ul></details>` };
    }));
  }
  const here = current ? `<a href="${helpArticleUrl(current, loc)}">` : null;
  const tree = helpNavSections.get(loc).map(({ t, html }) => {
    let out = html;
    if (t === topic) out = out.replace('<details ', '<details open ');
    if (t === topic && here) out = out.replace(here, here.replace('<a ', '<a aria-current="page" '));
    return out;
  }).join('\n');
  const find = search ? `<div class="help-search" role="search"><label class="sr-only" for="help-q">${escapeHtml(ui.searchLabel)}</label><input id="help-q" type="search" placeholder="${escapeHtml(ui.searchLabel)}" autocomplete="off" spellcheck="false" data-index="__HELP_INDEX_${loc}__"></div>
<div class="help-results" id="help-results" hidden><ul id="help-results-list"></ul><p class="help-none" id="help-none" role="status" hidden>${uiHtml(ui.noResult, { email: SUPPORT_MAIL })}</p></div>` : '';
  return `<nav class="help-nav" id="help-nav" aria-label="${escapeHtml(ui.allTopics)}">
<div class="help-nav-head"><b>${escapeHtml(ui.allTopics)}</b><button type="button" class="help-x" id="help-nav-close" aria-label="${escapeHtml(ui.close)}">${CROSS}</button></div>
${find}
<div class="help-tree" id="help-tree">
${tree}
</div>
</nav>
<button type="button" class="help-open" id="help-open" aria-controls="help-nav" aria-expanded="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg>${escapeHtml(ui.allTopics)}</button>`;
}
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';

/** A screenshot this tall is a whole phone screen and gets the phone's frame;
 *  anything shorter is a cut-out and stays a plain picture. */
const isPhoneScreen = (m) => m.h / m.w > 1.8;

/** The film player, hashed; set by the build before the first page. */
let helpFilmHref = '';

/** The film of an article in this locale (help/films/<locale>/<id>.json, made
 *  by the app repo's tool/help-shots.sh --films), the English one with
 *  `from: 'en'` when the locale has none, or undefined. */
const helpFilmOf = (h, id) => h.films?.get(id);

/**
 * The picture beside the text as a film: the film's first screen with the
 * film's data under it. help-film.js turns it into the player; without a
 * script that picture stays.
 */
function helpFilmFigure(h, a) {
  const { from, ...film } = helpFilmOf(h, a.id);
  const url = (f) => helpMediaUrl(`films/${a.id}/${f}`, from || h.locale);
  const data = { ...film, scenes: film.scenes.map((s) => (s.file ? { ...s, file: url(s.file) } : s)) };
  const { ui } = h;
  const figure = helpPictureFigure({ src: url(film.scenes[0].file), alt: a.title, w: film.w, h: film.h, ui, cls: 'help-stage help-film', lazy: false });
  return figure
    .replace('<figure ', () => `<figure data-play="${escapeHtml(ui.filmPlay)}" data-pause="${escapeHtml(ui.filmPause)}" data-again="${escapeHtml(ui.filmAgain)}" data-full="${escapeHtml(ui.enlarge)}" data-close="${escapeHtml(ui.close)}" `)
    .replace('</figure>', () => `${from ? `  <p class="help-film-note">${escapeHtml(ui.filmEnglish)}</p>\n  ` : ''}  <script type="application/json" class="help-film-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n  </figure>`);
}

/**
 * A picture on its coloured field. The picture is a link to its file, so it
 * opens without a script; help-search.js shows it in full height instead.
 */
function helpFigure(h, b, cls, lazy) {
  const { m, locale } = mediaFor(h, b.media);
  return helpPictureFigure({ src: helpMediaUrl(m.file, locale), alt: b.alt, w: m.w, h: m.h, ui: h.ui, cls, lazy });
}
function helpPictureFigure({ src, alt, w, h, ui, cls, lazy }) {
  const img = `<img src="${src}" alt="${escapeHtml(alt)}" width="${w}" height="${h}" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;
  return `  <figure class="${cls}">
    <a class="help-shot" href="${src}" data-close="${escapeHtml(ui.close)}"><span class="${isPhoneScreen({ w, h }) ? 'help-phone' : 'help-crop'}">${img}</span><span class="sr-only">${escapeHtml(ui.enlarge)}</span><span class="help-zoom" aria-hidden="true">${EXPAND}</span></a>
    <figcaption>${escapeHtml(alt)}</figcaption>
  </figure>`;
}

/** support@daili.app as a link, for the _ui.json strings that name it. */
const SUPPORT_MAIL = '<a href="mailto:support@daili.app">support@daili.app</a>';

/**
 * The search index of a locale. On the start page it is data in the page
 * (type="application/json" is never executed); the other help pages load it as
 * assets/help-index.<locale>.<hash>.js when somebody starts to search. A
 * script file from our own site, so the CSP (script-src 'self') stays as it
 * is. `<` is escaped so no string in it can close the tag.
 */
const helpIndexJson = (loc) => JSON.stringify(helpShownByLocale[loc].articles.map((a) => ({
  url: helpArticleUrl(a, loc),
  title: a.title,
  summary: a.summary,
  topic: helpByLocale[loc].ui.topics[a.topic].title,
  keywords: a.keywords.join(' '),
  text: helpPlain(a),
}))).replace(/</g, '\\u003c');

/**
 * Everything a help page's template needs, pre-rendered, in the page's locale.
 * The template engine has one level of loops and no conditionals inside them,
 * and a help page is nested lists all the way down — the same reason the story
 * and the FAQ are rendered here rather than in their templates. `ui` is the
 * locale's _ui.json, for the template's plain strings.
 */
function renderHelp(spec, loc) {
  const h = helpByLocale[loc];
  const { ui } = h;
  const shownLoc = helpShownByLocale[loc];
  const shown = shownLoc.articles;
  const row = (a) => helpRow(a, loc);
  const common = {
    ui,
    home: helpHome(loc),
    stuckBody: uiHtml(ui.stuckBody, { writeToUs: `<a href="mailto:support@daili.app">${escapeHtml(ui.writeToUs)}</a>` }),
  };

  if (spec.kind === 'index') {
    const newOnes = shown.filter((a) => a.since === LIVE_APP_VERSION);
    const newSection = newOnes.length ? `  <section class="help-new" aria-labelledby="help-new-h">
    <h2 id="help-new-h">${uiHtml(ui.newInVersion, { version: escapeHtml(LIVE_APP_VERSION) })}</h2>
    <ul class="help-list">
${newOnes.map(row).join('\n')}
    </ul>
  </section>` : '';

    const plural = new Intl.PluralRules(loc);
    const cards = shownLoc.topics.map((t) => {
      const count = shown.filter((a) => a.topic === t).length;
      const countLabel = uiHtml(ui.articleCount[plural.select(count)], { n: String(count) });
      return `      <li><a class="help-card" style="--c:${HELP_TOPICS[t].tone}" href="${helpHome(loc)}${t}/">${topicSvg(t)}<b>${escapeHtml(ui.topics[t].title)}</b><small>${countLabel}</small></a></li>`;
    }).join('\n');

    return {
      ...common,
      nav: renderHelpNav(loc, { search: false }),
      newSection,
      cards,
      noResult: uiHtml(ui.noResult, { email: SUPPORT_MAIL }),
      indexJson: helpIndexJson(loc),
    };
  }

  if (spec.kind === 'topic') {
    const t = ui.topics[spec.topic];
    return {
      ...common,
      nav: renderHelpNav(loc, { topic: spec.topic }),
      tone: HELP_TOPICS[spec.topic].tone,
      title: t.title,
      summary: t.summary,
      icon: `<span class="help-ico">${topicSvg(spec.topic)}</span>`,
      rows: shown.filter((a) => a.topic === spec.topic).map(row).join('\n'),
    };
  }

  const a = helpArticleIn(spec.id, loc);
  // The first picture stands beside the text; any other stays where it is. A
  // film takes that place; a first picture that shows only a part of the screen
  // then stays in the text.
  const lead = a.blocks.find((b) => b.type === 'image');
  const film = helpFilmOf(h, a.id);
  const under = lead && isPhoneScreen(mediaFor(h, lead.media).m) ? lead : null;
  const body = a.blocks.filter((b) => b !== (film ? under : lead)).map((b) => {
    if (b.type === 'p') return `  <p>${helpInline(b.text)}</p>`;
    if (b.type === 'note') return `  <p class="help-note"><b>${escapeHtml(ui.note)}</b> ${helpInline(b.text)}</p>`;
    if (b.type === 'steps') {
      return `  <ol class="help-steps">\n${b.items.map((it) => `    <li>${helpInline(it)}</li>`).join('\n')}\n  </ol>`;
    }
    return helpFigure(h, b, 'help-fig', true);
  }).join('\n');

  // Related articles the reader can open today — one the live app does not
  // have yet has no page to link to.
  const related = a.related.map((id) => shown.find((x) => x.id === id)).filter(Boolean);
  return {
    ...common,
    nav: renderHelpNav(loc, { topic: a.topic, current: a }),
    tone: HELP_TOPICS[a.topic].tone,
    twoClass: lead || film ? '' : ' help-plain',
    stage: film ? helpFilmFigure(h, a) : lead ? helpFigure(h, lead, 'help-stage', false) : '',
    filmScript: film ? `<script src="${helpFilmHref}" defer></script>` : '',
    turn: helpTurn(a, loc),
    id: a.id,
    topicHref: `${helpHome(loc)}${a.topic}/`,
    topicTitle: ui.topics[a.topic].title,
    title: a.title,
    summary: a.summary,
    body,
    related: related.length ? `  <section class="help-related" aria-labelledby="help-related-h">
    <h2 id="help-related-h">${escapeHtml(ui.related)}</h2>
    <ul class="help-list">
${related.map(row).join('\n')}
    </ul>
  </section>` : '',
    updated: a.updated,
    updatedLabel: formatDate(a.updated, loc),
  };
}

/** Links to the article before and after this one, in the index's order. */
function helpTurn(a, loc) {
  const { ui } = helpByLocale[loc];
  const all = helpInOrder(loc);
  const i = all.findIndex((x) => x.id === a.id);
  const link = (x, cls, label) => (x ? `    <a class="${cls}" href="${helpArticleUrl(x, loc)}"><small>${escapeHtml(label)}</small>${escapeHtml(x.title)}</a>\n` : '');
  return `  <div class="help-turn">\n${link(all[i - 1], 'help-prev', ui.previous)}${link(all[i + 1], 'help-next', ui.next)}  </div>`;
}

/**
 * help/<locale>.json — the app's copy of the help center, one per built
 * locale, all in schema 1. Every article, whatever its `since`: the app hides
 * what is newer than itself. Image blocks become absolute URLs with their size
 * (the locale's own picture if it has one, else the English one), so the app
 * can lay a picture out before it has loaded. Tip and checklist titles are the
 * locale's words; everything else comes from English. An article with a film
 * carries it as `film` ({ w, h, lang, base, scenes }, the picture names relative
 * to `base`; `lang` is "en" where the locale has no film of its own); an app that does not know the field shows the picture.
 */
function buildHelpJson(h) {
  const film = (id) => {
    const film = helpFilmOf(h, id);
    if (!film) return {};
    const lang = film.from || h.locale;
    const dir = `/help/media/${lang}/films/${id}/`;
    const name = (f) => helpMediaUrl(`films/${id}/${f}`, lang).slice(dir.length);
    return { film: { w: film.w, h: film.h, lang, base: `${BASE_URL}${dir}`, scenes: film.scenes.map((s) => (s.file ? { ...s, file: name(s.file) } : s)) } };
  };
  const src = (id, key = 'file') => {
    const { m, locale } = mediaFor(h, id);
    return `${BASE_URL}${helpMediaUrl(m[key], locale)}`;
  };
  const block = (b) => {
    if (b.type !== 'image') return b;
    const { m } = mediaFor(h, b.media);
    return m.kind === 'clip'
      ? { type: 'clip', src: src(b.media), poster: src(b.media, 'poster'), alt: b.alt, w: m.w, h: m.h }
      : { type: 'image', src: src(b.media), alt: b.alt, w: m.w, h: m.h };
  };
  const arts = h.articles;
  const mediaSrc = (id) => src(id);
  return {
    schema: 1,
    locale: h.locale,
    generated: new Date().toISOString(),
    liveAppVersion: LIVE_APP_VERSION,
    topics: Object.entries(HELP_TOPICS)
      .filter(([t]) => arts.some((a) => a.topic === t))
      .map(([id, t]) => ({ id, title: h.ui.topics[id].title, icon: t.icon, summary: h.ui.topics[id].summary, articles: arts.filter((a) => a.topic === id).map((a) => a.id) })),
    articles: arts.map((a) => ({
      id: a.id, topic: a.topic, title: a.title, summary: a.summary, keywords: a.keywords,
      routes: a.routes, tryIt: a.tryIt, since: a.since, updated: a.updated,
      blocks: a.blocks.map(block), related: a.related, ...film(a.id),
    })),
    tips: arts.filter((a) => a.tip).map((a) => ({
      id: a.id, article: a.id, title: a.tip.title, body: a.tip.body, skipIf: a.tip.skipIf,
      priority: a.tip.priority, since: a.since, media: a.media ? mediaSrc(a.media) : null,
    })),
    checklist: arts.filter((a) => a.checklist).sort((x, y) => x.checklist.order - y.checklist.order)
      .map((a) => ({ order: a.checklist.order, article: a.id, title: a.title, doneIf: a.checklist.doneIf, tryIt: a.tryIt })),
  };
}

// ---------------------------------------------------------------------------
// head: canonical, hreflang, Open Graph, JSON-LD
// ---------------------------------------------------------------------------

/** The App Store id, read out of the one store URL rather than typed twice. */
const IOS_APP_ID = (stores.ios.url.match(/\/id(\d+)/) || [])[1];
if (!IOS_APP_ID) throw new Error(`stores.ios.url ${stores.ios.url} has no /id<digits> to build the Smart App Banner from`);

/** The per-language share cards, made by tools/make-og-images.mjs. */
const OG_IMAGE_SIZE = { width: 1200, height: 630 };
function ogImageUrl(loc) {
  const url = `/assets/img/og/og-${loc}.jpg`;
  const file = p('static', url.slice(1));
  if (!fs.existsSync(file)) throw new Error(`no share card ${url} — run node tools/make-og-images.mjs`);
  return `${url}?v=${fileSha8(file)}`;
}
/** The card's headline as one line of text: no space after a full-width "、" or "，". */
function ogHeadline(c) {
  const a = c.hero.h1a.trim();
  return `${a}${/[　-〿＀-￯]$/.test(a) ? '' : ' '}${c.hero.h1b.trim()}`;
}

/** The stores Daili can be installed from today: the SoftwareApplication's
 *  installUrl and the Organization's sameAs. A rejected build is neither. */
const availableStoreUrls = [stores.ios, stores.android].filter((st) => st.available).map((st) => st.url);
const ORGANIZATION_ID = `${BASE_URL}/#organization`;

/**
 * The Figtree file the home page's headline is drawn with, preloaded so it is
 * usually there before the first paint (2026-10-29/002: the swap from a wide
 * fallback set the h1 on three lines, then two, and moved the hero stage — CLS
 * 0.16). Only 700: it was 0.22 of a measured 0.23, and preloading all four
 * weights held the stylesheets back on a slow line (LCP +550 ms); 400–600 are
 * left to the "Figtree Fallback" faces. The path is the @font-face URL exactly,
 * unversioned — a preload that misses by a character downloads the file twice —
 * so a stylesheet that stops naming it throws here.
 * ja, ko, zh-*, th, hi and ar get none: their hero text is in no Figtree range.
 */
const FIGTREE_PRELOAD = [700].map((w) => `/assets/fonts/figtree-latin-${w}-normal.woff2`);
const styleCss = read('static/assets/style.css');
for (const url of FIGTREE_PRELOAD) {
  if (!styleCss.includes(`src:url(${url}) format("woff2")`)) throw new Error(`FIGTREE_PRELOAD names ${url}, which no @font-face in static/assets/style.css loads`);
}
const NO_FIGTREE_HERO = new Set(['ja', 'ko', 'zh-Hans', 'zh-Hant', 'th', 'hi', 'ar']);

/** A page's breadcrumb trail as [{ name, url }], absolute URLs, or null: the
 *  help pages (Daili › Help › topic › article) and the feature pages
 *  (Daili › feature). The names are the words the page shows. */
function breadcrumbsFor(pg, loc) {
  const home = { name: 'Daili', url: BASE_URL + dirFor(loc) };
  if (pg.feature) return [home, { name: featureCard(pg.feature, loc).h3, url: BASE_URL + featureUrl(pg.feature.slug, loc) }];
  if (!pg.help) return null;
  const { ui } = helpByLocale[loc];
  const topic = (t) => ({ name: ui.topics[t].title, url: `${BASE_URL}${helpHome(loc)}${t}/` });
  const trail = [home, { name: ui.crumbHelp, url: BASE_URL + helpHome(loc) }];
  if (pg.help.kind === 'topic') trail.push(topic(pg.help.topic));
  if (pg.help.kind === 'article') {
    const a = helpArticleIn(pg.help.id, loc);
    trail.push(topic(a.topic), { name: a.title, url: BASE_URL + helpArticleUrl(a, loc) });
  }
  return trail;
}

function renderHead(pg, loc, cssHref, detector, postBody) {
  const c = content[loc];
  const out = [];
  const canonical = absUrl(pg, loc);

  if (pg.id === 'landing' && !NO_FIGTREE_HERO.has(loc)) {
    for (const url of FIGTREE_PRELOAD) out.push(`<link rel="preload" href="${url}" as="font" type="font/woff2" crossorigin>`);
  }
  // A blog page carries its own meta (pg.meta) and, for a post, its own hero
  // image; every other page still reads both out of content/<loc>.json exactly
  // as before. A post's words are the page's language's (postIn).
  const post = pg.post ? postIn(pg.post, loc) : undefined;
  const isBlog = Boolean(post) || pg.id === 'blogindex';

  out.push(`<link rel="canonical" href="${canonical}">`);

  if (pg.noindex) out.push('<meta name="robots" content="noindex">');

  // RSS autodiscovery, on the English index and every English post and
  // NOWHERE else — the feed is the English blog's, not the site's, and a
  // translated page is not in it. This is a <link rel="alternate"> without an
  // hreflang, which is why check-build's section 11 check 4 asks about
  // alternates carrying hreflang rather than about alternates at all.
  if (isBlog && loc === DEFAULT_LOCALE) {
    out.push(`<link rel="alternate" type="application/rss+xml" title="Daili blog" href="/blog/feed.xml">`);
  }

  // hreflang — only within this page's own cluster. Letting a locale claim a
  // page from a different cluster as its alternate is the classic route to
  // Search Console's "hreflang has no return tag".
  if (pg.cluster && !pg.noindex) {
    for (const l of localesFor(pg)) {
      out.push(`<link rel="alternate" hreflang="${l}" href="${absUrl(pg, l)}">`);
    }
    out.push(`<link rel="alternate" hreflang="x-default" href="${absUrl(pg, DEFAULT_LOCALE)}">`);
  }

  const pgMeta = metaFor(pg, loc);
  const ogTitle = pgMeta ? pgMeta.title : pg.id === 'landing' ? c.meta.ogTitle : c.meta.title;
  const ogDesc = pgMeta ? pgMeta.description : pg.id === 'landing' ? c.meta.ogDescription : c.meta.description;
  out.push(`<meta property="og:type" content="${post ? 'article' : 'website'}">`);
  out.push(`<meta property="og:url" content="${canonical}">`);
  out.push(`<meta property="og:title" content="${escapeHtml(ogTitle)}">`);
  out.push(`<meta property="og:description" content="${escapeHtml(ogDesc)}">`);
  // The share card: a post keeps its own hero picture, every other page gets
  // its language's 1200×630 card from tools/make-og-images.mjs. The ?v= is
  // there for the messengers, which cache a preview by URL for weeks.
  const og = post
    ? { url: post.image, width: post.imageWidth, height: post.imageHeight, alt: post.imageAlt }
    : { url: ogImageUrl(loc), ...OG_IMAGE_SIZE, alt: `Daili — ${ogHeadline(c)}` };
  out.push(`<meta property="og:image" content="${BASE_URL}${og.url}">`);
  out.push(`<meta property="og:image:width" content="${og.width}">`);
  out.push(`<meta property="og:image:height" content="${og.height}">`);
  out.push(`<meta property="og:image:alt" content="${escapeHtml(og.alt)}">`);
  out.push(`<meta property="og:locale" content="${loc.replace('-', '_')}">`);
  if (post) {
    out.push(`<meta property="article:published_time" content="${post.published}">`);
    out.push(`<meta property="article:modified_time" content="${post.updated}">`);
  }
  out.push(`<meta name="twitter:card" content="summary_large_image">`);

  // Apple's own Smart App Banner: iPhone Safari shows a "Get" bar at the top
  // of the page, no script and no cookie of ours. Only while the listing is
  // live — a banner pointing at a pulled app would be a dead end.
  if (stores.ios.available) out.push(`<meta name="apple-itunes-app" content="app-id=${IOS_APP_ID}">`);

  if (post) {
    // headline is post.h1, not post.title: Google wants the headline to be the
    // heading the reader actually sees, and the two are deliberately allowed to
    // differ. The FAQPage below is built from the same post.faq array that
    // templates/blogpost.html renders the visible questions from — the markup
    // and the visible text cannot drift because they are the same strings.
    const ld = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.h1,
        description: post.description,
        image: `${BASE_URL}${post.image}`,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: loc,
        author: { '@type': 'Person', name: BLOG_AUTHOR.name, url: BASE_URL + BLOG_AUTHOR.url },
        publisher: {
          '@type': 'Organization',
          name: 'Daili',
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/assets/img/logo.webp` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
      },
    ];

    // A third block, only for a post that declares `itemList` — and only a post
    // that IS a list of named things should. The names are read back out of the
    // body that was just rendered, never taken from a second copy in
    // site.config.mjs: the same reasoning that keeps `faq` in one place.
    // Structured data that disagrees with the visible page is worse than none,
    // and the only way to guarantee they agree is to have one source.
    if (post.itemList) {
      const names = [];
      for (const [, block] of postBody.matchAll(/<ol class="doc-checklist"[^>]*>([\s\S]*?)<\/ol>/g)) {
        for (const [, name] of block.matchAll(/<li>\s*<strong>([^<]+)<\/strong>/g)) names.push(name.trim());
      }
      if (names.length === 0) {
        const file = loc === DEFAULT_LOCALE ? `blog/${post.body}` : blogTr[post.slug][loc].html;
        throw new Error(`BLOG_POSTS '${post.slug}' declares itemList, but ${file} has no <ol class="doc-checklist"> items to build it from`);
      }
      ld.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: post.itemList,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: names.length,
        itemListElement: names.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })),
      });
    }

    for (const obj of ld) {
      out.push(`<script type="application/ld+json">${JSON.stringify(obj)}</script>`);
    }
  }

  if (pg.id === 'landing') {
    // Built from the same content that renders the visible FAQ, so the two can
    // never drift — Google requires FAQ markup to match visible text exactly.
    // aggregateRating is deliberately absent: there are no real ratings, and
    // inventing one is both a manual-action risk and a lie on a site whose
    // whole pitch is "no tracking, no data selling".
    const ld = [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Daili',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'iOS, Android',
        inLanguage: loc,
        url: canonical,
        description: c.meta.description,
        // Only stores the app can actually be installed from. A rejected
        // build is not an installUrl, and schema.org markup is exactly the
        // wrong place to promise a 404.
        installUrl: availableStoreUrls,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: c.faq.items.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: faqAnswer(it.a, loc) },
        })),
      },
    ];
    // The site name and who publishes it (2026-10-29/002), on the root only:
    // Google reads a site name from the domain's home page, so the locale
    // homes would only repeat it. Every SoftwareApplication above points here.
    if (loc === DEFAULT_LOCALE) {
      ld.push(
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          name: 'Daili',
          alternateName: 'daili.app',
          url: `${BASE_URL}/`,
          publisher: { '@id': ORGANIZATION_ID },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': ORGANIZATION_ID,
          name: 'Daili',
          url: `${BASE_URL}/`,
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/assets/img/logo.webp`, width: 512, height: 512 },
          sameAs: availableStoreUrls,
        },
      );
    }
    for (const obj of ld) {
      out.push(`<script type="application/ld+json">${JSON.stringify(obj)}</script>`);
    }
  }

  // Breadcrumbs (2026-10-29/002): the help pages and the feature pages, from
  // the same strings the page shows. In the <head>, never in the feature
  // sheet: home.js lifts [data-feature-sheet] into the home page's popup.
  const crumbs = breadcrumbsFor(pg, loc);
  if (crumbs) {
    if (crumbs[crumbs.length - 1].url !== canonical) throw new Error(`${pg.id} (${loc}): the last breadcrumb ${crumbs[crumbs.length - 1].url} is not the canonical ${canonical}`);
    out.push(`<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((cr, i) => ({ '@type': 'ListItem', position: i + 1, name: cr.name, item: cr.url })),
    })}</script>`);
  }

  if (detector) out.push(detector);
  return out.join('\n');
}

// ---------------------------------------------------------------------------
// the language detector — inlined into the root index.html ONLY
// ---------------------------------------------------------------------------

function buildDetector() {
  const supported = JSON.stringify(LOCALES.map((l) => l.toLowerCase()));
  const dirs = JSON.stringify(Object.fromEntries(LOCALES.map((l) => [l.toLowerCase(), dirFor(l)])));
  // DAILI-LANG-DETECTOR is the marker check-build.mjs greps for to prove this
  // script exists in exactly one output file. If it ever appears in a localized
  // page, redirects could bounce.
  return `<script>/* DAILI-LANG-DETECTOR */
(function(){var S=${supported},D=${dirs};
function go(c){if(c==="${DEFAULT_LOCALE}")return true;var d=D[c];if(!d)return false;var p=new URLSearchParams(location.search);p.delete("hl");p=p.toString();location.replace(d+(p?"?"+p:"")+location.hash);return true}
function save(c){try{localStorage.setItem("daili.lang",c)}catch(e){}}
function res(t){t=String(t).toLowerCase();var ps=t.split("-"),b=ps[0],sc=null,rg=null,i;
for(i=1;i<ps.length;i++){if(ps[i].length===4)sc=ps[i];else if(ps[i].length===2)rg=ps[i]}
if(b==="zh"){var z=(sc==="hant"||rg==="tw"||rg==="hk"||rg==="mo")?"zh-hant":"zh-hans";return S.indexOf(z)<0?null:z}
if(b==="nb"||b==="no"||b==="nn")b="nb";
if(b==="in")b="id";
return S.indexOf(b)<0?null:b}
var q=new URLSearchParams(location.search).get("hl");
if(q){var c=res(q);if(c){save(c);go(c);return}}
var sv=null;try{sv=localStorage.getItem("daili.lang")}catch(e){}
if(sv&&S.indexOf(sv)>=0){go(sv);return}
var tags=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||"en"];
for(var i=0;i<tags.length;i++){var m=res(tags[i]);
/* Deliberately no save() here: storing an auto-detected value would turn a
   strictly-necessary preference into unsolicited storage. Write on click only. */
if(m){go(m);return}}
})();
</script>`;
}

// ---------------------------------------------------------------------------
// build
// ---------------------------------------------------------------------------

// Every copy is world-readable (dirs 755, files 644), whatever the working
// tree's mode: deploy.sh's rsync keeps the source mode, and a file saved 600
// here was a 403 on the server (assets/img/home/qr.svg, found in 009).
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  fs.chmodSync(dest, 0o755);
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else { fs.copyFileSync(s, d); fs.chmodSync(d, 0o644); }
  }
}

const sha8 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  // static assets, verbatim (dotfiles included — .htaccess lives here)
  copyDir(p('static'), DIST);

  // content-hash CSS and JS so they can be cached for a year and still change
  // the instant their bytes do
  const css = fs.readFileSync(p('static/assets/style.css'));
  const js = fs.readFileSync(p('static/assets/script.js'));
  const cssName = `style.${sha8(css)}.css`, jsName = `script.${sha8(js)}.js`;
  fs.renameSync(path.join(DIST, 'assets/style.css'), path.join(DIST, 'assets', cssName));
  fs.renameSync(path.join(DIST, 'assets/script.js'), path.join(DIST, 'assets', jsName));
  const cssHref = `/assets/${cssName}`, jsHref = `/assets/${jsName}`;
  // The home page's own stylesheet and motion script, hashed the same way.
  // Only the landing page loads them, after the three vendor scripts
  // (static/assets/vendor/, unhashed: their names carry no version, and they
  // change only with a deliberate upgrade).
  const hashed = (name, ext) => {
    const buf = fs.readFileSync(p(`static/assets/${name}.${ext}`));
    const out = `${name}.${sha8(buf)}.${ext}`;
    fs.renameSync(path.join(DIST, `assets/${name}.${ext}`), path.join(DIST, 'assets', out));
    return `/assets/${out}`;
  };
  const homeCssHref = hashed('home', 'css'), homeJsHref = hashed('home', 'js');
  // The wall display guide's own stylesheet and script, hashed the same way
  // and loaded by that page only.
  const wallCssHref = hashed('wall', 'css'), wallJsHref = hashed('wall', 'js');
  const homeScripts = ['/assets/vendor/gsap.min.js', '/assets/vendor/ScrollTrigger.min.js', '/assets/vendor/lenis.min.js', homeJsHref]
    .map((src) => `<script src="${src}" defer></script>`).join('\n');
  // The help search and the "Was this helpful?" counts, hashed the same way.
  // Loaded by every help page. The endpoint goes in before hashing;
  // HELP_EVENTS_URL points it at a local mock for a test build only, and
  // check-build fails any build that doesn't carry the real one.
  const helpEventsUrl = process.env.HELP_EVENTS_URL || HELP_EVENTS_URL;
  if (helpEventsUrl !== HELP_EVENTS_URL) console.warn(`!! HELP_EVENTS_URL=${helpEventsUrl} — a test build, never deploy it`);
  const helpJs = Buffer.from(fs.readFileSync(p('static/assets/help-search.js'), 'utf8')
    .replace('__HELP_EVENTS_URL__', helpEventsUrl));
  const helpJsName = `help-search.${sha8(helpJs)}.js`;
  fs.rmSync(path.join(DIST, 'assets/help-search.js'));
  fs.writeFileSync(path.join(DIST, 'assets', helpJsName), helpJs);
  const helpSearchHref = `/assets/${helpJsName}`;
  // The film player, for the articles that have a film.
  const filmJs = fs.readFileSync(p('static/assets/help-film.js'));
  const filmJsName = `help-film.${sha8(filmJs)}.js`;
  fs.renameSync(path.join(DIST, 'assets/help-film.js'), path.join(DIST, 'assets', filmJsName));
  helpFilmHref = `/assets/${filmJsName}`;
  // The search data of each help locale, for the pages without it (renderHelpNav).
  const helpIndexHref = Object.fromEntries(helpLocales.map((loc) => {
    const js = `window.dailiHelpIndex=${helpIndexJson(loc)};`;
    const name = `help-index.${loc}.${sha8(js)}.js`;
    fs.writeFileSync(path.join(DIST, 'assets', name), js);
    return [loc, `/assets/${name}`];
  }));

  const detector = buildDetector();
  const cspHash = `'sha256-${crypto.createHash('sha256')
    .update(detector.replace(/^<script>/, '').replace(/<\/script>$/, ''))
    .digest('base64')}'`;

  // .htaccess gets the detector's hash so the CSP can drop 'unsafe-inline'
  const htaccessPath = path.join(DIST, '.htaccess');
  if (fs.existsSync(htaccessPath)) {
    fs.writeFileSync(htaccessPath,
      fs.readFileSync(htaccessPath, 'utf8').replace(/__CSP_SCRIPT_HASHES__/g, cspHash));
  }

  const written = [];

  for (const pg of allPages) {
    for (const loc of localesFor(pg)) {
      const c = content[loc];
      const where = `content/${loc}.json`;
      const isRootLanding = pg.id === 'landing' && loc === DEFAULT_LOCALE;

      const titleKey = pg.id === 'support' ? 'supportTitle'
        : pg.id === 'notfound' ? 'notfoundTitle' : 'title';
      const descKey = pg.id === 'support' ? 'supportDescription' : 'description';

      const pgMeta = metaFor(pg, loc);

      // Body paths are relative to legal/ unless they name their own folder.
      // The legal bodies are bare filenames and resolve exactly as before; the
      // release notes live in changelog/ because a release prompt prepends to
      // them and they are not legal text.
      let legalBody = '';
      if (pg.body) legalBody = read(bodyFile(pg, loc));

      let postBody = '';
      if (pg.post) postBody = postBodyIn(pg.post, loc);

      const data = {
        ...c,
        // The index gets the post list and its own literals; every other page
        // gets neither, so a stray {{ posts }} throws rather than rendering
        // nothing.
        // A translated index ends with the link to the English one.
        ...(pg.id === 'blogindex' ? {
          posts: blogListIn(loc),
          blog: {
            ...blogUi[loc].index,
            moreInEnglish: loc === DEFAULT_LOCALE ? ''
              : `  <p class="post-cta-link"><a href="/blog/" hreflang="en" lang="en">${escapeHtml(blogUi[loc].moreInEnglish)}</a></p>`,
          },
        } : {}),
        // A blog page's fixed words, in its language.
        ...(pg.post ? { blogUi: blogUiHtml(loc) } : {}),
        ...(pg.id === 'whats-new' ? { whatsNew: WHATS_NEW[loc] } : {}),
        // Only help pages have `help`, pre-rendered for their kind.
        ...(pg.help ? { help: renderHelp(pg.help, loc) } : {}),
        // Only the wall display guide has `wall`.
        ...(pg.wall ? { wall: renderWall(pg.wall[loc]) } : {}),
        // Only blog pages have a post. Anywhere else `post` is absent, so a
        // stray {{ post.x }} throws rather than rendering an empty string.
        ...(pg.post ? {
          post: {
            ...postIn(pg.post, loc),
            author: BLOG_AUTHOR.name,
            publishedLabel: formatDate(pg.post.published, loc),
            featureLink: postFeatureLink(pg.post, loc),
            keepReading: postKeepReading(pg.post, loc),
            // Only the English BLOG_POSTS entry decides, in every language.
            // The buttons read site.* and store.* from this page's own data.
            storeBadges: pg.post.storeBadges === true,
          },
        } : {}),
        // A page may carry its own literal meta (blog posts do). Without this
        // every new blog post would be another arm on the titleKey ternary,
        // and its title would have to be written into 23 content files that
        // will never render it.
        meta: {
          ...c.meta,
          title: pgMeta ? pgMeta.title : pg.id === 'landing' ? c.meta.title : c.meta[titleKey],
          description: pgMeta ? pgMeta.description : c.meta[descKey],
        },
        // iosUrl is only in the view object when the listing is actually
        // available. Not merely unused when it is not — absent, so a stray
        // {{ site.iosUrl }} would throw rather than quietly write a dead link.
        site: {
          ...(stores.ios.available ? { iosUrl: stores.ios.url } : {}),
          androidUrl: stores.android.url,
          iosAvailable: stores.ios.available,
          iosSoon: !stores.ios.available,
        },
        page: {
          htmlLang: loc,
          dir: RTL.has(loc) ? 'rtl' : 'ltr',
          // The class on <html> for the landing page: light only, smooth scroll
          // (Lenis) and no native smooth scroll-behavior. `html:has(.home)`
          // would do it without a class and is not an option: Firefox ESR 115
          // ships no :has().
          // A feature page is the home page's sheet as a page: light only too.
          htmlClass: pg.id === 'landing' || pg.feature ? 'landing' : pg.help ? 'help-center' : '',
          cssHref, jsHref, helpSearchHref,
          homeHref: dirFor(loc),
          // The header's section links (#features, #plus, …) point into the
          // home page: bare anchors on it, <home>#… everywhere else.
          anchorBase: pg.id === 'landing' ? '' : dirFor(loc),
          // A page's own stylesheet after style.css: home.css for the home
          // and feature pages, wall.css for the wall display guide.
          pageCss: pg.id === 'landing' || pg.feature ? `<link rel="stylesheet" href="${homeCssHref}">`
            : pg.wall ? `<link rel="stylesheet" href="${wallCssHref}">` : '',
          supportHref: pageExistsIn(pageById.support, loc) ? urlFor(pageById.support, loc) : '/support.html',
          langNav: renderLangNav(pg, loc),
          blogLinkAttrs: blogLinkAttrs(loc),
          wallLinkAttrs: wallLinkAttrs(loc),
          footerLinks: renderFooterLinks(loc),
          footerHtml: renderFooter(loc),
          // Every page closes with the footer after <main>.
          siteFooter: true,
          legalBody,
          postBody,
          webAppUrl: WEB_APP_URL,
          home: pg.id === 'landing' ? renderHome(loc) : {},
          faq: pg.id === 'landing' ? renderFaq(loc) : '',
          feature: pg.feature ? renderFeature(pg.feature, loc) : {},
          headExtra: '',
        },
      };
      data.page.headExtra = renderHead(pg, loc, cssHref, isRootLanding ? detector : null, postBody)
        + (pg.id === 'landing' ? `\n${homeScripts}` : '')
        + (pg.wall ? `\n<script src="${wallJsHref}" defer></script>` : '');

      const body = render(templates[pg.template], data, includes, where);
      data.page.body = body;
      let html = versionAssets(render(templates['layout.html'], data, includes, where));
      if (pg.help) html = html.replace(`__HELP_INDEX_${loc}__`, helpIndexHref[loc]);

      const outPath = path.join(DIST, pg.out(loc));
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html);
      written.push({ pg, loc, out: pg.out(loc), url: absUrl(pg, loc) });
    }
  }

  // ---- sitemap ------------------------------------------------------------
  const NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"';
  const urls = written.filter((w) => !w.pg.noindex).map((w) => {
    const alts = w.pg.cluster
      ? localesFor(w.pg).map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absUrl(w.pg, l)}"/>`)
        .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(w.pg, DEFAULT_LOCALE)}"/>`])
        .join('\n') + '\n'
      : '';
    const prio = w.pg.priority ? `    <priority>${w.pg.priority(w.loc)}</priority>\n` : '';
    return `  <url>\n    <loc>${w.url}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n${prio}${alts}  </url>`;
  });
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset ${NS}>\n${urls.join('\n')}\n</urlset>\n`);

  // ---- RSS ---------------------------------------------------------------
  // English only: the English posts, <language>en. A translated post is not
  // in it, and a translated page does not advertise it (renderHead).
  // Deliberately not a page: it is not in `written`, so it cannot reach the
  // sitemap. Every value goes through escapeHtml — its five entities are all
  // valid XML, and a single unescaped & in a post title produces a feed no
  // reader will open, which nothing else in this build would notice.
  const feedItems = blogList.map((post) => `  <item>
    <title>${escapeHtml(post.title)}</title>
    <link>${escapeHtml(post.absUrl)}</link>
    <description>${escapeHtml(post.description)}</description>
    <pubDate>${post.pubDate}</pubDate>
    <guid isPermaLink="true">${escapeHtml(post.absUrl)}</guid>
  </item>`).join('\n');
  // The newest post's date, not the build date: a feed whose lastBuildDate
  // moves every time the site is rebuilt tells a reader nothing.
  const lastBuild = blogList.length ? rfc822(blogList[0].updated) : rfc822(BUILD_DATE);
  fs.writeFileSync(path.join(DIST, 'blog/feed.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeHtml(blogUi[DEFAULT_LOCALE].index.h1)}</title>
  <link>${BASE_URL}/blog/</link>
  <description>${escapeHtml(blogUi[DEFAULT_LOCALE].index.description)}</description>
  <language>en</language>
  <lastBuildDate>${lastBuild}</lastBuildDate>
  <atom:link href="${BASE_URL}/blog/feed.xml" rel="self" type="application/rss+xml"/>
${feedItems}
</channel>
</rss>
`);

  // ---- help/<locale>.json (the app's data files) ---------------------------
  // Not pages either: never in `written`, never in the sitemap.
  const helpJsons = helpAll.built.map((h) => {
    const j = buildHelpJson(h);
    fs.writeFileSync(path.join(DIST, `help/${h.locale}.json`), JSON.stringify(j));
    return j;
  });
  const helpJson = helpJsons[0];

  fs.writeFileSync(path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`);

  console.log(`built ${written.length} pages · ${LOCALES.length} locale(s) · ${urls.length} sitemap entries`);
  console.log(`assets: ${cssName}  ${jsName}`);
  const trCount = Object.values(blogTr).reduce((n, locs) => n + Object.keys(locs).length, 0);
  console.log(`blog: ${blogList.length} post(s) · /blog/ index · feed.xml (English) · ${trCount} translation(s)${trCount ? ` · indexes ${blogIndexLocales.join(', ')}` : ''} · languages ${BLOG_LOCALES.join(', ')}`);
  console.log(`wall: /wall-display/ · ${wall.devices.length} device guide(s) · ${wallLocales.join(', ')} · ${WALL_GUIDE_PUBLIC ? 'PUBLIC' : 'noindex, hidden'}`);
  console.log(`help: ${helpShown.articles.length} of ${help.articles.length} article(s) on pages (live ${LIVE_APP_VERSION}) · ${helpShown.topics.length} topic(s) · en.json ${helpJson.articles.length} articles, ${helpJson.tips.length} tips, ${helpJson.checklist.length} checklist · ${HELP_PUBLIC ? 'PUBLIC' : 'noindex preview'}`);
  for (const [k, j] of helpJsons.entries()) {
    if (!k) continue;
    console.log(`help ${j.locale}: pages + ${j.locale}.json ${j.articles.length} articles, ${j.tips.length} tips, ${j.checklist.length} checklist`);
    const english = helpAll.built[k].englishPictures;
    console.log(`help ${j.locale}: ${english} picture(s) in English${english ? ' (listed gaps, help/media-gaps.json)' : ''}`);
  }
  for (const w of helpAll.warnings) console.warn(`WARN  ${w}`);
  for (const [name, st] of Object.entries(stores)) {
    if (!st.available) {
      console.log(`INFO  stores.${name}.available is false — the badge renders as a non-link "coming soon" chip and ${name === 'ios' ? 'the App Store URL' : 'the store URL'} is not written into dist/.`);
    } else if (!st.verified) {
      console.warn(`WARN  stores.${name}.url is marked unverified in site.config.mjs — the listing was not public when this was last checked.`);
    }
  }
}

build();
