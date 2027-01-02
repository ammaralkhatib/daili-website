#!/usr/bin/env node
// Guards the built output. Runs AFTER build.mjs as the third link of
// `npm run build`, so a broken tree never reaches deploy.sh.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { BASE_URL, LOCALES, DEFAULT_LOCALE, PAGES, RTL, dirFor, stores, MEMBERS_COUNT, REVIEWS, RATINGS, HERO_SCENES, HOME_FEATURES, FLOW_STEPS, FILM_LOCALES, BLOG_POSTS, BLOG_LOCALES, SHOT_LOCALE, APP_SHOTS, WATCH_SHOT_SOURCES, WEB_APP_URL, HELP_PUBLIC, LIVE_APP_VERSION, HELP_TOPICS, HELP_ICONS, HELP_LOCALES, WALL_GUIDE_PUBLIC } from '../site.config.mjs';
import { loadAllHelp, visibleHelp, earlyHelp, CHAR_LOCALES } from './help-lib.mjs';
import { loadBlogUi, loadBlogTranslations, judgeTranslations, englishLeftovers } from './blog-i18n.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIST = path.join(ROOT, 'dist');
const errors = [];
const fail = (file, msg) => errors.push(`${file.padEnd(34)} ${msg}`);

if (!fs.existsSync(DIST)) { console.error('dist/ does not exist — run the build first'); process.exit(1); }

const htmlFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (e.name.endsWith('.html')) htmlFiles.push(f);
  }
})(DIST);

const rel = (f) => path.relative(DIST, f);
/**
 * Minimal XML well-formedness scan. Node ships no XML parser and this repo has
 * no dependencies on purpose, so rather than pull one in, this checks the
 * things that actually break a feed: an unescaped &, a stray < in text, and
 * elements that do not nest. Returns a list of problems, empty when clean.
 */
function xmlProblems(src) {
  const problems = [];
  const s = src.replace(/^<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '');
  const amp = /&(#\d+|#x[0-9a-fA-F]+|[A-Za-z][\w.-]*)?;?/g;
  const badAmps = (text, where) => {
    for (const m of text.matchAll(amp)) {
      if (!m[1] || !m[0].endsWith(';')) problems.push(`unescaped '&' in ${where}`);
    }
  };
  const stack = [];
  const tag = /<(\/?)([A-Za-z_][\w.:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let last = 0, m;
  while ((m = tag.exec(s))) {
    const text = s.slice(last, m.index);
    if (text.includes('<')) problems.push("unescaped '<' in element text");
    badAmps(text, 'element text');
    last = tag.lastIndex;
    const [, close, name, attrs, selfClose] = m;
    badAmps(attrs, `an attribute of <${name}>`);
    if (close) {
      const open = stack.pop();
      if (open !== name) problems.push(`</${name}> closes ${open ? `<${open}>` : 'nothing'}`);
    } else if (!selfClose) {
      stack.push(name);
    }
  }
  const tail = s.slice(last);
  if (tail.includes('<')) problems.push("unescaped '<' in element text");
  badAmps(tail, 'element text');
  if (stack.length) problems.push(`unclosed element(s): ${stack.map((n) => `<${n}>`).join(', ')}`);
  return [...new Set(problems)];
}

const read = (f) => fs.readFileSync(f, 'utf8');

// The blog's languages (2026-11-17/001), read with the same module build.mjs
// uses: which posts exist in which language, and the fixed words of each.
// build.mjs has already thrown on any error here; this repeats it for a
// check-build run on its own.
const blogUiLoaded = loadBlogUi({ root: ROOT, blogLocales: BLOG_LOCALES });
const blogTrLoaded = loadBlogTranslations({ root: ROOT, posts: BLOG_POSTS, blogLocales: BLOG_LOCALES });
for (const e of [...blogUiLoaded.errors, ...blogTrLoaded.errors]) fail('blog/', e);
for (const l of BLOG_LOCALES) if (!LOCALES.includes(l)) fail('site.config.mjs', `BLOG_LOCALES has '${l}', which is not in LOCALES`);
const BLOG_UI = blogUiLoaded.ui;
const BLOG_TR = blogTrLoaded.byPost;
/** The languages a post exists in, English first. */
const postLocs = (post) => BLOG_LOCALES.filter((l) => l === DEFAULT_LOCALE || Boolean(BLOG_TR[post.slug]?.[l]));
/** A post's words in a language it exists in. */
const postWords = (post, loc) => (loc === DEFAULT_LOCALE ? post : { ...post, ...BLOG_TR[post.slug][loc].meta });
/** 'blog/' for English, 'de/blog/', … (a dist/ path). */
const blogDir = (loc) => `${dirFor(loc).slice(1)}blog/`;
const postOut = (slug, loc) => `${blogDir(loc)}${slug}/index.html`;
const postAbs = (slug, loc) => `${BASE_URL}/${blogDir(loc)}${slug}/`;
/** The languages with their own blog index: at least one post exists in them. */
const BLOG_INDEX_LOCS = BLOG_LOCALES.filter((l) => BLOG_POSTS.some((p) => postLocs(p).includes(l)));

// --- 1. manifest completeness ----------------------------------------------
const expected = new Set();
for (const pg of PAGES) {
  const locs = pg.locales === 'all' ? LOCALES : pg.locales.filter((l) => LOCALES.includes(l));
  for (const loc of locs) expected.add(pg.out(loc));
}
// Blog pages are expanded out of BLOG_POSTS by build.mjs rather than listed in
// PAGES, so the expected set has to be expanded the same way here: every post
// in every language it exists in, and an index for every language with a post.
for (const loc of BLOG_INDEX_LOCS) expected.add(`${blogDir(loc)}index.html`);
for (const post of BLOG_POSTS) for (const loc of postLocs(post)) expected.add(postOut(post.slug, loc));
// The help pages, from the same parser and the same since-filter build.mjs
// uses, once per HELP_LOCALES locale under dirFor(loc) + 'help/'.
const helpAll = loadAllHelp({ root: ROOT, topics: HELP_TOPICS, icons: HELP_ICONS, helpLocales: HELP_LOCALES, locales: LOCALES, liveVersion: LIVE_APP_VERSION });
const helpShown = visibleHelp(helpAll.en, LIVE_APP_VERSION);
const helpOutsFor = (loc) => {
  const d = `${dirFor(loc).slice(1)}help/`;
  return [`${d}index.html`,
    ...helpShown.topics.map((t) => `${d}${t}/index.html`),
    ...helpShown.articles.map((a) => `${d}${a.topic}/${a.slug}/index.html`)];
};
const helpOuts = new Set(HELP_LOCALES.flatMap(helpOutsFor));
for (const h of helpOuts) expected.add(h);
// Articles whose page is up before their app version (`early:`), every locale.
const helpEarlyOuts = new Map(HELP_LOCALES.flatMap((loc) => earlyHelp(helpAll.en, LIVE_APP_VERSION)
  .map((a) => [`${dirFor(loc).slice(1)}help/${a.topic}/${a.slug}/index.html`, loc])));
for (const h of helpEarlyOuts.keys()) expected.add(h);
// The feature pages (2026-10-16/006): every page: true feature, every locale.
const FEATURE_PAGES = HOME_FEATURES.filter((f) => f.page);
// Since 2026-10-16/007 every feature has one: a new feature in the row must
// not ship as a dead card without its page.
for (const f of HOME_FEATURES) if (!f.page) fail('site.config.mjs', `HOME_FEATURES '${f.slug}' has no page: true — every feature in the row needs its page`);
const featureOut = (slug, loc) => `${dirFor(loc).slice(1)}features/${slug}/index.html`;
for (const f of FEATURE_PAGES) for (const loc of LOCALES) expected.add(featureOut(f.slug, loc));
// The wall display guide (2026-11-12/001): one page per wall/<loc>.json,
// English only today. Section 24.
const WALL_LOCALES = LOCALES.filter((l) => fs.existsSync(path.join(ROOT, 'wall', `${l}.json`)));
const wallOut = (loc) => `${dirFor(loc).slice(1)}wall-display/index.html`;
const WALL_OUTS = WALL_LOCALES.map(wallOut);
for (const w of WALL_OUTS) expected.add(w);
for (const e of expected) {
  if (!fs.existsSync(path.join(DIST, e))) fail(e, 'MISSING from dist/');
}
for (const f of htmlFiles) {
  if (!expected.has(rel(f))) fail(rel(f), 'unexpected file in dist/ — a renamed page must not silently vanish');
}
for (const extra of ['sitemap.xml', 'robots.txt', '.htaccess']) {
  if (!fs.existsSync(path.join(DIST, extra))) fail(extra, 'MISSING from dist/');
}
// English lives at the root; an /en/ directory would be a second canonical URL
if (fs.existsSync(path.join(DIST, 'en'))) fail('en/', 'exists — English is served from the root, there must be no /en/');

// --- 2. internal links resolve ---------------------------------------------
for (const f of htmlFiles) {
  const html = read(f);
  // The path only: a ?v= cache-buster (build.mjs versionAssets) or #anchor
  // after it must not hide the link from this check.
  const refs = [...html.matchAll(/(?:href|src|poster)="(\/[^"#?]*)[^"]*"/g)].map((m) => m[1]);
  for (const r of new Set(refs)) {
    let target = path.join(DIST, r);
    if (r.endsWith('/')) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) fail(rel(f), `broken internal link -> ${r}`);
  }
}

// --- 3. hreflang reciprocity -----------------------------------------------
const alternates = new Map(); // url -> Set(url)
const xdefault = new Map();   // url -> url
for (const f of htmlFiles) {
  const html = read(f);
  const url = BASE_URL + '/' + rel(f).replace(/index\.html$/, '').replace(/^index\.html$/, '');
  const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)];
  if (!links.length) continue;
  const set = new Set();
  for (const [, lang, href] of links) {
    if (lang === 'x-default') { xdefault.set(url, href); continue; }
    set.add(href);
  }
  alternates.set(url, set);
  if (!set.has(url)) fail(rel(f), `hreflang set does not include itself (${url}) — Google requires a self-reference`);
  if (!xdefault.has(url)) fail(rel(f), 'has hreflang alternates but no x-default');
}
for (const [url, set] of alternates) {
  for (const other of set) {
    if (other === url) continue;
    const back = alternates.get(other);
    if (!back) { fail(url, `points at ${other} which declares no alternates — "no return tag"`); continue; }
    if (!back.has(url)) fail(url, `points at ${other} but ${other} does not point back — "no return tag"`);
  }
}

// --- 4. canonical -----------------------------------------------------------
for (const f of htmlFiles) {
  const html = read(f);
  const cs = [...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
  if (cs.length !== 1) { fail(rel(f), `has ${cs.length} canonical links, expected exactly 1`); continue; }
  const want = BASE_URL + '/' + rel(f).replace(/(^|\/)index\.html$/, '$1');
  if (cs[0][1] !== want) fail(rel(f), `canonical is ${cs[0][1]}, expected ${want}`);
}

// --- 5. <html lang> matches the directory ----------------------------------
for (const f of htmlFiles) {
  const r = rel(f);
  const seg = r.includes('/') ? r.split('/')[0] : null;
  const expectLoc = seg ? LOCALES.find((l) => l.toLowerCase() === seg) : null;
  const m = read(f).match(/<html lang="([^"]+)"/);
  if (!m) { fail(r, 'no <html lang>'); continue; }
  if (seg && expectLoc && m[1] !== expectLoc) fail(r, `<html lang="${m[1]}"> but lives in /${seg}/`);
  if (!seg && !['en', 'de'].includes(m[1]) && !LOCALES.includes(m[1])) fail(r, `<html lang="${m[1]}"> at the root`);
}

// --- 6. RTL scoping ---------------------------------------------------------
for (const f of htmlFiles) {
  const r = rel(f);
  const isRtlDir = [...RTL].some((l) => r.startsWith(`${l.toLowerCase()}/`));
  const hasRtl = /<html [^>]*dir="rtl"/.test(read(f));
  if (isRtlDir && !hasRtl) fail(r, 'is an RTL locale but has no dir="rtl"');
  if (!isRtlDir && hasRtl) fail(r, 'has dir="rtl" but is not an RTL locale');
}

// --- 7. detector scoping ----------------------------------------------------
const withDetector = htmlFiles.filter((f) => read(f).includes('DAILI-LANG-DETECTOR')).map(rel);
if (withDetector.length !== 1 || withDetector[0] !== 'index.html') {
  fail('(detector)', `must appear in exactly index.html, found in: ${withDetector.join(', ') || 'nothing'} — anywhere else risks a redirect loop`);
}

// --- 7b. the CSP hash actually matches the inline detector -------------------
// If these drift, the browser silently refuses to run the detector and language
// detection just stops working, with nothing in the page to say why.
{
  const idx = path.join(DIST, 'index.html');
  const ht = path.join(DIST, '.htaccess');
  if (fs.existsSync(idx) && fs.existsSync(ht)) {
    const m = read(idx).match(/<script>(\/\* DAILI-LANG-DETECTOR \*\/[\s\S]*?)<\/script>/);
    const declared = (read(ht).match(/sha256-[A-Za-z0-9+/=]+/) || [null])[0];
    if (!m) fail('index.html', 'no inline detector script found');
    else {
      const actual = 'sha256-' + crypto.createHash('sha256').update(m[1]).digest('base64');
      if (actual !== declared) {
        fail('.htaccess', `CSP script hash ${declared} does not match the inline detector (${actual}) — the browser would block it`);
      }
    }
  }
}

// --- 8. no unrendered template tags ----------------------------------------
for (const f of [...htmlFiles, path.join(DIST, 'sitemap.xml')]) {
  if (!fs.existsSync(f)) continue;
  const html = read(f);
  // JSON-LD legitimately contains }} at the end of nested objects, so only look
  // for the opening form, which the engine would always have consumed.
  if (html.includes('{{')) fail(rel(f), 'contains an unrendered {{ tag');
}

// --- 9. no forbidden strings in output -------------------------------------
for (const f of htmlFiles) {
  if (/famcanvas/i.test(read(f))) fail(rel(f), 'contains "FamCanvas"');
}

// --- 10. store availability matches the built output ------------------------
// The App Store listing is not public (site.config.mjs: stores.ios.available).
// A dead link in a badge is worse than no badge, so the URL must not survive
// into dist/ AT ALL — not in the HTML, not in the hashed JS or CSS, not in the
// JSON-LD. Files are read as buffers so this covers every artefact, whatever
// its type. The `available: true` arm is not decoration: without it this
// section would quietly pass forever once the flag flips back, which is
// exactly when you want it checking again.
{
  const APPLE = 'apps.apple.com';
  const allFiles = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f); else allFiles.push(f);
    }
  })(DIST);

  if (stores.ios.available === false) {
    for (const f of allFiles) {
      if (fs.readFileSync(f).includes(APPLE)) {
        fail(rel(f), `contains ${APPLE} but stores.ios.available is false — that URL 404s, and the badge is supposed to render as a non-link "coming soon" chip`);
      }
    }
  } else {
    const landing = PAGES.find((pg) => pg.id === 'landing');
    const locs = landing.locales === 'all' ? LOCALES : landing.locales.filter((l) => LOCALES.includes(l));
    for (const loc of locs) {
      const f = path.join(DIST, landing.out(loc));
      if (!fs.existsSync(f)) continue; // section 1 already reported it
      // Specifically as an href: the same URL also appears in the JSON-LD
      // installUrl, and a bare substring check would be satisfied by that
      // while the visible badge was still an inert "coming soon" chip.
      if (!read(f).includes(`href="${stores.ios.url}"`)) {
        fail(landing.out(loc), `has no href="${stores.ios.url}" but stores.ios.available is true — the App Store badge is not linking anywhere`);
      }
    }
  }
}

