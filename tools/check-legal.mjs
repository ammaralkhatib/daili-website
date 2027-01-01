#!/usr/bin/env node
// Guards the legal bodies BEFORE they are built.
//
// Privacy and Terms exist in 23 languages. Exactly one of those — English — is
// binding; the other 22 are conveniences that a reader will nonetheless treat
// as the document. That asymmetry is the whole reason this file exists: a
// translation that has quietly lost a section, or still carries last month's
// date, does not look broken. It looks like a different policy.
//
// So this checks the one thing a human review cannot do reliably across 23
// languages at once — that every translation is STRUCTURALLY the English one —
// and leaves the prose to a native reader.
//
// Runs as the first link of `npm run build`, beside check-content.mjs, because
// it reads sources rather than dist/ and there is no point building 46 pages
// that are already wrong.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES, PAGES, BRAND_TRANSLITERATIONS, FORBIDDEN_STRINGS } from '../site.config.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const errors = [];
const fail = (file, msg) => errors.push(`${file.padEnd(34)} ${msg}`);

/** The two pages this file is about. Anything else in PAGES is not its business. */
const LEGAL_IDS = ['privacy', 'terms'];

/**
 * The authoritative languages. They are written, not translated, so they carry
 * no "this is a translation" note — and asserting that is as much the point as
 * asserting the other 21 do carry one.
 */
const AUTHORITATIVE = new Set(['en', 'de']);

/** The English page a translation must link to, per legal id. */
const BINDING_URL = { privacy: '/privacy.html', terms: '/terms.html' };

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const count = (s, re) => (s.match(re) || []).length;

/**
 * The date, as a machine can read it.
 *
 * The visible date is localised — "5 September 2026", "5. September 2026",
 * "2026年9月5日" — so comparing the printed strings across 23 languages is not
 * possible and building a month-name table for 23 languages would have to be
 * rewritten on every update. `<time datetime="2026-09-05">` inside the
 * `.updated` line is the one value that is identical everywhere, and it is
 * standard HTML rather than a convention invented here.
 */
const stamp = (s) => (s.match(/<p class="updated">[^]*?<time datetime="([^"]+)"/) || [])[1];

/**
 * Every `<h2` tag, with or without attributes. `/<h2>/g` alone would skip
 * `<h2 id="…">` — and a section with an anchor is still a section.
 */
const H2 = /<h2[\s>]/g;

