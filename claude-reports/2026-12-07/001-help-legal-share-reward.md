# 001 — Share reward: Help "Share Daili, get Plus" + Terms + Privacy (#571)

**Result:** done · **Commit:** `f5a8c6d0` docs(help,legal): Share Daili, get Plus + Terms and Privacy gift lines (#571). 83 files, pushed to origin/main (`750e1712..f5a8c6d0`). This report follows in its own `docs(report)` commit. **Not deployed:** `./deploy.sh` was not run.
**Step 0:** three planning docs were pending (`claude-prompts/2026-12-07/004-…`, `005-…`, `WEBSITE-TEXTS-2026-12-07-PLAN.md`). Committed as `750e1712` docs(plan): sync planning docs and pushed (no commits were held). `static/assets/img/photos/` (old untracked pictures) stayed out of every commit.
**Sub-agents:** 9 translators, all model `opus` (= claude-opus-5-5), 3 locales each. All 9 finished before the commit. Each ran a per-locale checker (`/tmp/gift/check-loc.mjs`: block parity, caps, placement, numbers, glued sentences, the repo guards filtered to its locale). I then re-ran it on all 28 locales on disk myself: all OK.
**CHANGELOG:** this repo has none, so no line.

## Open items for the owner

1. **Deploy** with `./deploy.sh` when you like. The Terms and Privacy lines may go live before 1.19.0 because they only describe the program. The help article stays hidden on the pages until `LIVE_APP_VERSION` is 1.19.0, whatever you deploy.
2. **"Gift card" can read as "gift voucher".** Step 1 says "tap the gift card at the top" (the RESULT's name for the Settings card). The da/nb/fi/sv translators flagged that their word (gavekort, presentkort, lahjakortti) usually means a voucher, and English has the same risk. If you want, a later prompt can change it to "the card at the top" or name the card's title.

## Files changed (83)

| Kind | Files |
|---|---|
| New help article `help/<loc>/account/share-gift.md` | 25 (en + 24 translations) |
| `help/en/account/plus.md`: `account-share-gift` added to `related` | 1 |
| Terms (`terms.<loc>.html` × 27 + `nutzungsbedingungen.de.html`) | 28 |
| Privacy (`privacy.<loc>.html` × 27 + `datenschutz.de.html`) | 28 |
| `tools/check-legal.mjs`: `GIFT_MUST_CONTAIN` + `GIFT_WHY`, checked like `WEB_PLUS_MUST_CONTAIN` | 1 |

- **Dates:** every legal page now says "last updated" 7 December 2026 (`<time datetime="2026-12-07">`), each in its own style. Terms were dated 3 December and Privacy 6 December. I changed only the day number inside the `<time>` element.
- **`related` only in English:** a translation may not carry `related` (it comes from English), so one change to `help/en/account/plus.md` covers all 25 languages. While the new article is hidden, the Plus page shows no link to it (checked in `dist/help/account/plus/index.html`). The app's json carries the link.
- **`help/routes-allowlist.json`:** not needed. `/settings/share` is in the app's `route_names.dart`, and the new article covers it.

## The English Terms paragraph (section 6, after "Founders", `<p id="gift">`)

**Gifts for sharing Daili.** In the app you can share your own gift link or code. A gift counts when a friend starts a new family with it — by typing the code when creating the family in the app, or on the share page within 7 days of creating it — and then uses Daili on 3 different days within 14 days. Then the friend's new family gets 1 month (30 days) of Daili Plus, and your family gets 1 month of Daili Plus, or 50 extra AI actions if it already has Plus (paid or as a Founder family). The 50 extra AI actions stay until they are used. Gift months add up: each new one starts when the previous one ends. Joining your own family, or a second family you made yourself, never counts, and the friend's Daili account must be new. Your family can get at most 12 gifts in any 12 months; friends still get their month after that. The friend's month may not be offered at all times; the share page in the app shows what you get. A family on a gift month can still buy Daili Plus at any time: the purchase starts at once, and the gift days are not moved. Gifts have no money value, cannot be exchanged and are never paid out in cash. We may change or end the gift program at any time; gifts already given stay. If we see abuse, for example fake accounts or families made only to get a gift, there is no gift, and we may remove a gift already given. We never give a gift for a rating or a review.

## The English Privacy paragraph (directly after `id="web-plus"`, `<p id="gift">`)

**Gifts for sharing Daili (optional).** When you share Daili with your gift link or code (see "Gifts for sharing Daili" in our Terms of Use), we store your share code, which new family used which code, the dates (for example when the code was used and when the gift counted), and the state of each gift: waiting, counted or did not count. To check whether the friend used Daili on 3 different days within 14 days, we use the day-of-use lines we already keep (see "How often you use Daili" above) — there is no new tracking. The family that shared sees the first name (the first word of the name in Daili) of the friend whose new family used the code, and the state of the gift; the friend's family sees the first name of the person who shared on the gift screen. The public gift page (app.daili.app/gift/…) names nobody. Your share code and the gift records about you are deleted with your account; a family keeps a gift it already got. Legal basis: providing the service you asked for (performance of the contract with you, Art. 6(1)(b) GDPR).

**Where I went a little beyond the prompt's words (all from the plan's wire contract, not invented):**
- The prompt says "the sharer sees" and "the friend sees". The plan makes the list per family (P7) and shows the reward screen to every adult member (P8, W4 `unseen.other_first_name`). So the text says "the family that shared" and "the friend's family".
- "First name" is explained as "the first word of the name in Daili" (W4: `first_name` = first word of `display_name`).

## The English help article (`help/en/account/share-gift.md`, 150 words, the cap)

Front matter: `id: account-share-gift` · `topic: account` · title "Share Daili, get Plus" · `routes` and `tryIt` `/settings/share` · `since: 1.19.0` · `updated: 2026-12-07` · `mediaPending: share page shot after the 1.19.0 release` · `order: 11` (Plus is 10) · `related: account-plus` · keywords: gift, gift code, invite friends, recommend, referral, share link, reward, bonus, ai actions, extra month.

> When a friend's new family counts, it gets 1 month of Daili Plus, and so does yours. Already have Plus (or Founder)? Your family gets +50 AI actions instead, kept until used.
>
> 1. Open **Settings** and tap the gift card at the top.
> 2. Tap **Share link** and send it to a friend.
> 3. Your friend starts a new family with your code.
> 4. Once they use Daili on 3 different days within 14 days, you both get the gift.
>
> Got a gift code? Type it when you start your family, or on the share page in the first 7 days.
>
> Joining your family, or a second family of your own, never counts. Your family gets at most 12 gifts in 12 months; friends still get their month.
>
> Note: The friend's month isn't always offered; the share page shows what you get. Full rules: **Rules for gifts** on the share page (the Terms of Use).

- **No real link to the Terms anchor.** Help bodies cannot contain links (`help-lib.mjs`: "links are not allowed"). Instead the note names the app's **Rules for gifts** button, which the app points at `terms#gift`.
- **Bold button words** in every language are the app's own ARB strings (`shareLinkButton`, `shareRules`).
- **Translations:** informal register, "Daili Plus" untranslated, no "free" or "trial" words, only the allowed keys plus `translatedFrom: 2026-12-07`. Character counts: ja 495/600, ko 498/600, th 841/900.
- **Wording rules:** no "free", "free trial" or rating/review as a way to earn, in any of the three texts. The Terms only say gifts are never given for a rating or review, as the rules ask.

## Checks (all in the foreground)

- **`npm run build`:** green on the first try. check-content, check-reviews, check-legal (now with `GIFT_MUST_CONTAIN`), check-help ("help OK · 139 article(s) · 25 locales · 113 app routes checked"), test-check-help, test-blog-i18n, build ("4132 pages"), check-build, detector, help search (48 OK).
- **`npm test`:** green. detector 32, test-check-help 99, help search 48, blog-i18n 48.
- **`npm run check:help`:** lists the new article under "waiting for a picture": `account-share-gift — share page shot after the 1.19.0 release`.
- **Hidden on the pages:** `since: 1.19.0` is newer than `LIVE_APP_VERSION` 1.18.0. So there is no `dist/help/account/share-gift/` page and no link from the Plus page. The article is in `dist/help/en.json`, `dist/help/de.json` and the other locale files, which is what the app reads.
- **Per-locale checker:** all 28 locales OK.
  - I widened its "legal basis" test 4 times, for the short forms the pages already use: cs/sk `čl.`, tr `md.`, bg `чл.`, zh-Hant `條`.
  - The texts were right each time; the translators kept each page's own form instead of bending it to the checker.
- **Every inserted legal paragraph is on its own line:** in each of the 56 files there is exactly one `<p id="gift">…</p>` line. The German pages (binding) were read in full.

## Translator notes worth a native read (short)

- **de:** "share page" is "Teilen-Seite"; "share code" is "Geschenkcode", to match the app's "Geschenkcode bekommen?"; legal texts say "befreundete Person" to stay gender-neutral.
- **nl:** "cannot be exchanged" is "kunnen niet worden ingewisseld voor iets anders", to avoid a clash with the app's **Inwisselen** ("Use").
- **nb:** the help article says "KI-handlinger" (like the app); the Terms keep the page's "AI-handlinger".
- **fi:** in the Terms, "rating" is "arvio" and "review" is "arvostelu"; please check that they read as two different things.
- **es:** step 4 says "las dos familias reciben el regalo", to avoid choosing Spain's "recibís".
- **fr:** "mois offerts" in the Terms; "offert" can sound like "free", but it is on the legal page, not next to a price.
- **ru:** title "Подарки за рекомендацию Daili"; "share page" is "страница подарков" (no fixed app name).
- **pl:** title "Prezenty za polecanie Daili", matching the app's "Poleć Daili".
- **tr:** the help article mixes "sen" and family-plural "siz" in one question.
- **id:** the help article uses "Anda" (like the app); the legal pages use "kamu" (like the rest of those pages).
- **zh:** "first word of the name" reads oddly for Chinese names, which put the family name first.
- **th:** "first name" is "ชื่อจริง", which can also mean "real name".

## Help impact

Help impact: account-share-gift: new article (hidden until 1.19.0)