// --- 11. blog ---------------------------------------------------------------
// A post that exists in English only is outside every hreflang cluster, and
// check 4 below is what keeps it there: if a refactor ever gave it a
// `cluster`, it would emit alternates pointing at pages that never point back,
// and Search Console starts reporting "no return tag" across the site. A post
// with a translation (BLOG_LOCALES, blog/<slug>.<loc>.*) forms its own cluster
// of EXACTLY the languages it exists in, x-default the English page, never a
// landing page or another post. None of that is visible in a browser, so it
// has to be visible here. Every check runs on every language of every post.
{
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const landingDescs = new Map(); // loc -> the landing page's description
  const landingDesc = (loc) => {
    if (!landingDescs.has(loc)) {
      const f = path.join(DIST, dirFor(loc).slice(1), 'index.html');
      const m = fs.existsSync(f) ? read(f).match(/<meta name="description" content="([^"]*)">/) : null;
      landingDescs.set(loc, m ? m[1] : null);
    }
    return landingDescs.get(loc);
  };

  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const sitemap = fs.existsSync(sitemapPath) ? read(sitemapPath) : '';
  const altSet = (s, re) => [...s.matchAll(re)].map((m) => `${m[1]} ${m[2]}`).sort().join('\n');

  // 8. no two posts share a slug — two posts writing to one URL means the
  // second silently overwrites the first, and neither the build nor section 1
  // would say a word.
  const slugAt = new Map();
  for (const [i, post] of BLOG_POSTS.entries()) {
    if (slugAt.has(post.slug)) {
      fail('site.config.mjs', `BLOG_POSTS[${i}] repeats the slug '${post.slug}' from BLOG_POSTS[${slugAt.get(post.slug)}] — two posts cannot share a URL`);
    } else {
      slugAt.set(post.slug, i);
    }
  }

  for (const post of BLOG_POSTS) for (const loc of postLocs(post)) {
    const out = postOut(post.slug, loc);
    const file = path.join(DIST, out);
    if (!fs.existsSync(file)) continue; // section 1 already reported it
    const html = read(file);
    const w = postWords(post, loc);
    const tag = loc === DEFAULT_LOCALE ? post.slug : `${post.slug} (${loc})`;
    const langs = postLocs(post);
    // The visible page, with the JSON-LD removed. Every "is it on the page"
    // check below runs against this: searching the whole file would be
    // satisfied by the machine-readable copy of the very same string.
    const visible = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

    // 1. exactly one <h1>
    const h1s = (html.match(/<h1[\s>]/g) || []).length;
    if (h1s !== 1) fail(out, `${tag}: has ${h1s} <h1> elements, expected exactly 1`);

    // 2. canonical is the post's own URL in this language
    const wantCanonical = postAbs(post.slug, loc);
    const canonical = (html.match(/<link rel="canonical" href="([^"]+)">/) || [])[1];
    if (canonical !== wantCanonical) {
      fail(out, `${tag}: canonical is ${canonical || '(none)'}, expected ${wantCanonical}`);
    }

    // 3. its own description, not the landing page's. A meta override that
    // silently stops applying leaves a valid-looking page describing the app.
    const desc = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1];
    if (!desc) fail(out, `${tag}: has no <meta name="description">`);
    else if (desc === landingDesc(loc)) {
      fail(out, `${tag}: description is the landing page's — the per-page meta override is not applying`);
    } else if (desc !== esc(w.description)) {
      fail(out, `${tag}: description does not match the post's own description in ${loc === DEFAULT_LOCALE ? 'BLOG_POSTS' : BLOG_TR[post.slug][loc].json}`);
    }

    // 4. hreflang. Scoped to the <head>, because that is where an hreflang set
    // is declared and where the damage is done. The hreflang= attributes lower
    // down are on <a> tags — the language picker's, and the nav and footer
    // links to /blog/ — an advisory hint about the language of a linked page,
    // which forms no cluster and asks for no return tag.
    //
    // English only: none at all. The second assertion is about alternates that
    // carry an hreflang, not alternates as such: RSS autodiscovery is a
    // <link rel="alternate"> too, and it belongs on an English page.
    // Translated: exactly this post's languages + x-default (English), and
    // every alternate a built page that points back at this one.
    const head = html.slice(0, html.indexOf('</head>'));
    if (langs.length === 1) {
      const hreflangs = (head.match(/hreflang=/g) || []).length;
      if (hreflangs !== 0) {
        fail(out, `${tag}: <head> carries ${hreflangs} hreflang= declaration(s) — a post in English only must claim no alternates`);
      }
      const alternates = (html.match(/<link rel="alternate"[^>]*hreflang=/g) || []).length;
      if (alternates !== 0) {
        fail(out, `${tag}: carries ${alternates} <link rel="alternate" … hreflang=> — a post in English only must never join an hreflang cluster`);
      }
    } else {
      const want = [...langs.map((l) => `${l} ${postAbs(post.slug, l)}`), `x-default ${postAbs(post.slug, DEFAULT_LOCALE)}`].sort().join('\n');
      const got = altSet(head, /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g);
      if (got !== want) fail(out, `${tag}: hreflang set is not exactly its languages (${langs.join(', ')}) + x-default:\n      got ${got.replace(/\n/g, ' | ') || '(none)'}`);
      for (const l of langs) {
        if (l === loc) continue;
        const of = path.join(DIST, postOut(post.slug, l));
        if (!fs.existsSync(of)) { fail(out, `${tag}: its ${l} alternate ${postAbs(post.slug, l)} is not a built page`); continue; }
        if (!read(of).split('</head>')[0].includes(`<link rel="alternate" hreflang="${loc}" href="${wantCanonical}">`)) fail(out, `${tag}: ${postAbs(post.slug, l)} does not point back with hreflang="${loc}"`);
      }
    }

    // 5. article-shaped Open Graph, with the post's own hero image, in the
    // page's language
    const ogType = (html.match(/<meta property="og:type" content="([^"]*)">/) || [])[1];
    if (ogType !== 'article') fail(out, `${tag}: og:type is '${ogType || '(none)'}', expected 'article'`);
    const ogImage = (html.match(/<meta property="og:image" content="([^"]*)">/) || [])[1];
    const wantOgImage = BASE_URL + post.image;
    if (ogImage !== wantOgImage) {
      fail(out, `${tag}: og:image is ${ogImage || '(none)'}, expected the post's hero ${wantOgImage}`);
    }
    const ogLocale = (html.match(/<meta property="og:locale" content="([^"]*)">/) || [])[1];
    if (ogLocale !== loc.replace('-', '_')) fail(out, `${tag}: og:locale is ${ogLocale || '(none)'}, expected ${loc.replace('-', '_')}`);
    const ogAlt = (html.match(/<meta property="og:image:alt" content="([^"]*)">/) || [])[1];
    if (ogAlt !== esc(w.imageAlt)) fail(out, `${tag}: og:image:alt is not the post's imageAlt in this language`);

    // 6. every FAQ question is BOTH visible on the page and in the FAQPage
    // JSON-LD — parsed, not substring-matched, so a page carrying only the
    // visible copy cannot pass. A translation's questions are its json's.
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    let faqLd = null, articleLd = null;
    for (const [, raw] of blocks) {
      let obj;
      try { obj = JSON.parse(raw); } catch { fail(out, `${tag}: a JSON-LD block does not parse`); continue; }
      if (obj['@type'] === 'FAQPage') faqLd = obj;
      if (obj['@type'] === 'Article') articleLd = obj;
    }
    if (!faqLd) fail(out, `${tag}: has no FAQPage JSON-LD block`);
    const ldQuestions = (faqLd?.mainEntity || []).map((q) => q.name);
    for (const item of w.faq) {
      if (!visible.includes(esc(item.q))) {
        fail(out, `${tag}: FAQ question "${item.q}" is in the post's words but not in the visible page`);
      }
      if (faqLd && !ldQuestions.includes(item.q)) {
        fail(out, `${tag}: FAQ question "${item.q}" is visible on the page but missing from the FAQPage JSON-LD — Google requires the two to match`);
      }
    }
    if (faqLd && ldQuestions.length !== w.faq.length) fail(out, `${tag}: the FAQPage JSON-LD has ${ldQuestions.length} question(s), the page ${w.faq.length}`);

    // 6b. the Article is this page, in this language: its own URL, its own
    // heading and language (section 21 checks that every block parses).
    if (!articleLd) fail(out, `${tag}: has no Article JSON-LD block`);
    else {
      if (articleLd.mainEntityOfPage?.['@id'] !== wantCanonical) fail(out, `${tag}: the Article's mainEntityOfPage is ${articleLd.mainEntityOfPage?.['@id'] || '(none)'}, not the page's own URL ${wantCanonical}`);
      if (articleLd.inLanguage !== loc) fail(out, `${tag}: the Article's inLanguage is ${articleLd.inLanguage}, expected ${loc}`);
      if (articleLd.headline !== w.h1) fail(out, `${tag}: the Article's headline is not the page's h1`);
    }

    // 10. a post that declares `itemList` carries an ItemList block, and every
    // name in it is on the visible page. build.mjs derives the names from the
    // rendered body, so this is not checking a copy against a copy — it is
    // checking that the derivation still finds the list. Rename the class on
    // the <ol>, or drop the <strong>, and the markup would quietly describe a
    // shorter list than the page shows; that is the failure this catches.
    if (w.itemList) {
      let itemLd = null;
      for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        let obj;
        try { obj = JSON.parse(raw); } catch { continue; } // check 6 already reported it
        if (obj['@type'] === 'ItemList') itemLd = obj;
      }
      if (!itemLd) {
        fail(out, `${tag}: declares itemList but the page has no ItemList JSON-LD block`);
      } else {
        const els = itemLd.itemListElement || [];
        if (els.length !== itemLd.numberOfItems) {
          fail(out, `${tag}: ItemList says numberOfItems ${itemLd.numberOfItems} but carries ${els.length} items`);
        }
        els.forEach((el, i) => {
          if (el.position !== i + 1) {
            fail(out, `${tag}: ItemList item ${i + 1} has position ${el.position} — the positions must run 1..n in order`);
          }
          if (!visible.includes(esc(el.name))) {
            fail(out, `${tag}: ItemList names "${el.name}", which is not on the visible page`);
          }
        });
      }
    }

    // 7. the hero image is a real file, and the page actually points at it
    const src = path.join(ROOT, 'static', post.image.replace(/^\//, ''));
    if (!fs.existsSync(src)) {
      fail(out, `${tag}: hero image ${post.image} does not exist in static/ — a post whose hero 404s must not ship`);
    }
    if (!html.includes(`src="${post.image}"`) && !html.includes(`src="${post.image}?v=`)) {
      fail(out, `${tag}: page does not reference its hero image ${post.image}`);
    }

    // 11. the store buttons at the end of the CTA box (2026-12-03/003): a post
    // with storeBadges: true has exactly one .post-badges in its <article>, in
    // every language; a post without it has none. The flag lives only on the
    // English BLOG_POSTS entry, so a translation that loses the buttons — or a
    // post that grows them unasked — fails here, not in a reader's browser.
    const artStart = html.indexOf('<article');
    const article = artStart < 0 ? '' : html.slice(artStart, html.indexOf('</article>', artStart));
    const badgeDivs = (article.match(/class="post-badges"/g) || []).length;
    const wantBadges = post.storeBadges === true ? 1 : 0;
    if (badgeDivs !== wantBadges) {
      fail(out, `${tag}: has ${badgeDivs} class="post-badges" in its <article>, expected ${wantBadges} (storeBadges is ${post.storeBadges === true ? 'true' : 'not set'})`);
    }

    // 9. in the sitemap — the mirror of check 4: no alternates for a post in
    // English only, exactly its languages + x-default for a translated one
    const at = sitemap.indexOf(`<loc>${wantCanonical}</loc>`);
    const entry = at < 0 ? null
      : sitemap.slice(sitemap.lastIndexOf('<url>', at), sitemap.indexOf('</url>', at));
    if (!entry) fail('sitemap.xml', `${tag}: ${wantCanonical} is missing from the sitemap`);
    else if (langs.length === 1 && entry.includes('xhtml:link')) {
      fail('sitemap.xml', `${tag}: sitemap entry carries xhtml:link alternates — the post has no translation`);
    } else if (langs.length > 1) {
      const want = [...langs.map((l) => `${l} ${postAbs(post.slug, l)}`), `x-default ${postAbs(post.slug, DEFAULT_LOCALE)}`].sort().join('\n');
      if (altSet(entry, /<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g) !== want) fail('sitemap.xml', `${tag}: its alternates are not exactly its languages + x-default`);
    }
  }
}