/** The ids on the `<h2>` tags of a body, in order. */
const h2Ids = (s) => [...s.matchAll(/<h2\s[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);

/**
 * Google's OAuth verification of the Calendar scopes was granted on the strength
 * of the privacy policy's "Google user data" section: the reviewer is sent to
 * privacy.html#google-user-data and reads the sharing, protection and Limited Use
 * statements there. Losing any of these in the binding bodies re-opens the
 * verification, so their presence is asserted rather than trusted.
 */
const GOOGLE_OAUTH_MUST_CONTAIN = ['id="google-user-data"', 'id="data-protection"', 'api-services-user-data-policy', 'Limited Use'];
const GOOGLE_OAUTH_WHY = 'the Google OAuth verification depends on this section — see claude-prompts/2026-09-28/001';

/**
 * Daili Plus is sold in every locale, so every reader must find what they are
 * buying (terms) and who processes the purchase (privacy). The terms anchor is
 * an <h2> and is also caught by the id comparison below; the privacy anchor is
 * a <p> and is not, which is why both are asserted here by name.
 */
const PLUS_MUST_CONTAIN = { terms: ['id="plus"'], privacy: ['id="plus"', 'RevenueCat'] };
const PLUS_WHY = 'Daili Plus is sold in every locale — see claude-prompts/2026-10-01/001';

/**
 * Daili Plus can also be bought in the web app (app.daili.app), where Stripe
 * is the seller (merchant of record). Terms must name Stripe; privacy must
 * carry the web-purchase paragraph, which is a <p> and invisible to the <h2>
 * id comparison below.
 */
const WEB_PLUS_MUST_CONTAIN = { terms: ['Stripe'], privacy: ['id="web-plus"', 'Stripe'] };
const WEB_PLUS_WHY = 'Daili Plus bought on the web (Stripe as the seller) is in every locale — see claude-prompts/2026-12-03/002';

/**
 * Share reward (#571): the gift rules (Terms section 6, after "Founders") and
 * what the gift program stores (privacy, after the web-plus paragraph). The app's
 * "Rules for gifts" link opens terms#gift. Both anchors are on a <p>, invisible
 * to the <h2> id comparison below.
 */
const GIFT_MUST_CONTAIN = { terms: ['id="gift"'], privacy: ['id="gift"'] };
const GIFT_WHY = 'the share reward (gifts for sharing Daili) is in every locale — see claude-prompts/2026-12-07/001';

/**
 * Notes keep pictures, drawings and recordings — on the phone, or in Daili
 * cloud at Hetzner — and can be spoken, summarised and given link previews.
 * Every reader must find where those files go and who stores them. All three
 * anchors are on <p> tags, so the <h2> id comparison below cannot see them.
 */
const NOTES_MUST_CONTAIN = { terms: [], privacy: ['id="notes-files"', 'id="voice"', 'id="link-previews"', 'Hetzner'] };
const NOTES_WHY = 'note files, voice and link previews are in every locale — see claude-prompts/2026-10-05/001';

/**
 * App 1.10.0 sends a rounded place to Apple Weather (MET Norway as fallback),
 * can keep a rough place for the daily summary, stores Budget on our server and
 * keeps Cycle on the phone — and Cycle is not a medical device. A reader in any
 * language must find all of it. Every anchor is on a <p>, invisible to the <h2>
 * id comparison below.
 */
const V110_MUST_CONTAIN = {
  terms: ['id="cycle"'],
  privacy: ['id="weather"', 'id="weather-summary"', 'id="budget"', 'id="cycle"', 'MET Norway', 'Apple'],
};
const V110_WHY = 'weather, Budget and Cycle (app 1.10.0) are in every locale — see claude-prompts/2026-10-12/002';

/**
 * App 1.11.0: the server counts active days per person and source, and the web
 * app looks up weather places with Apple Maps through our server. Both anchors
 * are on <p> tags, invisible to the <h2> id comparison below.
 */
const V111_MUST_CONTAIN = { terms: [], privacy: ['id="activity"', 'id="web-places"', 'Apple Maps'] };
const V111_WHY = 'the daily activity count and web place search (app 1.11.0) are in every locale — see claude-prompts/2026-10-16/001';

/**
 * The server counts sign-ups and sign-ins that work or fail, and the app and
 * the web app report a failed Google or Apple window (app 1.22.0). The anchor
 * is on a <p>, invisible to the <h2> id comparison below.
 */
const SIGN_IN_MUST_CONTAIN = { terms: [], privacy: ['id="sign-in-counts"'] };
const SIGN_IN_WHY = 'the sign-in counts (app 1.22.0, chat 306) are in every locale';

/**
 * AI apps connected over MCP (api.daili.app/mcp): what they can read and add,
 * what never reaches them, what we store — and, for Google's reviewer, that
 * Google Calendar data never reaches them. Both anchors are on <p> tags,
 * invisible to the <h2> id comparison below.
 */
const MCP_MUST_CONTAIN = { terms: [], privacy: ['id="ai-apps"', 'id="google-ai-apps"'] };
const MCP_WHY = 'AI apps you connect (MCP) are in every locale — see claude-prompts/2026-10-22/002';

/**
 * Connector v1.1 (api 2026-12-09/006): a connected AI app can now change or
 * delete single events, to-dos and shopping items. The binding English and the
 * authoritative German <p id="ai-apps"> must say so — before, they said it
 * cannot change or delete anything. Checked inside that paragraph only, per
 * locale (the other translations follow the English, the date check holds them).
 */
const MCP_CHANGE_DELETE_MUST_CONTAIN = {
  terms: {},
  privacy: { en: ['change or delete single'], de: ['Einkaufsartikel ändern oder löschen'] },
};
const MCP_CHANGE_DELETE_WHY = 'AI apps can change or delete single events, to-dos and shopping items since connector v1.1 — see claude-prompts/2026-12-09/004';

/**
 * App 1.12.0: the AI avatar sends a selfie or picked looks to Gemini, and a
 * budget can have guests and an opt-in read-only link for them. Both anchors
 * are on <p> tags, invisible to the <h2> id comparison below.
 */
const V112_MUST_CONTAIN = { terms: [], privacy: ['id="avatar-ai"', 'id="budget-guests"'] };
const V112_WHY = 'the AI avatar and budget guests + guest link (app 1.12.0) are in every locale — see claude-prompts/2026-10-23/001';

/**
 * App 1.13.0: "Copy to Daili" turns a phone-calendar or linked-calendar event
 * into a normal Daili event (on our server, seen by the family and by connected
 * AI apps), and the app strips location data from every photo before upload.
 * Both anchors are on <p> tags, invisible to the <h2> id comparison below.
 */
const V113_MUST_CONTAIN = { terms: [], privacy: ['id="copy-to-daili"', 'id="photo-location"'] };
const V113_WHY = 'Copy to Daili and photo location data (app 1.13.0) are in every locale — see claude-prompts/2026-10-27/001';

/**
 * App 1.14.0: a tablet can become a family wall screen (app.daili.app/board).
 * What it stores, what it never shows and how it ends must be readable in
 * every language. The anchor is on a <p>, invisible to the <h2> id comparison
 * below.
 */
const V114_MUST_CONTAIN = { terms: [], privacy: ['id="wall-screens"'] };
const V114_WHY = 'family wall screens (app 1.14.0) are in every locale — see claude-prompts/2026-10-29/003';

/**
 * App 1.15.0: the opt-in "Help improve Daili" (usage counts + Crashlytics crash
 * reports), the one-question surveys and the Tips & suggestions notifications.
 * Every anchor is on a <p>, invisible to the <h2> id comparison below.
 */
const V115_MUST_CONTAIN = { terms: [], privacy: ['id="help-improve"', 'id="surveys"', 'id="tips"'] };
const V115_WHY = 'Help improve Daili, surveys and tips (app 1.15.0) are in every locale — see claude-prompts/2026-11-05/003';

/**
 * App 1.16.0: rewards (habit stars), stock lists, meal wishes, recipes from
 * Instagram links, offline lists + notes and read aloud. Every anchor is on a
 * <p>, invisible to the <h2> id comparison below.
 */
const V116_MUST_CONTAIN = {
  terms: [],
  privacy: ['id="rewards"', 'id="stock-lists"', 'id="meal-wishes"', 'id="instagram-recipes"', 'id="offline"', 'id="read-aloud"'],
};
const V116_WHY = 'rewards, stock lists, meal wishes, Instagram recipes, offline lists + notes and read aloud (app 1.16.0) are in every locale — see claude-prompts/2026-11-10/002';

/**
 * App 1.16.2: the shopping paragraph, recipe notes and the wall-screen
 * numbers. Every anchor is on a <p>, invisible to the <h2> id comparison
 * below.
 */
const V1162_MUST_CONTAIN = {
  terms: [],
  privacy: ['id="shopping"', 'id="recipe-notes"', 'id="wall-screen-stats"'],
};
const V1162_WHY = 'shopping, recipe notes and wall-screen numbers (app 1.16.2) are in every locale — see claude-prompts/2026-11-12/006';

/**
 * Two-way sync: Google's optional `calendar.events` (edit) permission in
 * section 5 — Google's reviewers read this paragraph before they approve the
 * permission — and Outlook's optional `Calendars.ReadWrite` in section 4,
 * right after "Edit in Daili". Apple Calendar (iCloud) — the app-specific
 * password Daili keeps — right after Outlook's paragraph. The anchors are on a
 * <p>, invisible to the <h2> id comparison below.
 */
const TWO_WAY_MUST_CONTAIN = { terms: [], privacy: ['id="google-two-way"', 'id="outlook-two-way"', 'id="icloud-calendar"'] };
const TWO_WAY_WHY = 'two-way sync (Google calendar.events, Outlook Calendars.ReadWrite) and Apple Calendar (iCloud, the app-specific password) are in every locale — see claude-prompts/2026-11-15/001, 2026-11-24/001 and 2026-11-26/005';

/**
 * Focus and Move: their videos and music load from our public Hetzner
 * storage. The anchor is on a <p>, invisible to the <h2> id comparison below.
 */
/**
 * Recipes from TikTok: the phone reads a public TikTok post (its text and
 * cover picture link), the twin of "Recipes from Instagram". It must be live
 * before the app version that reads TikTok. The anchor is on a <p>, invisible
 * to the <h2> id comparison below.
 */
const TIKTOK_MUST_CONTAIN = { terms: [], privacy: ['id="tiktok-recipes"'] };
const TIKTOK_WHY = 'recipes from TikTok (the phone reads the post, the twin of Instagram recipes) are in every locale — see claude-prompts/2026-11-29/001';

/**
 * Contacts (#385, app 1.19.0): the family address book keeps names, phone
 * numbers and addresses of third persons on our server. It must be in every
 * locale before any user can save one. The anchor is on a <p>, invisible to
 * the <h2> id comparison below.
 */
const CONTACTS_MUST_CONTAIN = { terms: [], privacy: ['id="contacts-you-save"'] };
const CONTACTS_WHY = 'contacts you save (the family address book, third persons\' names, numbers and addresses on our server) are in every locale — see claude-prompts/2026-11-26/003';

/**
 * Customer cards (#747, app 1.19.0): the shop name, card number and an
 * optional photo of the card are stored on our server. It must be in every
 * locale before any user can save a card. The anchor is on a <p>, invisible
 * to the <h2> id comparison below.
 */
const CUSTOMER_CARDS_MUST_CONTAIN = { terms: [], privacy: ['id="customer-cards"'] };
const CUSTOMER_CARDS_WHY = 'customer cards (shop name, card number and a photo of the card on our server) are in every locale — see claude-prompts/2026-12-08/001';

/**
 * Nutrition (#63, #400): a scan sends one food photo or typed words to Claude
 * at Amazon Web Services in the EU (health data, explicit consent). It must
 * be in every locale before the app version that switches Nutrition on. The
 * paragraph must name the AI's host and the product database. The anchor is
 * on a <p>, invisible to the <h2> id comparison below.
 */
const NUTRITION_MUST_CONTAIN = { terms: [], privacy: ['Amazon Web Services', 'Claude', 'Open Food Facts', '180', '<br>'] };
const NUTRITION_WHY = 'Nutrition (food diary on the phone, AI scan at Amazon Web Services in the EU) is in every locale — see the lane notes nutrition-papers';

/**
 * Stock lists 2 (#611): places, best-before dates and barcodes are stored on
 * our server, and a scan sends the code to our server, which asks Open Food
 * Facts for the product name. The stock paragraph (<p id="stock-lists">) must
 * name Open Food Facts in every locale before any user can scan — the check
 * reads that paragraph only, not the whole page.
 */
const STOCK_SCAN_MUST_CONTAIN = { terms: [], privacy: ['Open Food Facts'] };
const STOCK_SCAN_WHY = 'stock lists 2 (places, best-before dates, barcodes; the code goes to Open Food Facts through our server) are in every locale — see claude-prompts/2026-12-09/001';

const FOCUS_MOVE_MUST_CONTAIN = { terms: [], privacy: ['id="focus-move-media"'] };
const FOCUS_MOVE_WHY = 'Focus and Move videos and music from our Hetzner storage are in every locale — see claude-prompts/2026-11-22/001';

/**
 * Habits buddy clips (app 1.18.0, #422): the list `habits.json` and a buddy's
 * clips load from the same Hetzner storage as Focus and Move. The anchor is a
 * <span> that must sit INSIDE the <p id="focus-move-media"> paragraph.
 */
const HABITS_CLIPS_PARAGRAPH = 'id="focus-move-media"';
const HABITS_CLIPS_MUST_CONTAIN = { terms: [], privacy: ['<span id="habits-buddy-clips">'] };
const HABITS_CLIPS_WHY = 'the Habits buddy clips from our Hetzner storage are named in the Focus and Move paragraph in every locale — see claude-prompts/2026-11-29/003';

/**
 * Wall screen buddy clips (#508 phase 4): the web app's board (app.daili.app/board,
 * Habits tab) loads the same `habits.json` and clips from Hetzner. The anchor is a
 * <span> that must sit INSIDE the <p id="focus-move-media"> paragraph.
 */
const WALL_CLIPS_MUST_CONTAIN = { terms: [], privacy: ['<span id="wall-buddy-clips">'] };
const WALL_CLIPS_WHY = 'the wall screen of the web app loads the Habits buddy clips from our Hetzner storage too, named in the Focus and Move paragraph in every locale — see claude-prompts/2026-11-30/002';

/**
 * Wall screen Focus videos (#508 phase 5): the board's Focus tab loads the Focus
 * list `manifest.json` and the picked buddy's two videos from Hetzner, and keeps
 * the buddy pick, the timer numbers and a started timer in local storage. The
 * anchor is a <span> that must sit INSIDE the <p id="focus-move-media"> paragraph.
 */
const WALL_FOCUS_MUST_CONTAIN = { terms: [], privacy: ['<span id="wall-focus-videos">'] };
const WALL_FOCUS_WHY = 'the wall screen\'s Focus tab loads the Focus buddy videos from our Hetzner storage too, named in the Focus and Move paragraph in every locale — see claude-prompts/2026-12-01/001';

/**
 * Wall screen Exercise (#508 phase 6): the board's Exercise part loads the Move
 * list `workout.json`, the opened routine's sloth videos, a "Show me how" demo
 * and the routine's music from Hetzner, speaks with a local browser voice only,
 * and keeps the level per routine in local storage. The anchor is a <span> that
 * must sit INSIDE the <p id="focus-move-media"> paragraph.
 */
const WALL_EXERCISE_MUST_CONTAIN = { terms: [], privacy: ['<span id="wall-exercise-media">'] };
const WALL_EXERCISE_WHY = 'the wall screen\'s Exercise part loads the Move videos and music from our Hetzner storage too, named in the Focus and Move paragraph in every locale — see claude-prompts/2026-12-01/002';

/**
 * Deleting the account: the optional "why are you leaving?" answers and the
 * "May we email you once when this gets better?" yes that outlives the account. The
 * anchor is on a <p>, invisible to the <h2> id comparison below.
 */
const LEAVING_MUST_CONTAIN = { terms: [], privacy: ['id="leaving"', 'href="#leaving"'] };
const LEAVING_WHY = 'the "why are you leaving?" answers and the "email me once" yes are in every locale — see claude-prompts/2026-11-22/002';

/**
 * Vault sharing (#283 #379): a shared Documents folder or Photos album sends
 * its files, locked, through our Hetzner storage for at most 30 days. The
 * paragraph must be in every locale. The anchor is on a <p>, invisible to the
 * <h2> id comparison below.
 */
const VAULT_SHARING_MUST_CONTAIN = { terms: [], privacy: ['id="vault-sharing"'] };
const VAULT_SHARING_WHY = 'shared folders and albums (locked files through our Hetzner storage, at most 30 days) are in every locale — see claude-prompts/2026-12-06/001';

/**
 * The chat (#824 #663): end-to-end locked messages and photos that stay on
 * our server until deleted, what the server can read, the report copy (the
 * one way Daili sees chat text, 90 days). The privacy paragraph and the
 * terms' chat rules must be in every locale. The anchor is on a <p>,
 * invisible to the <h2> id comparison below.
 */
const CHAT_MUST_CONTAIN = { terms: ['id="chat"'], privacy: ['id="chat"'] };
const CHAT_WHY = 'the chat (locked on the phone, what our server sees, reports, kept until deleted) is in every locale — see claude-prompts/2026-12-10/001';

/**
 * Voice commands (#642, app 1.19.0): the spoken sentence goes as text to our
 * server and Gemini with names and ids only, no audio reaches Daili, the
 * command record is deleted after one to two days, 5 / 50 a day, adults only.
 * The paragraph must be in every privacy locale before the store submit.
 */
const VOICE_COMMANDS_MUST_CONTAIN = { terms: [], privacy: ['id="voice-commands"'] };
const VOICE_COMMANDS_WHY = 'voice commands (the sentence as text to Gemini, what is stored and for how long) are in every locale — see claude-prompts/2026-12-10/003';

/**
 * App 1.20.0: location sharing, photos and documents on events (Plus), voice
 * messages + files + group photos in the chat, sharing a cycle with a partner
 * (health data, explicit consent). Each says what our server can and cannot
 * read and must be in every privacy locale before the store submit.
 */
const V120_MUST_CONTAIN = {
  terms: [],
  privacy: ['id="family-location"', 'id="event-files"', 'id="chat-files"', 'id="cycle-partner"', 'href="#cycle-partner"'],
};
const V120_WHY = 'the 1.20.0 parts (location, event files, chat voice + files, cycle partner) are in every locale — lane release-1-20-privacy';

/**
 * The old vault sentence said every vault file stays on the phone and is
 * never uploaded. Since vault sharing is live that is false for a shared
 * folder or album, so the old wording must not come back (English and the
 * binding German).
 */
const VAULT_OLD_SENTENCE = {
  en: 'They are never uploaded to our servers',
  de: 'Sie werden nie auf unsere Server hochgeladen',
};
const VAULT_OLD_WHY = 'the old vault sentence is false since shared folders and albums are live; say "unless you share a folder or album" — see claude-prompts/2026-12-06/001';

/**
 * 1.15.0 renamed "Copy to Daili" to "Edit in Daili". The old label may appear
 * exactly once, in the sentence about copies made with the EARLIER button
 * (the history phrase below); anywhere else it is a stale label.
 */
const OLD_COPY_LABELS = ['Copy to Daili', 'In Daili kopieren'];
const OLD_COPY_HISTORY = ['the earlier "Copy to Daili"', 'dem früheren „In Daili kopieren“'];

for (const id of LEGAL_IDS) {
  const pg = PAGES.find((p) => p.id === id);
  if (!pg) { fail('site.config.mjs', `no PAGES entry with id '${id}'`); continue; }
  if (pg.locales !== 'all') {
    fail('site.config.mjs', `PAGES '${id}' is not locales:'all' — the legal pages ship in every locale`);
  }

  // English first: it is the yardstick every other locale is measured against,
  // so if it is missing there is nothing to measure and the loop below would
  // report 22 meaningless failures instead of the one real one.
  const enFile = `legal/${pg.body.en}`;
  if (!fs.existsSync(path.join(ROOT, enFile))) { fail(enFile, 'the binding English body does not exist'); continue; }
  const enSrc = read(enFile);
  const wantH2 = count(enSrc, H2);
  const wantIds = h2Ids(enSrc);
  const wantStamp = stamp(enSrc);
  if (!wantStamp) fail(enFile, 'the .updated line has no <time datetime="…"> — nothing to compare the translations against');

  for (const loc of LOCALES) {
    const rel = `legal/${pg.body[loc]}`;
    if (!fs.existsSync(path.join(ROOT, rel))) { fail(rel, `body for locale '${loc}' does not exist`); continue; }
    const src = read(rel);

    const h2 = count(src, H2);
    if (h2 !== wantH2) fail(rel, `has ${h2} <h2> sections, English has ${wantH2} — the translation is not the same document`);

    // An anchor that works in English but 404s to the top of the page in
    // Japanese is a broken link the English reviewer will never see.
    const ids = new Set(h2Ids(src));
    for (const want of wantIds) {
      if (!ids.has(want)) fail(rel, `has no <h2 id="${want}"> — English does, and ${BINDING_URL[id]}#${want} must work in every language`);
    }

    if (id === 'privacy' && AUTHORITATIVE.has(loc)) {
      for (const must of GOOGLE_OAUTH_MUST_CONTAIN) {
        if (!src.includes(must)) fail(rel, `does not contain ${must} — ${GOOGLE_OAUTH_WHY}`);
      }
    }

    for (const must of PLUS_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${PLUS_WHY}`);
    }

    for (const must of WEB_PLUS_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${WEB_PLUS_WHY}`);
    }

    for (const must of GIFT_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${GIFT_WHY}`);
    }

    for (const must of NOTES_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${NOTES_WHY}`);
    }

    for (const must of V110_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V110_WHY}`);
    }

    for (const must of SIGN_IN_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${SIGN_IN_WHY}`);
    }
    for (const must of V111_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V111_WHY}`);
    }

    for (const must of MCP_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${MCP_WHY}`);
    }

    for (const must of MCP_CHANGE_DELETE_MUST_CONTAIN[id][loc] || []) {
      const aiApps = src.match(/<p id="ai-apps">[\s\S]*?<\/p>/);
      if (!aiApps || !aiApps[0].includes(must)) fail(rel, `its <p id="ai-apps"> does not contain ${must} — ${MCP_CHANGE_DELETE_WHY}`);
    }

    for (const must of V112_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V112_WHY}`);
    }

    for (const must of V120_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V120_WHY}`);
    }

    for (const must of V113_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V113_WHY}`);
    }

    for (const must of V114_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V114_WHY}`);
    }

    for (const must of V115_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V115_WHY}`);
    }

    for (const must of V116_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V116_WHY}`);
    }

    for (const must of V1162_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${V1162_WHY}`);
    }

    for (const must of TWO_WAY_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${TWO_WAY_WHY}`);
    }

    for (const must of TIKTOK_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${TIKTOK_WHY}`);
    }

    for (const must of CONTACTS_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${CONTACTS_WHY}`);
    }

    for (const must of CUSTOMER_CARDS_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${CUSTOMER_CARDS_WHY}`);
    }

    for (const must of NUTRITION_MUST_CONTAIN[id]) {
      const nutrition = src.match(/<p id="nutrition">[\s\S]*?<\/p>/);
      if (!nutrition || !nutrition[0].includes(must)) fail(rel, `its <p id="nutrition"> does not contain ${must} — ${NUTRITION_WHY}`);
    }

    for (const must of STOCK_SCAN_MUST_CONTAIN[id]) {
      const stock = src.match(/<p id="stock-lists">[\s\S]*?<\/p>/);
      if (!stock || !stock[0].includes(must)) fail(rel, `its <p id="stock-lists"> does not contain ${must} — ${STOCK_SCAN_WHY}`);
    }

    for (const must of FOCUS_MOVE_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${FOCUS_MOVE_WHY}`);
    }

    if (HABITS_CLIPS_MUST_CONTAIN[id].length) {
      const start = src.indexOf(`<p ${HABITS_CLIPS_PARAGRAPH}>`);
      const end = start === -1 ? -1 : src.indexOf('</p>', start);
      const paragraph = end === -1 ? '' : src.slice(start, end);
      for (const must of HABITS_CLIPS_MUST_CONTAIN[id]) {
        if (!paragraph.includes(must)) fail(rel, `does not contain ${must} inside <p ${HABITS_CLIPS_PARAGRAPH}> — ${HABITS_CLIPS_WHY}`);
      }
    }

    if (WALL_CLIPS_MUST_CONTAIN[id].length) {
      const start = src.indexOf(`<p ${HABITS_CLIPS_PARAGRAPH}>`);
      const end = start === -1 ? -1 : src.indexOf('</p>', start);
      const paragraph = end === -1 ? '' : src.slice(start, end);
      for (const must of WALL_CLIPS_MUST_CONTAIN[id]) {
        if (!paragraph.includes(must)) fail(rel, `does not contain ${must} inside <p ${HABITS_CLIPS_PARAGRAPH}> — ${WALL_CLIPS_WHY}`);
      }
    }

    if (WALL_FOCUS_MUST_CONTAIN[id].length) {
      const start = src.indexOf(`<p ${HABITS_CLIPS_PARAGRAPH}>`);
      const end = start === -1 ? -1 : src.indexOf('</p>', start);
      const paragraph = end === -1 ? '' : src.slice(start, end);
      for (const must of WALL_FOCUS_MUST_CONTAIN[id]) {
        if (!paragraph.includes(must)) fail(rel, `does not contain ${must} inside <p ${HABITS_CLIPS_PARAGRAPH}> — ${WALL_FOCUS_WHY}`);
      }
    }

    if (WALL_EXERCISE_MUST_CONTAIN[id].length) {
      const start = src.indexOf(`<p ${HABITS_CLIPS_PARAGRAPH}>`);
      const end = start === -1 ? -1 : src.indexOf('</p>', start);
      const paragraph = end === -1 ? '' : src.slice(start, end);
      for (const must of WALL_EXERCISE_MUST_CONTAIN[id]) {
        if (!paragraph.includes(must)) fail(rel, `does not contain ${must} inside <p ${HABITS_CLIPS_PARAGRAPH}> — ${WALL_EXERCISE_WHY}`);
      }
    }

    for (const must of LEAVING_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${LEAVING_WHY}`);
    }

    for (const must of VAULT_SHARING_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${VAULT_SHARING_WHY}`);
    }

    for (const must of CHAT_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${CHAT_WHY}`);
    }

    for (const must of VOICE_COMMANDS_MUST_CONTAIN[id]) {
      if (!src.includes(must)) fail(rel, `does not contain ${must} — ${VOICE_COMMANDS_WHY}`);
    }

    if (id === 'privacy' && VAULT_OLD_SENTENCE[loc] && src.includes(VAULT_OLD_SENTENCE[loc])) {
      fail(rel, `still says "${VAULT_OLD_SENTENCE[loc]}" — ${VAULT_OLD_WHY}`);
    }

    if (id === 'privacy') {
      const current = OLD_COPY_HISTORY.reduce((t, h) => t.split(h).join(''), src);
      for (const old of OLD_COPY_LABELS) {
        if (current.includes(old)) fail(rel, `still says "${old}" — the button is "Edit in Daili" / „In Daili bearbeiten“ since app 1.15.0 (claude-prompts/2026-11-05/003)`);
      }
    }

    if (!src.includes('support@daili.app')) fail(rel, 'does not contain support@daili.app — the one address a reader needs');

    const got = stamp(src);
    if (!got) fail(rel, 'the .updated line has no <time datetime="…">');
    else if (wantStamp && got !== wantStamp) fail(rel, `is dated ${got} but English is dated ${wantStamp} — a stale translation reads as a different policy`);

    if (AUTHORITATIVE.has(loc)) {
      if (src.includes('class="translated"')) fail(rel, `locale '${loc}' is an authoritative version and must not carry a translation note`);
    } else {
      if (!src.includes('class="translated"')) fail(rel, 'has no <p class="translated"> note — a translation must say the English version binds');
      if (!src.includes(`href="${BINDING_URL[id]}"`)) fail(rel, `does not link to ${BINDING_URL[id]} — the note has to reach the binding version`);
    }

    for (const bad of FORBIDDEN_STRINGS) {
      if (src.includes(bad)) fail(rel, `contains forbidden string "${bad}"`);
    }
    for (const tl of BRAND_TRANSLITERATIONS) {
      if (src.includes(tl)) fail(rel, `contains transliterated brand "${tl}" — write "Daili" in Latin letters`);
    }
  }
}

if (errors.length) {
  console.error(`\n${errors.length} legal error(s):`);
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`legal OK · ${LEGAL_IDS.length} document(s) × ${LOCALES.length} locale(s)`);
