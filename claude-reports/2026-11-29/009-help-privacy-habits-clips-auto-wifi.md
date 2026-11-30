# 009 — Help + privacy: the Habits buddy clips load by themselves on Wi-Fi (#422, #495)

**Result:** done · **Commit:** `cb568b48` docs(help,legal): Habits buddy clips load by themselves on Wi-Fi (#422 #495). It has 53 files: `help/*/habits/stars.md` (25 languages) and 28 legal files (27 `privacy.*.html` + `datenschutz.de.html`). Every file changed exactly 2 lines (`git diff --numstat`: 53 × "2 2"). It is pushed to origin/main (`7a2d3807..cb568b48`). This report follows in its own `docs(report)` commit.
- `./deploy.sh` was NOT run. `LIVE_APP_VERSION` was not touched.
- `static/assets/img/photos/` (untracked) stayed untouched and unstaged. Staging was by pathspec only.
- No `tools/` change. No other help article was changed.

**Step 0:** nothing to commit. There were no pending planning docs; the only untracked item was the old photos folder. `008-help-1-18-lists-meals-notes-final` is committed (`80bbbee8` + report `7a2d3807`), so this run could start.

## Facts, checked in the app code (app `75545d22`, files under `lib/features/habits/`)
I read the app report 012 ("Facts for the website prompt") and checked each fact myself.
- **The list is read at most every 10 minutes.** `application/habit_clips_controller.dart:18` (`kHabitClipListEvery` = 10 min) and `:299-305` (`readList`). The time is stamped before every online request (`:482`), so a failed read also waits 10 minutes.
- **The buddy picker reads the list each time it opens.** `presentation/widgets/habit_buddy_picker_sheet.dart:116`.
- **Habits reads the list on Wi-Fi when an auto load may run, and otherwise only if the phone keeps clips.** `presentation/widgets/habit_game_buddy.dart:657-669` (a buddy, no Reduce motion, game look on, own buddy or a child without a login, not metered → `readList` + `autoLoad`). Otherwise `:673-675` (`hasKeptClips` first).
- **Whose buddy:** your own, or a child's without a login. `presentation/util/habit_people.dart:71` (`habitClipsAutoFor`). The picker uses the same rule (`habit_buddy_picker_sheet.dart:129-144`).
- **On Wi-Fi the missing clips of ONE buddy load by themselves, in the background.** `habit_clips_controller.dart:383` (online, no load running), `:390` (not metered; any error counts as metered), `:396` (only that buddy's missing clips). It waits 2 s first (`:22`). Only with the game look on and Reduce motion off (`habit_game_buddy.dart:659-660`; picker `:139-140`).
- **"Wi-Fi" means a connection the phone does not mark as costing data.** `lib/core/network/metered_network.dart`: Android `isActiveNetworkMetered()`, iPhone `isExpensive || isConstrained` (also hotspot and Low Data Mode). An error or no answer counts as metered.
- **On mobile data nothing loads by itself; a tap asks first and shows the size.** `presentation/widgets/habit_buddy_clips_row.dart:111-118` (`isMetered` → `_askMobileData(size)`), and the Wi-Fi line at `:201`.
- **The row sits right under the Game look card.** `habit_buddy_picker_sheet.dart:354` (`_GameLookCard`) and `:364` (`HabitBuddyClipsRow`), shown only with the game look on and a buddy picked.
- **The phone keeps the clips of at most 2 buddies (unchanged).** `data/habit_clip_store.dart:22` (`kHabitClipsKeepBuddies = 2`).

**Facts I could not confirm:** none. Every planned fact matched the code. These details from the app report were left out of the texts because of length: the 2-second wait, the 3-failed-tries rule, and hotspot/Low Data Mode by name. The privacy text covers them in general words: "a connection your phone does not count as mobile data".

## New English help paragraph (`habits-stars`, `updated: 2026-11-30`)
> Your buddy moves on taps, ticks and parties. On Wi-Fi, its clips load by themselves; on mobile data, tap **Load moving clips** there (daili asks first).

- **Word count of EN `habits-stars`: 149 / 150.** The prompt's longer idea gave 158 words, and the prompt says every other line stays. So the paragraph had to fit the old paragraph's 25 words.
- **Left out:** "once per phone" (the keep-2 rule can make a buddy load again) and "under **Game look**". Instead, "there" points to the sheet. The paragraph before it says Game look is at the top of that sheet, and the old paragraph used "there" the same way.
- German: `Dein Kumpel bewegt sich, wenn du ihn antippst, abhakst und feierst. Im WLAN laden seine Clips von selbst; bei mobilen Daten tippe dort auf **Bewegte Clips laden** (daili fragt vorher).`
- In all 24 translations, `translatedFrom: 2026-11-30` is set and only that one line changed. The bold label is the ARB `habitsBuddyClipsLoad` value at app HEAD, without "({size})".

## New privacy text (inside `<span id="habits-buddy-clips">`; the span, its id and the first sentence are kept)
English (`legal/privacy.en.html`):
> They come from the same storage: the app loads their list, at most every 10 minutes, when the buddy picker opens, and when Habits shows a buddy — on Wi-Fi if the app may load that buddy's clips by itself (see the next sentence), otherwise only if your phone already keeps clips. On Wi-Fi (a connection your phone does not count as mobile data), the app loads the missing clips of the one buddy shown in Habits or in the buddy picker by itself, in the background — only for your own buddy or that of a child without a login, with "Game look" on, and not if your phone is set to reduce motion. On mobile data, nothing loads by itself: the clips wait for Wi-Fi, or you tap "Load moving clips" in the buddy picker (the app asks you first and shows the size). The app keeps the clips of at most two buddies.

German (`legal/datenschutz.de.html`, "du"):
> Sie kommen aus demselben Speicher: Die App lädt ihre Liste höchstens alle 10 Minuten, und zwar wenn sich die Kumpel-Auswahl öffnet und wenn Gewohnheiten einen Kumpel zeigt — im WLAN, wenn die App die Clips dieses Kumpels von selbst laden darf (siehe nächsten Satz), sonst nur, wenn dein Handy schon Clips behält. Im WLAN (einer Verbindung, die dein Handy nicht als mobile Daten zählt) lädt die App die fehlenden Clips des einen Kumpels, der in Gewohnheiten oder in der Kumpel-Auswahl zu sehen ist, von selbst im Hintergrund — nur für deinen eigenen Kumpel oder den eines Kindes ohne Anmeldung, wenn „Spiel-Look“ an ist, und nicht, wenn dein Handy auf weniger Bewegung eingestellt ist. Über mobile Daten lädt nichts von selbst: Die Clips warten auf WLAN, oder du tippst in der Kumpel-Auswahl auf „Bewegte Clips laden“ (die App fragt dich vorher und zeigt die Größe). Die App behält die Clips von höchstens zwei Kumpels.

- "Reduce motion" is described in plain words in every locale. The phone's own setting names differ (iOS "Reduce Motion", Android "Remove animations"), so no setting name is quoted.
- "Last updated" is 2026-11-30 in all 28 legal files, both the `datetime` and the text.

## Locales done
- **Help (25):** en, de (by me); bg, cs, da, el, es, fi, fr, id, it, ja, ko, nb, nl, pl, pt, ro, sk, sv, th, tr, uk, zh-Hans, zh-Hant.
- **Privacy (28):** en, de (by me); ar, bg, cs, da, el, es, fi, fr, hi, id, it, ja, ko, nb, nl, pl, pt, ro, ru, sk, sv, th, tr, uk, zh-Hans, zh-Hant.
- **How the translations were made:** 5 sub-agents, all on `claude-opus-5-5`, with `/tmp/clips009/` (BRIEF.md, labels.mjs, check-loc.mjs). All five had finished before the commit. I checked every file on disk myself with `check-loc.mjs` on all 27 non-English locales: it printed OK. It checks:
  - help: exactly one body line changed, plus `translatedFrom`; the bold label equals the ARB value; parse limits;
  - privacy: numstat "2 2"; nothing outside the span changed; the first sentence is kept; the labels and "10" are present; the spacing; the date; the paragraph is still one `<p>…</p>` line.
- **ar, hi, ru:** the app has no ARB for these, so the label check could not run. I checked them by hand:
  - the first sentence is kept, and the button label is the same as in the old span (`span-compare.mjs`);
  - their "Game look" names are new page wording, because the app has no label in these languages: ar «مظهر اللعبة», hi “गेम लुक”, ru «Игровой вид».
- **th:** has no sentence full stops, so I checked by hand that the kept part is identical (the first 129 characters).

## Build
`npm run build` passed, run twice in the foreground:
- `legal OK · 2 document(s) × 28 locale(s)`
- `help OK · 130 article(s) · locale(s) en, de, … id · 100 app routes checked`
- `test-check-help OK · 99 cases`
- `build OK · 3759 pages`
- `detector OK`, `help search OK`

The new text is in `dist/help/habits/stars/index.html` and `dist/privacy.html`. The guard `HABITS_CLIPS_MUST_CONTAIN` passed because the span stayed.

## Commit & push
- `cb568b48` — docs(help,legal): Habits buddy clips load by themselves on Wi-Fi (#422 #495). Pushed: `7a2d3807..cb568b48`.
- This report comes in a separate `docs(report)` commit, pushed after it.

## Open items for Ammar
- The privacy change from 003 plus this one are NOT deployed. Deploy once before you submit 1.18.0, as planned.
- Optional: have someone look at the new ar, hi and ru "Game look" wording. The app has no labels in those languages.

## Help impact
`habits-stars`: updated (this prompt). On Wi-Fi the buddy's clips load by themselves. On mobile data, tap **Load moving clips** in the buddy sheet (daili asks first).

DONE