// --- 11b. blog front door: index, nav link, feed --------------------------
{
  const feedRel = 'blog/feed.xml';
  const feedFile = path.join(DIST, feedRel);
  const feed = fs.existsSync(feedFile) ? read(feedFile) : null;
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const sitemap = fs.existsSync(sitemapPath) ? read(sitemapPath) : '';
  const indexAbs = (loc) => `${BASE_URL}/${blogDir(loc)}`;

  // 10. the index of each language lists exactly the posts of that language.
  // A post that builds but is listed nowhere is a post nobody will read; a
  // post listed in a language it does not exist in is a link to a 404 or to
  // the wrong language. A translated index ends with the link to the English
  // one. While only English exists, /blog/ claims no alternates; with more
  // indexes they form one cluster, x-default /blog/.
  for (const loc of BLOG_INDEX_LOCS) {
    const out = `${blogDir(loc)}index.html`;
    const file = path.join(DIST, out);
    if (!fs.existsSync(file)) { fail(out, 'MISSING — the blog index did not build'); continue; }
    const html = read(file);
    const posts = BLOG_POSTS.filter((p) => postLocs(p).includes(loc));
    for (const post of posts) {
      if (!html.includes(`href="/${blogDir(loc)}${post.slug}/"`)) {
        fail(out, `does not link to /${blogDir(loc)}${post.slug}/ — every post of this language must be listed on its index`);
      }
    }
    const items = (html.match(/<li class="postlist-item">/g) || []).length;
    if (items !== posts.length) fail(out, `lists ${items} post(s), but ${posts.length} exist in ${loc}`);
    const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
    for (const [, href] of main.matchAll(/href="(\/(?:[a-z-]+\/)?blog\/[^"]*)"/g)) {
      if (href !== '/blog/' && !href.startsWith(`/${blogDir(loc)}`)) fail(out, `links to ${href}, a post in another language`);
    }
    const english = main.includes('<a href="/blog/" hreflang="en" lang="en">');
    if (loc !== DEFAULT_LOCALE && !english) fail(out, 'has no link to the English blog (<a href="/blog/" hreflang="en" lang="en">)');
    if (loc === DEFAULT_LOCALE && main.includes('href="/blog/"')) fail(out, 'the English index links to itself');
    const head = html.split('</head>')[0];
    if (BLOG_INDEX_LOCS.length === 1) {
      if (/hreflang=/.test(head)) fail(out, 'carries hreflang= in <head> — with no translated index it must claim no alternates');
    } else {
      const want = [...BLOG_INDEX_LOCS.map((l) => `${l} ${indexAbs(l)}`), `x-default ${indexAbs(DEFAULT_LOCALE)}`].sort().join('\n');
      const got = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2]}`).sort().join('\n');
      if (got !== want) fail(out, `hreflang set is not exactly the blog indexes (${BLOG_INDEX_LOCS.join(', ')}) + x-default`);
    }
    // 13 (part). every index is a page and belongs in the sitemap
    if (!sitemap.includes(`<loc>${indexAbs(loc)}</loc>`)) {
      fail('sitemap.xml', `does not list ${indexAbs(loc)} — the index is a page and belongs in the sitemap`);
    }
  }

  // 11. every landing page carries the Blog link in its nav and its footer,
  // exactly once each. A language with its own blog index links there, with
  // no hreflang="en"; every other one (and English) links to /blog/ and says
  // the target is English. 28 locales, so a template edit that only works in
  // English gets caught here rather than by a reader in Arabic.
  {
    const landing = PAGES.find((pg) => pg.id === 'landing');
    const locs = landing.locales === 'all' ? LOCALES : landing.locales.filter((l) => LOCALES.includes(l));
    for (const loc of locs) {
      const out = landing.out(loc);
      const file = path.join(DIST, out);
      if (!fs.existsSync(file)) continue; // section 1 already reported it
      const html = read(file);
      const own = loc !== DEFAULT_LOCALE && BLOG_INDEX_LOCS.includes(loc);
      const target = own ? `/${blogDir(loc)}` : '/blog/';
      const parts = {
        nav: (html.match(/<nav class="links">[\s\S]*?<\/nav>/) || [])[0],
        footer: (html.match(/<div class="flinks">[\s\S]*?<\/div>/) || [])[0],
      };
      for (const [where, part] of Object.entries(parts)) {
        if (!part) { fail(out, `has no ${where === 'nav' ? '<nav class="links">' : '<div class="flinks">'} — cannot check the Blog link`); continue; }
        const links = [...part.matchAll(/<a\b[^>]*href="(\/(?:[a-z-]+\/)?blog\/)"[^>]*>/g)];
        if (links.length !== 1) { fail(out, `${where} has ${links.length} links into the blog, expected exactly 1`); continue; }
        const [tagHtml, href] = links[0];
        if (href !== target) fail(out, `${where} Blog link goes to ${href}, expected ${target}`);
        else if (own && /hreflang=/.test(tagHtml)) fail(out, `${where} Blog link to this language's own blog carries hreflang — it is not English`);
        else if (!own && !/hreflang="en" lang="en"/.test(tagHtml)) fail(out, `${where} Blog link has no hreflang="en" lang="en" — this language has no blog of its own, so the target is English`);
      }
    }
  }

  // 12. the feed is well-formed, complete, English, and shaped the way a
  // reader expects
  if (!feed) fail(feedRel, 'MISSING from dist/');
  else {
    for (const p of xmlProblems(feed)) fail(feedRel, `is not well-formed XML: ${p}`);

    const items = [...feed.matchAll(/<item>[\s\S]*?<\/item>/g)].map((m) => m[0]);
    if (items.length !== BLOG_POSTS.length) {
      fail(feedRel, `has ${items.length} <item> element(s), expected ${BLOG_POSTS.length} — one per post in BLOG_POSTS`);
    }
    if (!feed.includes('<language>en</language>')) fail(feedRel, 'has no <language>en</language> — the feed is the English blog');
    for (const item of items) {
      const link = (item.match(/<link>([^<]*)<\/link>/) || [])[1] || '';
      if (!link.startsWith(`${BASE_URL}/blog/`)) fail(feedRel, `item <link>${link}</link> is not an English post — the feed stays English`);
    }
    // RFC 822, not ISO 8601. A feed dated "2026-09-02" sorts to the bottom of
    // every reader that manages to parse it at all.
    const RFC822 = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|[+-]\d{4})$/;
    const dates = [...feed.matchAll(/<(?:pubDate|lastBuildDate)>([^<]*)<\/(?:pubDate|lastBuildDate)>/g)];
    if (!dates.length) fail(feedRel, 'has no <pubDate> at all');
    for (const [, d] of dates) {
      if (!RFC822.test(d)) fail(feedRel, `date "${d}" is not RFC 822 (want e.g. "Wed, 02 Sep 2026 00:00:00 GMT")`);
    }
    for (const [, href] of feed.matchAll(/<link>([^<]*)<\/link>/g)) {
      if (!href.startsWith(`${BASE_URL}/`)) {
        fail(feedRel, `<link>${href}</link> is not an absolute ${BASE_URL} URL — a feed is read away from the site, so relative links resolve nowhere`);
      }
    }
  }

  // 13. the feed is not a page, and the index is
  if (sitemap.includes('feed.xml')) {
    fail('sitemap.xml', 'lists blog/feed.xml — a feed is not a page and must not be submitted as one');
  }

  // 14. autodiscovery on the English blog and nowhere else. On the wrong page
  // it tells a reader that /support.html — or a German post — has a feed,
  // which it does not.
  {
    const wantsFeed = new Set(['blog/index.html', ...BLOG_POSTS.map((p) => postOut(p.slug, DEFAULT_LOCALE))]);
    for (const f of htmlFiles) {
      const r = rel(f);
      const has = /<link rel="alternate" type="application\/rss\+xml"/.test(read(f));
      if (wantsFeed.has(r) && !has) fail(r, 'has no RSS autodiscovery link — every English blog page must advertise the feed');
      if (!wantsFeed.has(r) && has) fail(r, 'has an RSS autodiscovery link but is not an English blog page — it advertises a feed that does not cover it');
    }
  }
}

