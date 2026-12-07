# 002 — Help "Where are my vault files" + blog lines: true again for shared folders

**Result:** done · **Commit:** `80000fea` docs(help,blog): vault files stay on the phone unless you share a folder (#283 #379). Pushed to origin/main (`ad325ca3..80000fea`, 52 files). `./deploy.sh` was NOT run.
**Step 0:** nothing to commit: no planning docs were pending (the prompt was already in git). No commits were held. `static/assets/img/photos/` stayed untracked and untouched, as in earlier runs.

The words come from the privacy paragraph `id="vault-sharing"` and `faq.items[13].a`: not shared = only on the phone; shared = end-to-end encrypted, daili can't open it, waits on our server for 30 days at most. No new facts.

## help/en/vault/where.md (EN old → new)
The article was at exactly 150 words (the cap) before. The new rule and the pointer line cost about 45 words, so I tightened the other lines to land at exactly 150 again. Facts kept: same steps, same backup facts, same note.
- summary: "daili never uploads them or shares them with your family; your phone's own backup can keep them." → "daili never uploads a folder or album you don't share; your phone's own backup can keep them."
- intro: "…your private drawer in daili. Everything you put there stays on this phone, and nowhere else." → "Documents and Photos are your private drawer, kept on this phone."
- step 1: "**Only you see them.** Your family can't, and nothing is sent to daili's servers." → "**Only you see them,** unless you share a folder or album."
- step 2 (shorter, same facts): "iPhone: they're in iCloud Backup and come back on a new iPhone set up from it…" → "iPhone: iCloud Backup brings them to a new iPhone set up from it…"; "photos only move with a direct phone-to-phone transfer" → "photos move only by direct phone-to-phone transfer".
- step 3: "Sign in again on this phone, and they're back." → "Sign in again here, and they're back."
- NEW line (the pointer): "Shared files travel end-to-end encrypted: daili can't open them; they wait on our server for 30 days at most. See **Share folders and albums with your family**."
- "daili keeps its own copy, so deleting… Keep the original of anything important somewhere else too." → "daili keeps its own copy: deleting a file here never deletes the original. Keep important originals elsewhere too."
- note: "A document or photo you attach to an event says…, but not the file." → "A file attached to an event says **Only on this device**. Your family sees the event, not the file."
- How it links: help bodies forbid links (help-lib: "name the screen instead, or use `related`"). So the line names the article in bold, and `vault-sharing` is now FIRST in `related`. `updated: 2026-12-07`.

## help/en/vault/photos.md:29 (requirement 3)
Changed. The app shows "Private albums stay only on this phone. Shared albums are locked…" (`photosPrivacyLineMixed`, v1.18.0+26) once an album is shared. So "they" could be read as every album. Old: "As the line under the albums says, they are only on this phone, and only you see them." New: "…, private albums are only on this phone, and only you see them." `updated: 2026-12-07`. I did the same in all 24 translations, so none goes stale.

## Blog (English only; none of these posts has a translation)
`site.config.mjs`. Each line keeps "on your device" and adds the "unless shared" part. The `<strong>` drops "only".
- 321 where-to-store-important-family-documents: "<strong>on your device only</strong> — they are never uploaded…" → "<strong>on your device</strong> — unless you share a folder with your family (then end-to-end encrypted), they are never uploaded to our servers and are not part of any backup we hold."
- 356 digital-family-emergency-binder: same pattern, "— unless you share a folder (then end-to-end encrypted), never uploaded…".
- 398 family-document-checklist: "on your device: unless you share a folder (then end-to-end encrypted), never uploaded…".
- 504 what-to-leave-with-a-babysitter: "unless you share a folder or album (then end-to-end encrypted), never uploaded…".
- 573 documents-to-keep-on-your-phone: like 356.
- 617 family-app-children-data: "the vault is stored on your device. Unless you share a folder or album (then end-to-end encrypted), vault files are never uploaded…".
- 690 medical-consent-grandparents-babysitting: like 504.
- 842 family-organiser-apps-gdpr: "unless you share a folder or album (then end-to-end encrypted), never uploaded…".
- 1128 family-app-shutting-down: "on your device — never uploaded to our servers unless you share a folder, and then end-to-end encrypted — which means…".
- 1198 family-app-data-when-acquired: "…and are never uploaded unless you share a folder (then end-to-end encrypted), so they are not part of any company's assets…".
- `blog/family-app-children-data.en.html:51` link text: "never leaves the device" → "stays on the device". This post exists only in English.

## Locales (help)
- 24 translations of `where.md` and `photos.md`, done by 4 sub-agents (model Opus 5.5, foreground; I waited for all 4 before the build).
- They translated from the new English and reused each locale's terms. The pointer line uses the exact `title:` of each `help/<loc>/vault/sharing.md`. `translatedFrom: 2026-12-07` everywhere.
- Locales: bg cs da de el es fi fr id it ja ko nb nl pl pt ro sk sv th tr uk zh-Hans zh-Hant.
- **I checked on disk myself:**
  - all 48 files parse with no error (word and character caps included);
  - every `where.md` has 4 steps and the same block shape as English;
  - every pointer line holds the locale's sharing title and "30";
  - each `photos.md` diff is exactly 2 lines (the sentence + `translatedFrom`).
- **Translator notes:**
  - ja and ko keep the bold step-1 sentence and add "except shared folders/albums" as a second sentence.
  - fi: the summary says "Dokumentit" while the app says "Asiakirjat". That was there before and I did not change it.
  - The old translations had a few extra words ("cable or Wi-Fi", "e.g. in your mail or a cloud"). These are gone now, to match the English.

## Requirement 5 — the grep (after the change; not `claude-*`, `node_modules`, `dist`)
- `site.config.mjs` 321, 356, 398, 504, 573, 617, 690, 842, 1128, 1198: true now. Each has the "unless you share" part.
- `site.config.mjs:254`, `build.mjs:1613`, `tools/check-build.mjs:621`, `static/help/.htaccess:5` ("nowhere else"): code comments, not about the vault. True.
- `tools/check-legal.mjs:278/283`: the guard that FORBIDS the old privacy sentence. True, and needed.
- `blog/shared-calendar-wrong-time.en.html:23` ("laptops that never leave the house") and `blog/family-app-shutting-down.en.html:19` ("exist nowhere else"): not about the vault. True.
- `legal/privacy.en.html:32` (calendars "never uploaded… unless"), `:59` (vault "only on your device, unless you share"), `:113`, `:137` (keys never leave the server): true.
- `legal/datenschutz.de.html:57`, `:113`, `:137`: true, same as EN.
- `help/en/notes/files.md:20`: note files "only on this phone". True (notes, not the vault).
- `help/en/start/features.md:22`: Cycle "stays only on this phone". True.
- `help/en/nutrition/settings.md:26`: diary "only on this phone". True.
- `help/en/vault/photos.md:29`: now "private albums are only on this phone". True.
- `help/en/vault/where.md:5`: "never uploads a folder or album you don't share". True.
- "nie hochgeladen" / "verlassen … nie": only the key lines in the German privacy policy. True.
- **Found outside the grep words, NOT changed (not on the prompt's list):** `blog/familywall-alternative.{en,de,nb,nl,sv,uk}.html:70` (all 6 languages say the same). It says: "daili's vault keeps documents on your phone, offline, never on our servers — safer for a passport scan, but not something the whole family opens from their own phones." With sharing, both halves are now wrong for a shared folder. I recommend a small follow-up, e.g. "…keeps documents on your phone, offline; a folder you choose to share reaches the family's phones end-to-end encrypted." The same in each language of that post.

## Build and tests
- `npm run build`: exit 0, `build OK · 4132 pages`, detector OK, help search OK. No help warning about vault-where or vault-photos (the only vault line is the old `mediaPending` note of vault-sharing).
- `npm test`: exit 0 (detector, check-help 99 cases, help search, blog-i18n).

## Changelog
No line: only help and blog texts changed (same as 001).

## Open items for Ammar
- Planning Claude reviews, then Ammar runs `./deploy.sh` (this push does not put the site live).
- Follow-up for the FamilyWall post line 70 (above).
- A native check of the new `where.md` lines is worth it for th, el, bg, uk (the end-to-end words were bent to fit the sentence).

## Help impact
vault-where: now says that only folders and albums you don't share stay only on the phone; shared ones travel end-to-end encrypted and wait on our server for 30 days at most; it points to vault-sharing (now first in related). vault-photos: "private albums are only on this phone".
