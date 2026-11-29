# 003 — Privacy policy: the Habits buddy clips load from the same Hetzner storage as Focus and Move

**Result:** done · **Commit:** `25450942` docs(legal): the Habits buddy clips load from our Hetzner storage too (#422). Pushed to origin/main (29 files: 28 privacy pages + `tools/check-legal.mjs`). `./deploy.sh` was NOT run: Ammar deploys after Planning Claude's review.
**Step 0:** `f1b158fe` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed unstaged.

## Facts and the code that proves them
I read these in `../familyplanner-app` at HEAD `aaa1e50e` (007), after reading app reports 005, 006 and 007.

1. **Where from: confirmed.** `lib/features/habits/data/habit_clips_client.dart:16-20`: base `https://daili-buddy-clips.fsn1.your-objectstorage.com/`, list `habits.json`. Only https on this one host is ever asked, and redirects are never followed (`urlFor` / `isBucketUrl` :97-116, `followRedirects: false` :83).
2. **What the request holds: confirmed.**
   - The client builds its own `Dio` with no interceptors (:79-89); the provider is `HabitClipsClient()` (:305-306), not the API client. So there is no sign-in token, cookie, account id or family id.
   - The URL is the base + a file name that must be the list or match the clip pattern, with no query. No user text can be in it.
   - Headers the app sets: only `Accept`. It is `application/json` for the list (:139) and `image/webp` for a clip (:189).
   - dart:io adds its standard `Host`, `Accept-Encoding: gzip` and `User-Agent: Dart/<version> (dart:io)`. This is standard behaviour, as in report 2026-11-22/001; I did not read it in source.
   - Hetzner sees the IP address.
3. **When: confirmed. Nothing loads earlier or in the background.**
   - **When the picker opens:** the list is read in `habit_buddy_picker_sheet.dart:108-118` (initState → `readList()`). The picker opens from Habits, from Focus (`focus_settings_sheet.dart:237`, `focus_screen.dart:426`) and once by itself on Habits for someone without a buddy (`habits_home_screen.dart:156-165`). So the text says "when the buddy picker opens", not "when you open it".
   - **When Habits shows a buddy:** `habit_game_buddy.dart:597-603` calls `readList()` only if `hasKeptClips()` (disk only) is true.
   - **At most every 10 minutes:** `readList()` asks the bucket at most once per 10 minutes (`habit_clips_controller.dart:239-247`).
   - **Clips load only on the tap:** `load()` is called only from the row button (`habit_buddy_clips_row.dart:78`).
   - **Mobile data:** on mobile data, or when the connection check fails, a dialog asks first (:67-77).
   - **Nothing at app start or in the background:** the controller's `build()` reads only the kept list from SharedPreferences, never the bucket (:230-234). There is no connectivity listener or timer (grep).
4. **What stays on the phone: confirmed.**
   - **The clips:** `habit_clips/` under `serverCacheRoot` (`habit_clip_store.dart:15, 24-38, 277-285`). On iOS that is `Library/Caches`, not in the backup. On Android it is the support folder, and the backup rules include only `app_flutter/vault/` (`backup_rules.xml:20`, `data_extraction_rules.xml:20,23`).
   - **At most two buddies** are kept (`kHabitClipsKeepBuddies = 2`, :22, clean-up :130-165).
   - **The last list** is kept in SharedPreferences `device.habits.clipList` (:248-273). The paragraph's existing "it also keeps the latest list of files" covers it, without "outside the backup".
5. **Web / wall screen: the app only.** `grep -rn "habits.json\|daili-buddy-clips\|your-objectstorage" ../daili-web/src` → no hits.

## New text — English (`legal/privacy.en.html`)
Lead: **Focus, Move and Habits videos and music.** New, right after the Move sentence and before "These downloads carry no account data …" (so the following sentences on account data, IP and what is kept cover Habits too):
> The buddy clips on Habits are being rolled out step by step, so they may not be offered to you yet. They come from the same storage: the app loads their list when the buddy picker opens, and when Habits shows a buddy only if your phone already keeps clips; it loads a buddy's clips only when you tap "Load moving clips" in the buddy picker (on mobile data, the app asks you first), and keeps the clips of at most two buddies.

The two other changes:
- **Service providers:** "…Hetzner Online GmbH (Germany), which stores note files in Daili cloud, server backups, the videos and music of Focus and Move and the buddy clips of Habits; …"
- **Where data is processed:** "Note files in Daili cloud, server backups, the videos and music of Focus and Move and the buddy clips of Habits are stored by Hetzner Online GmbH in Germany."

## New text — German (`legal/datenschutz.de.html`, binding)
Lead: **Videos und Musik in Fokus, Bewegung und Gewohnheiten.**
> Die Kumpel-Clips in Gewohnheiten werden nach und nach eingeführt, deshalb werden sie dir vielleicht noch nicht angeboten. Sie kommen aus demselben Speicher: Die App lädt ihre Liste, wenn sich die Kumpel-Auswahl öffnet, und wenn Gewohnheiten einen Kumpel zeigt, nur dann, wenn dein Handy schon Clips behält; die Clips eines Kumpels lädt sie nur, wenn du in der Kumpel-Auswahl auf „Bewegte Clips laden“ tippst (über mobile Daten fragt die App dich vorher), und sie behält die Clips von höchstens zwei Kumpels.

The two other changes:
- **Dienstleister:** "…die Sicherungen des Servers, die Videos und die Musik von Fokus und Bewegung sowie die Kumpel-Clips von Gewohnheiten speichert; …"
- **Verarbeitungsort:** "Notiz-Dateien in der Daili Cloud, die Sicherungen des Servers, die Videos und die Musik von Fokus und Bewegung sowie die Kumpel-Clips von Gewohnheiten speichert die Hetzner Online GmbH in Deutschland."

The words come from the app: `habitsTitle` "Gewohnheiten" and `habitsBuddyClipsLoad` "Bewegte Clips laden ({size})" without the size.

## Facts I could not confirm
None of the facts I wrote. Left out on purpose:
- "outside the backup" for the kept list (SharedPreferences can be in the iOS backup).
- The 10-minute limit and the "asks when the connection check fails" detail (too fine for the policy; both are only stricter than the text).
- The dart:io default headers: standard behaviour, not read in source.
- The `habits.clip_*` usage counts: they are dropped today, because `habits` is not in `kUsageKeyPrefixes` (005 report). So nothing is sent and there is nothing to write.

## Locales
- **Who translated:** all 26 other locales were translated from the English by 4 sub-agents (model Opus 5.5). I waited for all 4 before the build and the commit.
- **Words:** each agent used the app's ARB words (`habitsTitle`, `habitsBuddyClipsLoad`), the page's existing word for "buddy", and the page's own label quote marks. ar, hi and ru have no ARB file:
  - ar: العادات (translated, like التركيز / الحركة)
  - ru: Привычки
  - hi: आदतें (the glossary word already on the page; Focus/Move there are written as they sound). A native check of ar and hi is worth it.
- **Checked on disk, all 28 pages:**
  - `<span id="habits-buddy-clips">` appears once, inside the one-line `<p id="focus-move-media">…</p>`.
  - `datetime="2026-11-29"` appears once. The date was already today's (001 of today set it), so it did not change.
  - The diff is 3 lines added and 3 removed in 3 hunks, the same lines as English (42/99/142; 44/101/144 on the 26 translated pages, as before).

## Guard and build
- `tools/check-legal.mjs`: new `HABITS_CLIPS_MUST_CONTAIN` + `HABITS_CLIPS_WHY` (points to this prompt). Its loop cuts out the `<p id="focus-move-media">…</p>` paragraph and requires the span INSIDE it, so a span elsewhere on the page also fails.
- The guard fails without the anchor. I ran it after writing EN + DE and before the translations: exit 1 for exactly the 26 untranslated locales, e.g. `legal/privacy.sk.html does not contain <span id="habits-buddy-clips"> inside <p id="focus-move-media"> — …`. EN and DE passed.
- `npm run build`: exit 0. Output: `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 3759 pages`.
- `npm test`: exit 0.

## Changelog
No line: the prompt allows changes only to `legal/**` and `tools/check-legal.mjs`.

## Open items for Ammar
- Planning Claude reviews EN + DE, then Ammar runs `./deploy.sh` before app 1.18.0 ships.

## Help impact
none