// --- 11c. blog translations (2026-11-17/001) --------------------------------
// The rules that judge a translation's two files, from tools/blog-i18n.mjs
// (tools/test-blog-i18n.mjs proves each one can fail): (a) the same shape as
// the English — the same number of h2, h3, p, li, table, tr, img, blockquote
// and a, the same external links, every internal link to the same page as in
// English, in this language where that page exists here (read from the
// target's own hreflang alternates in dist/); (b) not a copy of the English;
// (d) no forbidden word (the words for "family planning") in a translation,
// the fixed words, or an English post. Then (c) on every built translated
// blog page — the posts and the indexes: none of the English fixed words of
// blog/ui/en.json is left on it.
{
  const altsCache = new Map();
  /** A built page's hreflang alternates as lang → root-relative path. */
  const altsOf = (urlPath) => {
    if (!altsCache.has(urlPath)) {
      const file = path.join(DIST, urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath);
      const alts = new Map();
      if (fs.existsSync(file)) {
        for (const [, l, href] of read(file).split('</head>')[0].matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)) {
          if (href.startsWith(BASE_URL)) alts.set(l, href.slice(BASE_URL.length));
        }
      }
      altsCache.set(urlPath, alts);
    }
    return altsCache.get(urlPath);
  };
  const localizeFor = (loc) => (href) => {
    const [, p, rest] = href.match(/^([^#?]*)(.*)$/);
    const there = altsOf(p).get(loc);
    return there ? there + rest : href;
  };
  const enBodyOf = (post) => read(path.join(ROOT, 'blog', post.body));
  for (const msg of judgeTranslations({ root: ROOT, posts: BLOG_POSTS, byPost: BLOG_TR, ui: BLOG_UI, enBodyOf, localizeFor })) {
    fail(msg.split(':')[0], msg.slice(msg.indexOf(':') + 1).trim());
  }
  if (BLOG_UI.en) {
    const pages = [
      ...BLOG_INDEX_LOCS.filter((l) => l !== DEFAULT_LOCALE).map((l) => ({ out: `${blogDir(l)}index.html`, loc: l })),
      ...BLOG_POSTS.flatMap((p) => postLocs(p).filter((l) => l !== DEFAULT_LOCALE).map((l) => ({ out: postOut(p.slug, l), loc: l }))),
    ];
    for (const { out, loc } of pages) {
      const file = path.join(DIST, out);
      if (!fs.existsSync(file) || !BLOG_UI[loc]) continue; // section 1 / the loader already reported it
      for (const hit of englishLeftovers({ html: read(file), loc, ui: BLOG_UI })) fail(out, `English left on a ${loc} blog page: ${hit}`);
    }
  }
}

// --- 12. what's new -------------------------------------------------------
// The release notes are prepended to by a release prompt, one <section> at a
// time, and nothing else in the build looks at that file. These two checks are
// what stand between "the prompt prepended a block" and "the block is on the
// page, at the top". Newest-first is the whole contract: a release note that
// silently renders second is worse than one that fails to render at all.
{
  const wn = PAGES.find((pg) => pg.id === 'whats-new');
  if (!wn) fail('site.config.mjs', "no PAGES entry with id 'whats-new'");
  else {
    const firstId = (html) => (html.match(/<section class="release" id="([^"]+)"/) || [])[1];
    for (const loc of wn.locales) {
      const out = wn.out(loc);
      const file = path.join(DIST, out);
      if (!fs.existsSync(file)) continue; // section 1 already reported it
      const html = read(file);

      const n = (html.match(/<section class="release"/g) || []).length;
      if (n < 1) {
        fail(out, 'has no <section class="release"> — the release notes did not reach the page');
        continue;
      }
      const src = path.join(ROOT, wn.body[loc]);
      if (!fs.existsSync(src)) { fail(out, `source body ${wn.body[loc]} does not exist`); continue; }
      const want = firstId(read(src));
      const got = firstId(html);
      if (!want) fail(wn.body[loc], 'has no <section class="release" id="…"> — the body file is empty or off-contract');
      else if (got !== want) {
        fail(out, `first release block is '${got}' but ${wn.body[loc]} starts with '${want}' — newest-first did not survive the build`);
      }
    }
  }
}

// --- 13. the brand fonts are ours ------------------------------------------
// Self-hosting the two fonts is a privacy promise, not a performance tweak:
// this site has no analytics and no cookie banner, and a <link> to Google would
// hand every reader's IP address to a third party on every page view anyway.
// It is also a one-line regression — a stray @import, a copied snippet from the
// mock, a "quick fix" for a missing weight — so it is checked rather than
// trusted. Two halves: every @font-face the pages actually load points at a
// file that is really in dist/assets/fonts/, and nothing in the built tree
// mentions Google Fonts at all.
{
  const GOOGLE = ['fonts.googleapis.com', 'fonts.gstatic.com'];
  const checked = new Set();

  for (const f of htmlFiles) {
    const href = (read(f).match(/<link rel="stylesheet" href="([^"]+)">/) || [])[1];
    if (!href) { fail(rel(f), 'has no stylesheet <link> — cannot verify the fonts are self-hosted'); continue; }
    if (!href.startsWith('/')) { fail(rel(f), `stylesheet href "${href}" is not site-absolute`); continue; }
    const cssPath = path.join(DIST, href.slice(1));
    if (!fs.existsSync(cssPath)) { fail(rel(f), `stylesheet ${href} does not exist in dist/`); continue; }
    if (checked.has(cssPath)) continue;   // one hashed stylesheet, 40-odd pages
    checked.add(cssPath);

    const where = rel(cssPath);
    const faces = read(cssPath).match(/@font-face[^{]*\{[^}]*\}/g) || [];
    if (!faces.length) { fail(where, 'declares no @font-face — the brand fonts did not reach the build'); continue; }
    for (const face of faces) {
      const urls = [...face.matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g)].map((m) => m[1]);
      // A metric-matched fallback ("Figtree Fallback", 2026-10-29/002) is a
      // system font: local() sources only, nothing is fetched.
      const src = (face.match(/src:([^;}]*)/) || [])[1] || '';
      if (!urls.length && /^\s*local\(/.test(src) && src.replace(/local\([^)]*\)/g, '').replace(/[\s,]/g, '') === '') continue;
      if (!urls.length) { fail(where, '@font-face has no src url()'); continue; }
      for (const u of urls) {
        if (!u.startsWith('/assets/fonts/')) {
          fail(where, `@font-face src "${u}" is not under /assets/fonts/ — the brand fonts are self-hosted, never fetched from anywhere else`);
        } else if (!fs.existsSync(path.join(DIST, u.slice(1)))) {
          fail(where, `@font-face src "${u}" does not exist in dist/ — the face is declared but the file was never copied`);
        }
      }
    }
  }

  // Buffers, so this covers the HTML, the hashed CSS and JS, the sitemap and
  // anything else a future step writes.
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) { walk(f); continue; }
      const buf = fs.readFileSync(f);
      for (const host of GOOGLE) {
        if (buf.includes(host)) fail(rel(f), `references ${host} — the fonts are served from /assets/fonts/, and the CSP is font-src 'self'`);
      }
    }
  })(DIST);
}

// --- 14. the screenshots are the reader's language --------------------------
// The whole point of shots/<loc>/ is that /de/ shows German screenshots. That
// is invisible in a diff and invisible in a build log — the wrong set still
// renders a perfectly valid page — so it is asserted here from both sides:
// a locale that HAS its own capture set must actually use it, and a locale that
// does not must show English and nothing else. Without the second half, a typo
// in SHOT_LOCALE that points ja at a folder of German screenshots would ship.
//
// Every screen the page shows (APP_SHOTS and the watch's, data-src counts as
// shown) must come from the locale's own folder: one missing file would
// otherwise fall back to English without a word.
const OWN_SHOTS = [...APP_SHOTS, ...Object.values(WATCH_SHOT_SOURCES)];
for (const loc of LOCALES) {
  const file = path.join(DIST, dirFor(loc).slice(1), 'index.html');
  if (!fs.existsSync(file)) continue;            // section 1 already reported it
  const out = rel(file);
  const html = read(file);
  const dirs = new Set([...html.matchAll(/\/assets\/img\/shots\/([\w-]+)\//g)].map((m) => m[1]));
  if (!dirs.size) { fail(out, 'references no /assets/img/shots/ file — the screenshots vanished'); continue; }
  const own = loc in SHOT_LOCALE;
  const stray = [...dirs].filter((d) => d !== DEFAULT_LOCALE && d !== (own ? loc : null));
  if (stray.length) {
    fail(out, `shows screenshots from shots/${stray.join('/, shots/')}/ — a ${loc} page may only use shots/${own ? `${loc}/ or shots/` : ''}${DEFAULT_LOCALE}/`);
  }
  if (own && !dirs.has(loc)) {
    fail(out, `SHOT_LOCALE maps ${loc} to '${SHOT_LOCALE[loc]}' but the page uses no shots/${loc}/ file — the set was never generated, or the resolver fell back silently`);
  } else if (own) {
    const mine = new Set([...html.matchAll(new RegExp(`/assets/img/shots/${loc}/([\\w-]+)\\.webp`, 'g'))].map((m) => m[1]));
    const shown = OWN_SHOTS.filter((n) => html.includes(`/${n}.webp`));
    const missing = shown.filter((n) => !mine.has(n));
    if (missing.length) {
      fail(out, `uses ${shown.length - missing.length} of the ${shown.length} own screenshots it shows — ${missing.join(', ')} fell back to shots/${DEFAULT_LOCALE}/ (re-run tools/make-site-shots.py ${loc})`);
    }
  }
}

// --- 15. the landing page is the page the mock describes --------------------
// The home page is the Bevel-style page (claude-prompts/2026-09-28/bevel-mock/
// index.html). Several of its blocks are lists built from content and from
// site.config.mjs that must stay in step, and nothing else in the pipeline
// notices when one falls out: a hero with six cards still validates and still
// builds clean in all 28 locales. So the shape is asserted on every built
// landing page:
//   - the sections, in order: #hero, #features, .day, #plus, #workflows,
//     #screens, #privacy, .care, (#reviews only with REVIEWS.length >= 3),
//     #get, #faq — and the footer after </main>;
//   - the hero's scene loop: 7 scenes × 3 cards and 7 screenshots (round 2);
//     8 member photo cards (the loop's copy is aria-hidden and not counted),
//     one "Start the day" card per HOME_FEATURES entry, in its order, each
//     with its locale's (or the en) screenshot and the "New" badge only
//     until newUntil, plus the row's counter and arrows and NO progress bar,
//     3 floating cards on the calendars card,
//     5 Daili Plus cards, one workflow button / film / toast per FLOW_STEPS entry, 6 boxes in
//     "On every screen" (the AI-apps one linking to its help article) and
//     no TRMNL box among them;
//   - one rating row per RATINGS entry, with its number (formatted for the
//     page's locale) and its store's link;
//   - no shutter bars (.shut / .shut-rows) anywhere — removed in round 2;
//   - the member number, formatted for the page's locale, and no {count}
//     anywhere in dist/;
//   - with fewer than 3 REVIEWS no reviews section at all; with 3+ every
//     card is one REVIEWS entry (by id), each once, in order, its ORIGINAL
//     [title or '', text] exactly REVIEWS' — in its <details> on a
//     translated card, as the main words otherwise (a card with no title has
//     no <b>); a card shows a translation ⇔ the review's language is not the
//     page's ⇔ it has the "Translated from <language>" label and the
//     <details> with the original; translated words carry lang=<page locale>,
//     original words the review's lang; the aria-hidden copy is the same
//     cards with every <summary> tabindex="-1" (2026-11-03/003); the words
//     "Placeholder" and "Sample" nowhere in dist/ (any text file);
//   - round 4: the hero's note pills sit above the headline, then the lead,
//     then the buttons; one flow <video> per FLOW_STEPS entry with a video:,
//     muted, playsinline, preload="none", never autoplay, its mp4 (≤ 1.6 MB)
//     and poster (≤ 60 KB) exist, and its step has no drawn tap or pill; every /assets/img/home/ and
//     /assets/img/shots/ URL on the page carries ?v=<sha8 of that file>;
//   - the three vendor scripts and home.js on the landing pages and on no
//     other page; every /assets/img/home/ file referenced exists, ≤ 120 KB;
//   - no cloudfront.net and no http(s):// image or script source in any page.
{
  const landing = PAGES.find((pg) => pg.id === 'landing');
  const locs = landing.locales === 'all' ? LOCALES : landing.locales.filter((l) => LOCALES.includes(l));
  const withReviews = REVIEWS.length >= 3;
  const SECTIONS = [
    ['hero', '<section class="hero" id="hero"'],
    ['members', 'id="features"'],
    ['day', '<section class="day"'],
    ['Daili Plus', 'id="plus"'],
    ['workflows', 'id="workflows"'],
    ['screens', 'id="screens"'],
    ['privacy', 'id="privacy"'],
    ['care', '<section class="care"'],
    ...(withReviews ? [['reviews', 'id="reviews"']] : []),
    ['get', 'id="get"'],
    ['faq', 'id="faq"'],
  ];
  const count = (s, needle) => s.split(needle).length - 1;
  // The section that opens at `needle`, up to its own </section> (none nest).
  const sectionAt = (html, needle) => {
    const from = html.indexOf(needle);
    if (from === -1) return '';
    return html.slice(from, html.indexOf('</section>', from));
  };
  const VENDOR = ['/assets/vendor/gsap.min.js', '/assets/vendor/ScrollTrigger.min.js', '/assets/vendor/lenis.min.js'];
  const HOME_JS = /<script src="\/assets\/home\.[0-9a-f]{8}\.js" defer><\/script>/;
  const IMG_MAX = 120 * 1024;

  const VIDEO_MAX = 1.6 * 1024 * 1024;
  const POSTER_MAX = 60 * 1024;
  const videoRefs = new Set();
  const unescapeHtml = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

  // home.reviews.translated per locale, for the cards' "Translated from" label.
  const sitesTranslated = Object.fromEntries(locs.map((l) => [l, JSON.parse(read(path.join(ROOT, 'content', `${l}.json`)))?.home?.reviews?.translated]));
  const landingOuts = new Set(locs.map((l) => landing.out(l)));
  for (const loc of locs) {
    const file = path.join(DIST, landing.out(loc));
    if (!fs.existsSync(file)) continue;          // section 1 already reported it
    const out = rel(file);
    const html = read(file);

    let at = -1;
    for (const [name, needle] of SECTIONS) {
      const i = html.indexOf(needle, at + 1);
      if (i === -1) { fail(out, `has no ${name} section (${needle}) where the mock puts it — missing or out of order: ${SECTIONS.map((s) => s[0]).join(' → ')}`); break; }
      at = i;
    }
    const mainEnd = html.lastIndexOf('</main>');
    const footerAt = html.indexOf('<footer>');
    if (mainEnd === -1 || footerAt < mainEnd) fail(out, 'the footer is not after </main> — the home page ends with the normal site footer');

    const hero = sectionAt(html, '<section class="hero" id="hero"');
    const nScenes = HERO_SCENES.length;
    const heroShots = count(hero, '<img class="hs" data-scene="');
    if (heroShots !== nScenes) fail(out, `the hero phone has ${heroShots} screenshots, expected ${nScenes} (one per HERO_SCENES scene)`);
    for (let i = 0; i < nScenes; i++) {
      const n = count(hero, `class="fc hcard" data-scene="${i}"`);
      if (n !== 3) fail(out, `hero scene ${i + 1} has ${n} cards, expected 3 (home.hero.scenes[${i}].cards)`);
    }
    const heroCards = count(hero, 'class="fc hcard');
    if (heroCards !== nScenes * 3) fail(out, `the hero has ${heroCards} scene cards, expected ${nScenes} × 3`);
    const rows = [...hero.matchAll(/<a class="rating" href="([^"]*)"[^>]*data-rating="([^"]*)"[\s\S]*?<span class="rt">([^<]*)<\/span>/g)];
    if (rows.length !== RATINGS.length) fail(out, `has ${rows.length} rating rows, expected ${RATINGS.length} (RATINGS)`);
    RATINGS.forEach(({ key, value, url }, i) => {
      const [, href, shownValue, line] = rows[i] || [];
      const num = new Intl.NumberFormat(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
      if (href !== url || shownValue !== String(value) || !(line || '').includes(num)) {
        fail(out, `the ${key} row shows ${shownValue ?? 'nothing'} / "${line ?? ''}" -> ${href ?? 'nowhere'}, expected ${value} (${num} in ${loc}) -> ${url}`);
      }
    });
    if (/class="[^"]*\bshut(?:-rows)?\b/.test(html)) fail(out, 'has a shutter bar (.shut / .shut-rows) — removed in round 2');
    const daySec = sectionAt(html, '<section class="day"');
    const dayCards = daySec.split(/<(?:article|a) class="fcard /).length - 1;
    if (dayCards !== HOME_FEATURES.length) fail(out, `"Start the day together" has ${dayCards} cards, expected ${HOME_FEATURES.length} (HOME_FEATURES)`);
    // The feature row (2026-10-16/005): every card in HOME_FEATURES order,
    // each with its own screenshot from shots/<loc>/ (when this locale has a
    // capture set and the file exists) or else shots/en/, and the "New" badge
    // exactly while BUILD_DATE <= newUntil.
    const today = new Date().toISOString().slice(0, 10);
    // A card with its own page is an <a>, the rest are <article>s (006).
    const rowCards = [...daySec.matchAll(/<(article|a) class="fcard [^"]*" data-slug="([^"]+)"([^>]*)>([\s\S]*?)<\/\1>/g)].map((m) => [m[0], m[2], m[4], m[1], m[3]]);
    HOME_FEATURES.forEach((f, i) => {
      const card = rowCards[i];
      if (!card || card[1] !== f.slug) { fail(out, `feature card ${i + 1} is '${card ? card[1] : 'missing'}', expected '${f.slug}' (HOME_FEATURES order)`); return; }
      const src = (card[2].match(/<img src="\/assets\/img\/shots\/([\w-]+)\/([\w-]+)\.webp\?v=/) || []);
      const own = loc in SHOT_LOCALE && fs.existsSync(path.join(ROOT, 'static/assets/img/shots', loc, `${f.shot}.webp`));
      const want = own ? loc : DEFAULT_LOCALE;
      if (src[2] !== f.shot || src[1] !== want) fail(out, `feature card '${f.slug}' shows shots/${src[1] ?? '?'}/${src[2] ?? '?'}.webp, expected shots/${want}/${f.shot}.webp`);
      else if (!fs.existsSync(path.join(ROOT, 'static/assets/img/shots', src[1], `${src[2]}.webp`))) fail(out, `feature card '${f.slug}': static/assets/img/shots/${src[1]}/${src[2]}.webp does not exist`);
      // A page: true card links to the page in ITS OWN locale; no other card links.
      const href = (card[4].match(/ href="([^"]*)"/) || [])[1];
      const wantHref = f.page ? `${dirFor(loc)}features/${f.slug}/` : undefined;
      if (href !== wantHref || (card[3] === 'a') !== Boolean(f.page)) fail(out, `feature card '${f.slug}' is <${card[3]}>${href ? ` href="${href}"` : ''}, expected ${f.page ? `<a href="${wantHref}">` : 'an <article> without a link'}`);
      const badge = card[2].includes('class="fnew"');
      const isNew = Boolean(f.newUntil) && today <= f.newUntil;
      if (badge !== isNew) fail(out, `feature card '${f.slug}' ${badge ? 'shows' : 'lacks'} the "New" badge, but newUntil is ${f.newUntil || 'unset'} and today is ${today}`);
    });
    if (count(daySec, 'data-frow-count') !== 1 || count(daySec, 'data-frow-prev') !== 1 || count(daySec, 'data-frow-next') !== 1 || count(daySec, 'data-frow-bar') || /frow-prog/.test(daySec)) {
      fail(out, 'the feature row lacks its counter or its two arrows (or has two), or has a progress bar again (removed 2026-10-22/004)');
    }
    const calCards = count((daySec.split('id="calendars"')[1] || '').split('</article>')[0], '<div class="fc">');
    if (calCards !== 3) fail(out, `the calendars card has ${calCards} floating cards, expected 3 (Google, Outlook, iCloud)`);
    const screens = sectionAt(html, 'id="screens"');
    const boxes = count(screens, '<article class="bx ');
    if (boxes !== 6) fail(out, `"On every screen" has ${boxes} boxes, expected 6`);
    if (!/<article class="bx bx-ai[^]*?<a class="bx-more" href="\/(?:[a-z-]+\/)?help\/anywhere\/ai-apps\/"/.test(screens)) fail(out, '"On every screen" has no AI-apps box linking to help/anywhere/ai-apps/');
    if (/trmnl|class="eink"/i.test(screens)) fail(out, '"On every screen" still has the TRMNL box — it became "On the wall with any tablet"');
    const members = sectionAt(html, 'id="features"');
    const firstSet = (members.match(/<div class="marq-set">([\s\S]*?)<\/div>\n/) || [, ''])[1];
    const photos = count(firstSet, '<div class="mcard"><img');
    if (photos !== 8) fail(out, `the members track has ${photos} photo cards (first set), expected 8 (home.members.cards)`);
    if (count(members, 'class="marq-set" aria-hidden="true"') !== 1) fail(out, 'the members track has no aria-hidden copy for its loop (or more than one)');
    const flow = sectionAt(html, 'id="workflows"');
    for (const [what, needle] of [['buttons', '<button class="fl'], ['screens', 'data-sx="'], ['toasts', 'class="fc toast']]) {
      const n = count(flow, needle);
      if (n !== FLOW_STEPS.length) fail(out, `"See it in action" has ${n} ${what}, expected ${FLOW_STEPS.length}`);
    }
    const icards = count(sectionAt(html, 'id="plus"'), 'class="icard ');
    if (icards !== 5) fail(out, `the Daili Plus block has ${icards} cards, expected 5`);

    const num = new Intl.NumberFormat(loc).format(MEMBERS_COUNT);
    if (!members.includes(`<span data-count="${MEMBERS_COUNT}">${num}</span>`)) {
      fail(out, `the members headline does not show ${num} (MEMBERS_COUNT formatted for ${loc})`);
    }

    if (!withReviews && /id="reviews"|class="revs"|class="rv"/.test(html)) {
      fail(out, `has reviews markup but REVIEWS has ${REVIEWS.length} entries — the section renders only from 3 real ones`);
    }
    if (withReviews) {
      const revSec = sectionAt(html, 'id="reviews"');
      const sets = revSec.match(/<div class="marq-set">([\s\S]*?)<\/div><div class="marq-set" aria-hidden="true">([\s\S]*?)<\/div><\/div><\/div>$/) || [, '', ''];
      const [, revSet, copySet] = sets;
      const pageLang = new Intl.Locale(loc).language;
      // One card's parts: main = before its <details>, og = inside .rv-og.
      const parse = (c) => {
        const at = c.indexOf('<details');
        const main = at === -1 ? c : c.slice(0, at);
        const det = at === -1 ? '' : c.slice(at);
        const tp = (s) => {
          const b = s.match(/<b lang="([^"]*)">([^<]*)<\/b>/);
          const p = s.match(/<p lang="([^"]*)">([^<]*)<\/p>/);
          return { title: b ? unescapeHtml(b[2]) : '', titleLang: b ? b[1] : null, text: p ? unescapeHtml(p[2]) : null, lang: p ? p[1] : null };
        };
        const ogHtml = (det.match(/<div class="rv-og" dir="auto">([\s\S]*?)<\/div><\/details>/) || [])[1];
        return {
          id: (c.match(/^ data-review="([^"]*)"/) || [])[1],
          main: tp(main.replace(/<div class="who">[\s\S]*?<\/div>/, (w) => w.replace(/<[^>]+>/g, ''))),
          label: (c.match(/<span class="rv-tr">([^<]*)<\/span>/) || [])[1],
          details: count(c, '<details'),
          og: ogHtml === undefined ? null : tp(ogHtml),
        };
      };
      const cards = revSet.split('<article class="rv"').slice(1).map(parse);
      // d. every card's ORIGINAL words (in its <details>, or its main text on
      //    an untranslated card) are exactly REVIEWS', in order.
      const originals = cards.map((c) => (c.og ? [c.og.title, c.og.text] : [c.main.title, c.main.text]));
      const want = REVIEWS.map((r) => [r.title || '', r.text]);
      if (cards.length !== REVIEWS.length || cards.some((c, i) => c.id !== REVIEWS[i].id) || JSON.stringify(originals) !== JSON.stringify(want)) {
        fail(out, `the reviews row's ${cards.length} card(s) do not carry exactly REVIEWS' ${want.length} reviews' original words, in order — real words only, never edited or invented`);
      }
      cards.forEach((c, i) => {
        const r = REVIEWS[i];
        if (!r) return;
        const tag = `review card '${r.id}'`;
        const translated = c.main.text !== r.text || c.main.title !== (r.title || '');
        const labelled = c.label !== undefined;
        // e. a translated text ⇔ the "Translated from …" label ⇔ the <details>
        //    with the original — and only when the languages differ.
        if (translated !== labelled || labelled !== (c.details === 1 && c.og !== null)) {
          fail(out, `${tag}: ${translated ? 'shows a translation' : 'shows the original'} but ${labelled ? 'has' : 'has no'} "Translated from" label and ${c.details} <details> — a translation never without its label and the original; no label on an original card`);
        }
        if (translated !== (r.lang !== pageLang)) fail(out, `${tag}: is ${translated ? 'translated' : 'untranslated'}, but the review is ${r.lang} and the page ${pageLang}`);
        if (labelled) {
          const wantLabel = (sitesTranslated[loc] || '').replace('{language}', new Intl.DisplayNames([loc], { type: 'language' }).of(r.lang));
          if (unescapeHtml(c.label) !== wantLabel) fail(out, `${tag}: label "${c.label}", expected "${wantLabel}"`);
        }
        // f. translated words carry the page's lang, the original the review's.
        if (translated) {
          if (c.main.lang !== loc || (r.title && c.main.titleLang !== loc)) fail(out, `${tag}: translated words have lang="${c.main.lang}"${r.title ? `/"${c.main.titleLang}"` : ''}, expected the page's "${loc}"`);
          if (c.og && (c.og.lang !== r.lang || (r.title && c.og.titleLang !== r.lang))) fail(out, `${tag}: original words have lang="${c.og.lang}", expected the review's "${r.lang}"`);
        } else if (c.main.lang !== r.lang || (r.title && c.main.titleLang !== r.lang)) {
          fail(out, `${tag}: original words have lang="${c.main.lang}", expected the review's "${r.lang}"`);
        }
      });
      // The aria-hidden copy is the same row, but none of its summaries takes
      // keyboard focus; the visible set's all do.
      if (copySet.replace(/<summary tabindex="-1">/g, '<summary>') !== revSet) fail(out, 'the reviews row\'s aria-hidden copy is not the same cards as the visible set');
      if (count(copySet, '<summary') !== count(copySet, '<summary tabindex="-1">') || /<summary [^>]/.test(revSet)) {
        fail(out, 'a <summary> in the aria-hidden reviews copy can take keyboard focus (needs tabindex="-1"), or one in the visible set cannot');
      }
    }

    // The headline, the lead, the buttons in that order; the note pills stand
    // under the reviews, before the last section (2026-12-25).
    const iPills = html.indexOf('<div class="wrap pills"'), iRevs = html.indexOf('id="reviews"'), iGet = html.indexOf('id="get"'), iH1 = hero.indexOf('<h1'), iLead = hero.indexOf('<p class="lead"'), iCta = hero.indexOf('<div class="hero-cta');
    if (!(iH1 !== -1 && iH1 < iLead && iLead < iCta)) fail(out, 'the hero is not headline, lead, buttons in this order');
    if (!(iPills !== -1 && iRevs < iPills && iPills < iGet)) fail(out, 'the three note pills are not between the reviews and the last section');

    // round 3: the real clips in "See it in action".
    const videos = [...flow.matchAll(/<video\b[^>]*>/g)].map((m) => m[0]);
    if (videos.length !== FLOW_STEPS.length) fail(out, `"See it in action" has ${videos.length} <video>, expected ${FLOW_STEPS.length} (FLOW_STEPS)`);
    FLOW_STEPS.forEach(({ video: name }, i) => {
      const tag = videos.find((t) => t.includes(`data-sx="${i}"`));
      if (!tag) { fail(out, `step ${i + 1} has a clip (${name}) but no <video data-sx="${i}">`); return; }
      for (const need of ['data-flow-video', ' muted', ' playsinline', 'preload="none"']) {
        if (!tag.includes(need)) fail(out, `the step ${i + 1} <video> lacks ${need.trim()}`);
      }
      const own = FILM_LOCALES.includes(loc) ? loc : DEFAULT_LOCALE;
      for (const [attr, ext] of [['src', 'mp4'], ['poster', 'webp']]) {
        const ref = `/assets/video/${own}/${name}.${ext}`;
        if (!tag.includes(`${attr}="${ref}?v=`)) fail(out, `the step ${i + 1} <video> has not ${attr}="${ref}?v=…"`);
        videoRefs.add(ref);
      }
      if (/\sautoplay\b/.test(tag)) fail(out, `the step ${i + 1} <video> has autoplay — home.js plays it only on screen, tab visible, no reduced motion, no Save-Data`);
    });

    // round 3: every home picture and screenshot carries ?v=<sha8 of the file>.
    for (const m of html.matchAll(/\/assets\/img\/(?:home|shots)\/[^"'\s?)]+(\?v=([0-9a-f]{8}))?/g)) {
      const f = path.join(DIST, m[0].split('?')[0].slice(1));
      if (!m[1]) { fail(out, `names ${m[0]} without ?v= — a changed file would hide behind the 30-day image cache`); continue; }
      if (fs.existsSync(f) && crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 8) !== m[2]) {
        fail(out, `names ${m[0]}, but that file's sha8 is not ${m[2]} — a stale cache-buster`);
      }
    }

    for (const src of VENDOR) {
      if (!new RegExp(`<script src="${src.replace(/\./g, '\\.')}\\?v=[0-9a-f]{8}" defer></script>`).test(html)) fail(out, `does not load ${src}?v=<sha8> (defer)`);
    }
    if (!HOME_JS.test(html)) fail(out, 'does not load the hashed home.js (defer)');
  }

  const homeRefs = new Set();
  for (const f of htmlFiles) {
    const out = rel(f);
    const html = read(f);
    if (!landingOuts.has(out)) {
      for (const src of [...VENDOR, '/assets/home.']) {
        if (html.includes(`src="${src}`)) fail(out, `loads ${src} — the home page's scripts belong on the landing pages only`);
      }
    }
    for (const m of html.matchAll(/\/assets\/img\/home\/[\w.-]+/g)) homeRefs.add(m[0]);
    if (html.includes('{count}')) fail(out, 'contains an unfilled {count}');
    if (html.includes('cloudfront.net')) fail(out, 'references cloudfront.net — every image is self-hosted');
    for (const m of html.matchAll(/<(?:img|script|source)\b[^>]*\s(?:src|srcset)="(https?:\/\/[^"]+)"/g)) {
      fail(out, `loads ${m[1]} — images and scripts are self-hosted`);
    }
  }
  for (const ref of homeRefs) {
    const f = path.join(DIST, ref.slice(1));
    if (!fs.existsSync(f)) fail(ref, 'is referenced but does not exist in dist/');
    else if (fs.statSync(f).size > IMG_MAX) fail(ref, `is ${(fs.statSync(f).size / 1024).toFixed(0)} KB — the budget is 120 KB`);
  }
  if (!homeRefs.size) fail('index.html', 'references no /assets/img/home/ file — the home page lost its pictures');
  for (const ref of videoRefs) {
    const f = path.join(DIST, ref.slice(1));
    if (!fs.existsSync(f)) fail(ref, 'is a flow clip or poster the page names, but it is not in dist/');
    else if (ref.endsWith('.mp4') && fs.statSync(f).size > VIDEO_MAX) fail(ref, `is ${(fs.statSync(f).size / 1048576).toFixed(2)} MB — the budget is 1.6 MB`);
    else if (ref.endsWith('.webp') && fs.statSync(f).size > POSTER_MAX) fail(ref, `is ${(fs.statSync(f).size / 1024).toFixed(0)} KB — a clip's poster may be 60 KB`);
  }
  // No placeholder review text anywhere in dist/, in any text file.
  (function scan(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) { scan(f); continue; }
      if (!/\.(html|js|css|json|xml|txt|svg)$/.test(e.name)) continue;
      const txt = read(f);
      for (const w of ['Placeholder', 'Sample']) if (txt.includes(w)) fail(rel(f), `contains "${w}" — no placeholder or sample review text may ship`);
    }
  })(DIST);
}

// --- 16. help center ------------------------------------------------------
// The help pages exist in the HELP_LOCALES locales. With English alone they
// follow the blog's rule — no hreflang in the <head>, ever; with more, each
// page carries exactly the help cluster (every help locale + x-default), and
// section 3 checks the return tags. Plus the HELP_PUBLIC switch: while it is
// false every page is noindex, none is in the sitemap and no footer links to
// /help/. And the one inline <script> a help page may carry is the search
// index, which must be data (type="application/json"), never code: the CSP
// allows exactly one inline script hash, the language detector's.
{
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const sitemap = fs.existsSync(sitemapPath) ? read(sitemapPath) : '';
  // A noindex page claims no alternates (renderHead), so the preview has none.
  const wantHreflang = HELP_PUBLIC && HELP_LOCALES.length > 1 ? HELP_LOCALES.length + 1 : 0;
  const helpOutLoc = new Map(HELP_LOCALES.flatMap((l) => helpOutsFor(l).map((o) => [o, l])));
  for (const out of helpOuts) {
    const file = path.join(DIST, out);
    if (!fs.existsSync(file)) continue; // section 1 already reported it
    const html = read(file);
    const head = html.slice(0, html.indexOf('</head>'));
    const n = (head.match(/hreflang=/g) || []).length;
    if (n !== wantHreflang) {
      fail(out, `<head> carries ${n} hreflang= declaration(s), expected ${wantHreflang} — ${wantHreflang ? 'one per HELP_LOCALES locale plus x-default' : 'English alone claims no alternates'}`);
    }
    const loc = helpOutLoc.get(out);
    if (!html.includes(`<html lang="${loc}"`)) fail(out, `is a ${loc} help page without <html lang="${loc}"`);
    const noindex = head.includes('<meta name="robots" content="noindex">');
    if (!HELP_PUBLIC && !noindex) fail(out, 'has no noindex, but HELP_PUBLIC is false — the preview must not be indexed');
    if (HELP_PUBLIC && noindex) fail(out, 'is noindex, but HELP_PUBLIC is true');
    const url = `${BASE_URL}/${out.replace(/index\.html$/, '')}`;
    const inMap = sitemap.includes(`<loc>${url}</loc>`);
    if (!HELP_PUBLIC && inMap) fail('sitemap.xml', `lists ${url} while HELP_PUBLIC is false`);
    if (HELP_PUBLIC && !inMap) fail('sitemap.xml', `does not list ${url} although HELP_PUBLIC is true`);
    for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) {
      if (!/\ssrc="/.test(tag) && !/type="application\/(ld\+)?json"/.test(tag)) {
        fail(out, `has an inline executable ${tag} — the CSP would block it`);
      }
    }
  }

  // The early pages (2027-01-02): there, in their language, and nothing leads to
  // them — noindex, no alternates, not in the sitemap, no link on any page, not
  // in the search.
  for (const [out, loc] of helpEarlyOuts) {
    const file = path.join(DIST, out);
    if (!fs.existsSync(file)) continue; // section 1 already reported it
    const html = read(file);
    const head = html.slice(0, html.indexOf('</head>'));
    const url = `/${out.replace(/index\.html$/, '')}`;
    if (!html.includes(`<html lang="${loc}"`)) fail(out, `is a ${loc} help page without <html lang="${loc}"`);
    if (!head.includes('<meta name="robots" content="noindex">')) fail(out, 'is an early help page without noindex');
    if (/hreflang=/.test(head)) fail(out, 'is an early help page, but its <head> claims alternates');
    if (sitemap.includes(`<loc>${BASE_URL}${url}</loc>`)) fail('sitemap.xml', `lists ${url}, an early help page`);
    if (html.includes('class="help-turn"')) fail(out, 'is an early help page, but shows an article before or after it');
    for (const f of htmlFiles) {
      if (rel(f) !== out && !helpEarlyOuts.has(rel(f)) && read(f).includes(`"${url}"`)) { fail(rel(f), `names ${url}, an early help page`); break; }
    }
    const index = fs.readdirSync(path.join(DIST, 'assets')).filter((f) => f.startsWith(`help-index.${loc}.`));
    for (const f of index) if (read(path.join(DIST, 'assets', f)).includes(url)) fail(`assets/${f}`, `the search finds ${url}, an early help page`);
  }

  // The films (2026-12-22): an article with one has its data and the player, and
  // every picture it names is there; no other help page loads the player.
  for (const loc of HELP_LOCALES) {
    const films = helpAll.byLocale.get(loc).films;
    // A film in English is a film everywhere: the locale's own or the English one.
    for (const id of helpAll.en.films.keys()) if (!films.has(id)) fail(`help/films/${loc}`, `${id}: has a film in English, but none here`);
    for (const out of helpOutsFor(loc)) {
      const html = read(path.join(DIST, out));
      const player = (html.match(/<script src="(\/assets\/help-film\.[0-9a-f]{8}\.js)" defer><\/script>/) || [])[1];
      const data = (html.match(/<script type="application\/json" class="help-film-data">([^]*?)<\/script>/) || [])[1];
      const a = helpShown.articles.find((x) => out.endsWith(`help/${x.topic}/${x.slug}/index.html`));
      if (!a || !films.has(a.id)) {
        if (player || data) fail(out, 'carries a film although help/films has none for it');
        continue;
      }
      // Only a first picture of a whole phone screen gives way to the film.
      const images = helpAll.byLocale.get(loc).articles.find((x) => x.id === a.id).blocks.filter((b) => b.type === 'image');
      for (const [i, b] of images.entries()) {
        const m = helpAll.byLocale.get(loc).media[b.media];
        if (!(i === 0 && m.h / m.w > 1.8) && !html.includes(`/${m.file}`)) fail(out, `lost its picture ${b.media} to the film`);
      }
      if (!player || !data) { fail(out, 'has a film in help/films, but not its data and its player'); continue; }
      // The English film in another language says so under it, and only there.
      const borrowed = films.get(a.id).from === 'en';
      if (/<p class="help-film-note">[^<]+<\/p>/.test(html) !== borrowed) fail(out, borrowed ? 'shows the English film without saying so' : 'says that its own film is in English');
      if (!fs.existsSync(path.join(DIST, player))) fail(out, `names ${player}, which is not there`);
      for (const { file } of JSON.parse(data).scenes) {
        if (file && !fs.existsSync(path.join(DIST, file.split('?')[0]))) fail(out, `its film names ${file}, which is not there`);
      }
    }
  }

  // The index (2026-12-22): every help page links to every shown article of its
  // own language, marks the open one, and no page is left without the search:
  // the start page has the data in it, every other page names a file of it.
  for (const loc of HELP_LOCALES) {
    const home = `${dirFor(loc)}help/`;
    const links = helpShown.articles.map((a) => `<a href="${home}${a.topic}/${a.slug}/">`);
    for (const out of helpOutsFor(loc)) {
      const file = path.join(DIST, out);
      if (!fs.existsSync(file)) continue;
      const html = read(file);
      const nav = (html.match(/<nav class="help-nav"[^]*?<\/nav>/) || [''])[0];
      const own = `/${out.replace(/index\.html$/, '')}`;
      const isArticle = own.slice(home.length).split('/').length === 3;
      const missing = links.filter((l) => !nav.includes(l) && l !== `<a href="${own}">`);
      if (missing.length) fail(out, `the index misses ${missing.length} article(s), first ${missing[0]}`);
      const here = [...nav.matchAll(/aria-current="page" href="([^"]+)"/g)].map((m) => m[1]).join();
      if (here !== (isArticle ? own : '')) fail(out, `the index marks "${here}" as the open article`);
      if (own === home) continue;
      const data = (nav.match(/ data-index="([^"]*)"/) || [, ''])[1];
      if (!new RegExp(`^/assets/help-index\\.${loc}\\.[0-9a-f]{8}\\.js$`).test(data) || !fs.existsSync(path.join(DIST, data))) fail(out, `its search names no data file ("${data}")`);
    }
  }

  if (!HELP_PUBLIC) {
    for (const f of htmlFiles) {
      if (/<footer>[\s\S]*href="(\/[a-z-]+)?\/help\/"/.test(read(f))) fail(rel(f), 'footer links to the help while HELP_PUBLIC is false');
    }
  } else {
    // Each locale's landing page footer: its own help if it has one, else the
    // English help marked as English.
    for (const loc of LOCALES) {
      const out = `${dirFor(loc).slice(1)}index.html`;
      if (!fs.existsSync(path.join(DIST, out))) continue;
      const footer = read(path.join(DIST, out)).split('<footer>')[1] || '';
      const want = HELP_LOCALES.includes(loc) && loc !== DEFAULT_LOCALE
        ? `<a href="${dirFor(loc)}help/">`
        : '<a href="/help/" hreflang="en" lang="en">';
      if (!footer.includes(want)) fail(out, `footer has no Help link ${want}`);
    }
  }

  // The search script's no-spaces list is help-lib's CHAR_LOCALES.
  const helpSrc = read(path.join(ROOT, 'static/assets/help-search.js'));
  const noSpaces = (helpSrc.match(/NO_SPACES = \[([^\]]*)\]/) || [, ''])[1].match(/"[^"]+"/g)?.map((s) => s.slice(1, -1)).sort().join(',');
  if (noSpaces !== Object.keys(CHAR_LOCALES).sort().join(',')) {
    fail('assets/help-search.js', `NO_SPACES (${noSpaces}) is not help-lib CHAR_LOCALES (${Object.keys(CHAR_LOCALES).join(',')})`);
  }

  // The help counts: the shipped script posts to the real endpoint (a
  // HELP_EVENTS_URL test build must never pass), and the CSP lets it.
  const helpJsFiles = fs.readdirSync(path.join(DIST, 'assets')).filter((f) => /^help-search\.[0-9a-f]{8}\.js$/.test(f));
  if (helpJsFiles.length !== 1) fail('assets/', `expected one hashed help-search.*.js, found ${helpJsFiles.length}`);
  else if (!read(path.join(DIST, 'assets', helpJsFiles[0])).includes('"https://api.daili.app/v1/help/events"')) {
    fail(`assets/${helpJsFiles[0]}`, 'does not post to https://api.daili.app/v1/help/events — a HELP_EVENTS_URL test build must not ship');
  }
  const htFile = path.join(DIST, '.htaccess');
  if (fs.existsSync(htFile) && !/connect-src https:\/\/api\.daili\.app;/.test(read(htFile))) {
    fail('.htaccess', "CSP connect-src is not exactly https://api.daili.app — the help counts would be blocked, or more is allowed than needed");
  }

  // help/<locale>.json: parses, is shaped for the app, and every image has a
  // cache-buster and is the locale's own picture or the English one.
  let enShape = null;
  for (const loc of HELP_LOCALES) {
    const jsonRel = `help/${loc}.json`;
    const jsonFile = path.join(DIST, jsonRel);
    if (!fs.existsSync(jsonFile)) { fail(jsonRel, 'MISSING — the app reads this file'); continue; }
    let j = null;
    try { j = JSON.parse(read(jsonFile)); } catch (e) { fail(jsonRel, `does not parse: ${e.message}`); }
    if (!j) continue;
    if (j.schema !== 1 || j.locale !== loc) fail(jsonRel, `schema/locale is ${j.schema}/${j.locale}, expected 1/${loc}`);
    for (const k of ['topics', 'articles', 'tips', 'checklist']) if (!Array.isArray(j[k])) fail(jsonRel, `"${k}" is not an array`);
    const ids = new Set((j.articles || []).map((a) => a.id));
    for (const t of j.topics || []) for (const id of t.articles) if (!ids.has(id)) fail(jsonRel, `topic ${t.id} lists unknown article ${id}`);
    const src = new RegExp(`^https://daili\\.app/help/media/(en|${loc})/[^?]+\\?v=[0-9a-f]{8}$`);
    for (const a of j.articles || []) {
      for (const b of a.blocks) {
        if ((b.type === 'image' || b.type === 'clip') && !src.test(b.src)) {
          fail(jsonRel, `${a.id}: image src "${b.src}" is not an absolute help media URL (en or ${loc}) with ?v=`);
        }
      }
      // Its film, for the app: the locale's own or the English one, every picture there with ?v=,
      // and never one the page does not have.
      const films = helpAll.byLocale.get(loc).films;
      if (Boolean(a.film) !== films.has(a.id)) fail(jsonRel, `${a.id}: ${a.film ? 'has a film that help/films does not have' : 'its film is missing'}`);
      if (!a.film) continue;
      const lang = films.get(a.id).from || loc;
      if (a.film.lang !== lang) fail(jsonRel, `${a.id}: its film says it is in "${a.film.lang}", expected "${lang}"`);
      const base = `https://daili.app/help/media/${lang}/films/${a.id}/`;
      if (a.film.base !== base) fail(jsonRel, `${a.id}: film base is "${a.film.base}", expected ${base}`);
      if (a.film.scenes.length !== films.get(a.id).scenes.length) fail(jsonRel, `${a.id}: its film lost scenes`);
      for (const { file } of a.film.scenes) {
        if (file && (!/^[^/?]+\?v=[0-9a-f]{8}$/.test(file) || !fs.existsSync(path.join(DIST, base.slice('https://daili.app'.length), file.split('?')[0])))) {
          fail(jsonRel, `${a.id}: film picture "${file}" is not there, or has no ?v=`);
        }
      }
    }
    // Every locale carries the same articles, tips and checklist rows as English.
    const shape = (x) => JSON.stringify([(x.articles || []).map((a) => a.id), (x.tips || []).map((t) => t.id), (x.checklist || []).map((c) => c.article)]);
    if (loc === 'en') enShape = shape(j);
    else if (enShape !== null && shape(j) !== enShape) fail(jsonRel, 'does not have the same articles, tips and checklist rows as help/en.json');
  }
}

// --- 17. share card, Smart App Banner, the store-click counter --------------
// Nothing in a browser shows a missing og:image or a banner meta that points at
// the wrong app — the first anyone sees of it is a bare link in WhatsApp, or no
// "Get" bar on an iPhone. So: every page names a share card that is really in
// dist/ and has the size it claims; every page except a blog post uses its own
// language's card (blog posts keep their hero, section 11); every page carries
// the banner for the one App Store id while the listing is live, and none
// carries it when it is not.
{
  const iosId = (stores.ios.url.match(/\/id(\d+)/) || [])[1];
  const banner = `<meta name="apple-itunes-app" content="app-id=${iosId}">`;
  const meta = (html, prop) => (html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)">`)) || [])[1];
  /** Width and height out of a JPEG's SOF marker, a PNG's IHDR or a WebP's first chunk (the blog heroes). */
  const imageSize = (buf) => {
    if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      if (chunk === 'VP8L') { const b = buf.readUInt32LE(21); return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 }; }
      if (chunk === 'VP8X') return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
      return null;
    }
    for (let i = 2; i < buf.length - 9;) {
      if (buf[i] !== 0xff) return null;
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return null;
  };
  const sizes = new Map();
  for (const f of htmlFiles) {
    const r = rel(f);
    const html = read(f);
    const head = html.slice(0, html.indexOf('</head>'));
    const lang = (html.match(/<html lang="([^"]+)"/) || [])[1];
    const isPost = meta(head, 'og:type') === 'article';

    const banners = head.split('<meta name="apple-itunes-app"').length - 1;
    if (stores.ios.available && (banners !== 1 || !head.includes(banner))) fail(r, `needs exactly one ${banner}, has ${banners}`);
    if (!stores.ios.available && banners) fail(r, 'carries the Smart App Banner, but the App Store listing is not available');

    const img = meta(head, 'og:image');
    if (!img || !img.startsWith(`${BASE_URL}/`)) { fail(r, `og:image is ${img || '(none)'}, not an absolute ${BASE_URL} URL`); continue; }
    const file = path.join(DIST, img.slice(BASE_URL.length).split('?')[0]);
    if (!fs.existsSync(file)) { fail(r, `og:image ${img} is not in dist/`); continue; }
    if (!isPost && !img.startsWith(`${BASE_URL}/assets/img/og/og-${lang}.jpg?v=`)) fail(r, `og:image is ${img}, expected this language's card og-${lang}.jpg?v=…`);
    if (!sizes.has(file)) sizes.set(file, imageSize(fs.readFileSync(file)));
    const size = sizes.get(file);
    const w = meta(head, 'og:image:width');
    const h = meta(head, 'og:image:height');
    if (!size || String(size.width) !== w || String(size.height) !== h) fail(r, `og:image:width/height say ${w}×${h}, the file is ${size ? `${size.width}×${size.height}` : 'unreadable'}`);
    if (!meta(head, 'og:image:alt')) fail(r, 'no og:image:alt');
    if (meta(head, 'twitter:card') !== 'summary_large_image') fail(r, `twitter:card is ${meta(head, 'twitter:card') || '(none)'}, expected summary_large_image`);
  }
  // Every language has its card, at the size the head promises.
  for (const loc of LOCALES) {
    const file = path.join(DIST, 'assets/img/og', `og-${loc}.jpg`);
    if (!fs.existsSync(file)) { fail(`assets/img/og/og-${loc}.jpg`, 'missing — run node tools/make-og-images.mjs'); continue; }
    const size = imageSize(fs.readFileSync(file));
    if (!size || size.width !== 1200 || size.height !== 630) fail(`assets/img/og/og-${loc}.jpg`, `is ${size ? `${size.width}×${size.height}` : 'unreadable'}, expected 1200×630`);
    if (fs.statSync(file).size > 300 * 1024) fail(`assets/img/og/og-${loc}.jpg`, 'is over 300 KB');
  }
  // The counter's target is a real file, or every click logs a 404 instead.
  if (!fs.existsSync(path.join(DIST, 'assets/c.gif'))) fail('assets/c.gif', 'missing — the store-click counter in script.js requests it');
}

// --- 18. feature pages (2026-10-16/006) ------------------------------------
// Every page: true feature has its page in every locale, and the page is what
// the home sheet needs: one [data-feature-sheet] fragment for this feature,
// one <h1>, the canonical to itself, the full hreflang set (every locale +
// x-default, nothing else), a sitemap entry with the same set, and the link
// back to the feature list in its own language. That the home card links to
// the page of its own locale is section 15. These URLs become deep links, so
// a page that silently vanished or moved would break the app.
{
  const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? read(path.join(DIST, 'sitemap.xml')) : '';
  const abs = (slug, loc) => `${BASE_URL}${dirFor(loc)}features/${slug}/`;
  for (const f of FEATURE_PAGES) {
    const wantSet = [...LOCALES.map((l) => `${l} ${abs(f.slug, l)}`), `x-default ${abs(f.slug, DEFAULT_LOCALE)}`].sort().join('\n');
    for (const loc of LOCALES) {
      const out = featureOut(f.slug, loc);
      const file = path.join(DIST, out);
      if (!fs.existsSync(file)) continue;        // section 1 already reported it
      const html = read(file);
      const sheets = [...html.matchAll(/<article class="fsheet" data-feature-sheet data-slug="([^"]*)"/g)];
      if (sheets.length !== 1 || sheets[0][1] !== f.slug) fail(out, `has ${sheets.length} [data-feature-sheet] fragment(s)${sheets[0] ? ` for '${sheets[0][1]}'` : ''}, expected exactly one for '${f.slug}' — the home sheet takes this element`);
      const h1s = (html.match(/<h1[\s>]/g) || []).length;
      if (h1s !== 1) fail(out, `has ${h1s} <h1> elements, expected 1`);
      const canon = (html.match(/<link rel="canonical" href="([^"]+)">/) || [])[1];
      if (canon !== abs(f.slug, loc)) fail(out, `canonical is ${canon || '(none)'}, expected ${abs(f.slug, loc)}`);
      const head = html.split('</head>')[0];
      const set = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2]}`).sort().join('\n');
      if (set !== wantSet) fail(out, `hreflang set is not exactly the ${LOCALES.length} locales + x-default of /features/${f.slug}/`);
      if (/<meta name="robots" content="noindex">/.test(head)) fail(out, 'is noindex — a feature page is meant to be found');
      const back = `href="${dirFor(loc)}#features"`;
      if (!html.includes(`<a class="fs-back" ${back}>`)) fail(out, `has no link back to the feature list (${back})`);
      const entry = sitemap.split('<url>').find((u) => u.includes(`<loc>${abs(f.slug, loc)}</loc>`));
      if (!entry) { fail('sitemap.xml', `${abs(f.slug, loc)} is missing`); continue; }
      const sm = [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map((m) => `${m[1]} ${m[2]}`).sort().join('\n');
      if (sm !== wantSet) fail('sitemap.xml', `${abs(f.slug, loc)}: its alternates are not the full set`);
    }
  }
}

// --- 19. blog ↔ feature pages (2026-10-20/002, languages 2026-11-17/001) ---
// Each post's `features` drives three link blocks. A feature page of language
// L lists the posts tagged with its feature that exist in L ("From the blog",
// "All articles →" to L's own index), and nothing when there is none; it never
// links to a post in another language. Every post, in every language it
// exists in, links to its primary feature's page in that language; no post
// links to itself.
{
  for (const f of FEATURE_PAGES) {
    for (const loc of LOCALES) {
      const out = featureOut(f.slug, loc);
      const file = path.join(DIST, out);
      if (!fs.existsSync(file)) continue;        // section 1 already reported it
      // The sheet only: the header and footer's Blog link is on every page
      // (section 11b).
      const sheet = (read(file).match(/<article class="fsheet"[\s\S]*?<\/article>/) || [''])[0];
      const own = `/${blogDir(loc)}`;
      const tagged = BLOG_POSTS.filter((p) => (p.features || []).includes(f.slug) && postLocs(p).includes(loc));
      for (const [, href] of sheet.matchAll(/href="(\/(?:[a-z-]+\/)?blog\/[^"]*)"/g)) {
        if (!href.startsWith(own)) fail(out, `links to ${href} — a feature page links only to blog pages in its own language (${own})`);
      }
      const block = (sheet.match(/<section class="fs-blog"[\s\S]*?<\/section>/) || [])[0];
      if (tagged.length && !block) fail(out, `has posts in ${loc} tagged with this feature but no "From the blog" block`);
      if (!tagged.length && block) fail(out, `has a "From the blog" block but no post in ${loc} is tagged with this feature`);
      if (!block) continue;
      for (const [, href] of block.matchAll(/href="([^"]+)"/g)) {
        if (!fs.existsSync(path.join(DIST, href, 'index.html'))) fail(out, `"From the blog" links to ${href}, which is not a built page`);
      }
      if (!block.includes(`<a class="fs-blog-all" href="${own}">`)) fail(out, `"From the blog" has no "All articles" link to ${own}`);
    }
  }
  for (const post of BLOG_POSTS) for (const loc of postLocs(post)) {
    const out = postOut(post.slug, loc);
    const file = path.join(DIST, out);
    if (!fs.existsSync(file)) continue;          // section 1 already reported it
    const html = read(file);
    const primary = `href="${dirFor(loc)}features/${(post.features || [])[0]}/"`;
    if (!html.includes(primary)) fail(out, `does not link to its primary feature page in its language (${primary})`);
    // The article only: the language picker's current entry is a self-link by design.
    const article = (html.match(/<article class="post"[\s\S]*<\/article>/) || [''])[0];
    if (article.includes(`href="/${blogDir(loc)}${post.slug}/"`)) fail(out, 'links to itself');
  }
}

// --- 20–23. SEO basics (2026-10-29/002) ------------------------------------
// Four things no browser shows and Search Console reports weeks later: two
// pages with one <title>, structured data that does not parse or points at the
// wrong URL, an app screenshot with no description, and a legal page wearing
// the home page's title (50+ pages did until 002).
const decodeHtml = (s) => s.replace(/<[^>]*>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' })[n])
  .replace(/\s+/g, ' ').trim();
const titleOf = (html) => decodeHtml((html.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]);
const headOf = (html) => html.split('</head>')[0];
const isNoindex = (html) => /<meta name="robots" content="noindex">/.test(headOf(html));

// --- 20. no two indexable pages of one locale share a <title> ---------------
// An exception needs its file path and a one-line reason here (expected: none).
// An entry whose page no longer shares its title fails too, so the list
// cannot quietly outlive its reason.
{
  const TITLE_DUPES_OK = {};
  const byTitle = new Map(); // `${lang}\n${title}` -> [rel path]
  for (const f of htmlFiles) {
    const html = read(f);
    if (isNoindex(html)) continue;
    const lang = (html.match(/<html lang="([^"]+)"/) || [])[1] || '(none)';
    const key = `${lang}\n${titleOf(html)}`;
    if (!byTitle.has(key)) byTitle.set(key, []);
    byTitle.get(key).push(rel(f));
  }
  const shared = new Set();
  for (const [key, files] of byTitle) {
    if (files.length < 2) continue;
    for (const f of files) shared.add(f);
    const open = files.filter((f) => !(f in TITLE_DUPES_OK));
    if (open.length) fail(open[0], `shares its <title> "${key.split('\n')[1]}" (${key.split('\n')[0]}) with ${files.filter((f) => f !== open[0]).join(', ')}`);
  }
  for (const f of Object.keys(TITLE_DUPES_OK)) {
    if (!shared.has(f)) fail(f, 'is in TITLE_DUPES_OK but shares its <title> with no page any more — remove the stale entry');
  }
}

// --- 21. JSON-LD ------------------------------------------------------------
// Every block parses and names @context and @type. Every help and feature page
// carries exactly one BreadcrumbList whose last item is the page's canonical;
// the root home page carries the one WebSite and the one Organization (Google
// reads the site name from the domain root only), and no other page a WebSite.
{
  const crumbPages = new Set([...helpOuts, ...helpEarlyOuts.keys(), ...FEATURE_PAGES.flatMap((f) => LOCALES.map((l) => featureOut(f.slug, l)))]);
  for (const f of htmlFiles) {
    const out = rel(f);
    const html = read(f);
    const blocks = [];
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      let obj;
      try { obj = JSON.parse(json); } catch (e) { fail(out, `has a JSON-LD block that does not parse: ${e.message}`); continue; }
      if (!obj['@context'] || !obj['@type']) fail(out, `has a JSON-LD block without @context or @type (${json.slice(0, 60)}…)`);
      blocks.push(obj);
    }
    const ofType = (t) => blocks.filter((b) => b['@type'] === t);
    const crumbs = ofType('BreadcrumbList');
    if (crumbPages.has(out)) {
      if (crumbs.length !== 1) { fail(out, `has ${crumbs.length} BreadcrumbList block(s), expected exactly 1`); }
      else {
        const items = crumbs[0].itemListElement || [];
        const last = items[items.length - 1];
        const canon = (html.match(/<link rel="canonical" href="([^"]+)">/) || [])[1];
        if (!last || last.item !== canon) fail(out, `the last breadcrumb is ${last ? last.item : '(none)'}, not the page's canonical ${canon || '(none)'}`);
        items.forEach((it, i) => {
          if (it.position !== i + 1 || !it.name || !/^https:\/\//.test(it.item || '')) fail(out, `breadcrumb ${i + 1} needs position ${i + 1}, a name and an absolute https URL`);
        });
        if (/data-feature-sheet[\s\S]*BreadcrumbList/.test(html.split('</article>')[0])) fail(out, 'has its BreadcrumbList inside [data-feature-sheet] — home.js would lift it into the home popup');
      }
    } else if (crumbs.length) fail(out, `has a BreadcrumbList, but is not a help or feature page`);
    if (out === 'index.html') {
      if (ofType('WebSite').length !== 1) fail(out, `has ${ofType('WebSite').length} WebSite block(s), expected exactly 1`);
      if (ofType('Organization').length !== 1) fail(out, `has ${ofType('Organization').length} Organization block(s), expected exactly 1`);
    } else if (ofType('WebSite').length) fail(out, 'has a WebSite block — only the root home page carries the site name');
  }
}

// --- 22. app screenshots are described --------------------------------------
// Every <img> with a src under /assets/img/shots/ has a non-empty alt (the
// home.alt.<shot> words), except the watch screens: they stay decorative.
{
  for (const f of htmlFiles) {
    const out = rel(f);
    for (const [tag] of read(f).matchAll(/<img\s[^>]*>/g)) {
      const src = (tag.match(/(?:^|\s)src="([^"]+)"/) || [])[1];
      if (!src || !src.startsWith('/assets/img/shots/') || /\/shot-watch-[^/]*$/.test(src.split('?')[0])) continue;
      const alt = (tag.match(/\salt="([^"]*)"/) || [])[1];
      if (!alt || !alt.trim()) fail(out, `screenshot ${src.split('?')[0]} has an empty alt`);
    }
  }
}

// --- 23. a legal page's <title> is its own heading ---------------------------
{
  for (const pg of PAGES.filter((p) => p.template === 'legal.html')) {
    const locs = pg.locales === 'all' ? LOCALES : pg.locales.filter((l) => LOCALES.includes(l));
    for (const loc of locs) {
      const out = pg.out(loc);
      const file = path.join(DIST, out);
      if (!fs.existsSync(file)) continue;          // section 1 already reported it
      const html = read(file);
      const h1 = decodeHtml((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
      const title = titleOf(html);
      if (!h1) fail(out, 'has no <h1>');
      else if (!title.startsWith(h1)) fail(out, `<title> "${title}" does not start with its own <h1> "${h1}"`);
    }
  }
}

// --- 24. the wall display guide (2026-11-12/001) ----------------------------
// One <section id> per device in wall/<loc>.json (the page is complete without
// JavaScript), no hreflang while it is English only, noindex and out of the
// sitemap exactly while WALL_GUIDE_PUBLIC is false, and unlinked while hidden;
// while public, linked from the header menu of every page (2026-11-21/001).
// Layout A (002): the hero's board.webp screenshot, and a "Done" tick per step
// plus a progress bar on every device except a "plain" one, which has neither.
// Its own wall.js and wall.css, on these pages only. The CSP allows no inline
// script, so no inline <script> body and no on…= handler.
{
  const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? read(path.join(DIST, 'sitemap.xml')) : '';
  for (const loc of WALL_LOCALES) {
    const out = wallOut(loc);
    const file = path.join(DIST, out);
    if (!fs.existsSync(file)) continue;      // section 1 already reported it
    const html = read(file);
    const src = `wall/${loc}.json`;
    const devices = JSON.parse(fs.readFileSync(path.join(ROOT, src), 'utf8')).devices;
    const ids = devices.map((d) => d.id);
    for (const d of devices) {
      const id = d.id;
      const n = html.split(`<section class="wall-dev" id="${id}"`).length - 1;
      if (n !== 1) fail(out, `has ${n} <section id="${id}">, expected exactly 1 (${src} device "${id}")`);
      if (!html.includes(`<a class="dev" href="#${id}">`)) fail(out, `the device list has no plain link <a href="#${id}">`);
      // A "plain": true device is information, not a setup: no ticks, no bar.
      const sec = (html.split(`<section class="wall-dev" id="${id}"`)[1] || '').split('<section class="wall-dev"')[0];
      const ticks = (sec.match(/data-k="/g) || []).length, bar = sec.includes('class="progress"');
      if (d.plain && (ticks || bar)) fail(out, `device "${id}" is plain in ${src} but has ${ticks} "Done" tick(s)${bar ? ' and a progress bar' : ''}`);
      if (!d.plain && (ticks !== d.jobs.length || !bar)) fail(out, `device "${id}" has ${ticks} "Done" tick(s) for ${d.jobs.length} steps${bar ? '' : ' and no progress bar'}`);
    }
    // The hero shows the screenshot of the wall board (002): a real, sized,
    // eagerly loaded <img> with the alt text from wall/<loc>.json.
    if (!fs.existsSync(path.join(ROOT, 'static/assets/img/wall/board.webp'))) fail('static/assets/img/wall/board.webp', 'is missing — the wall guide\'s hero shows it');
    const board = html.match(/<img src="\/assets\/img\/wall\/board\.webp\?v=[0-9a-f]{8}"[^>]*>/);
    if (!board) fail(out, 'has no <img src="/assets/img/wall/board.webp?v=…"> in the hero');
    else {
      if (!/ width="1600" height="900"/.test(board[0])) fail(out, 'the board.webp <img> is not width="1600" height="900"');
      if (!/ alt="[^"]+"/.test(board[0])) fail(out, 'the board.webp <img> has no alt text');
      if (/loading="lazy"/.test(board[0])) fail(out, 'the board.webp <img> is the hero and must not be lazy');
    }
    const sectionIds = [...html.matchAll(/<section\b[^>]*\sid="([^"]+)"/g)].map((m) => m[1]);
    if (sectionIds.length !== ids.length) fail(out, `has ${sectionIds.length} <section id>, ${src} has ${ids.length} devices (${sectionIds.join(', ')})`);
    // In the <head>, like the blog's check 4: the language picker's and the
    // nav's <a hreflang> links are on every page by design.
    if (WALL_LOCALES.length === 1) {
      const hreflangs = (headOf(html).match(/hreflang=/g) || []).length;
      if (hreflangs) fail(out, `<head> carries ${hreflangs} hreflang= declaration(s) — the guide is English only and outside every cluster`);
      if (/<link rel="alternate"[^>]*hreflang=/.test(html)) fail(out, 'carries a <link rel="alternate" … hreflang=> — an English-only guide must never join an hreflang cluster');
    }
    const inSitemap = sitemap.includes(`<loc>${BASE_URL}/${out.replace(/index\.html$/, '')}</loc>`);
    if (WALL_GUIDE_PUBLIC) {
      if (isNoindex(html)) fail(out, 'is noindex but WALL_GUIDE_PUBLIC is true');
      if (!inSitemap) fail('sitemap.xml', `has no /${out.replace(/index\.html$/, '')} but WALL_GUIDE_PUBLIC is true`);
    } else {
      if (!isNoindex(html)) fail(out, 'is indexable but WALL_GUIDE_PUBLIC is false — it must be noindex');
      if (inSitemap) fail('sitemap.xml', `lists /${out.replace(/index\.html$/, '')} but WALL_GUIDE_PUBLIC is false`);
    }
    if (!/<script src="\/assets\/wall\.[0-9a-f]{8}\.js" defer><\/script>/.test(html)) fail(out, 'does not load /assets/wall.<hash>.js with <script src defer>');
    if (!/<link rel="stylesheet" href="\/assets\/wall\.[0-9a-f]{8}\.css">/.test(html)) fail(out, 'does not load /assets/wall.<hash>.css');
    for (const [, body] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) {
      if (body.trim()) { fail(out, `has an inline <script> body (${body.trim().slice(0, 40)}…) — the CSP blocks it`); break; }
    }
    for (const [tag] of html.matchAll(/<[a-zA-Z][^>]*>/g)) {
      const on = tag.match(/\s(on[a-z]+)\s*=/i);
      if (on) fail(out, `has an ${on[1]}= attribute (${tag.slice(0, 50)}) — the CSP blocks inline handlers`);
    }
  }
  const wallOuts = new Set(WALL_OUTS);
  for (const f of htmlFiles) {
    const html = read(f);
    // Public (2026-11-21/001): every page with the header menu links to the
    // guide from it, the guide's own page included.
    if (WALL_GUIDE_PUBLIC) {
      const menu = html.match(/<nav class="links">([\s\S]*?)<\/nav>/);
      if (menu && !/<a class="nl" href="\/wall-display\/"/.test(menu[1])) fail(rel(f), 'its header menu has no <a class="nl" href="/wall-display/"> link while WALL_GUIDE_PUBLIC is true');
    }
    if (wallOuts.has(rel(f))) continue;
    if (/\/assets\/wall\.[0-9a-f]{8}\.(?:js|css)/.test(html)) fail(rel(f), 'loads wall.js or wall.css, which belong to /wall-display/ only');
    if (!WALL_GUIDE_PUBLIC && /href="(?:https:\/\/daili\.app)?\/(?:[a-z-]+\/)?wall-display\//i.test(html)) fail(rel(f), 'links to the wall display guide while WALL_GUIDE_PUBLIC is false — the guide stays hidden');
  }
}

if (errors.length) {
  console.error(`\n${errors.length} build error(s):`);
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`build OK · ${htmlFiles.length} pages · ${alternates.size} in hreflang clusters`);
