# Privacy policy + website texts: shared Documents folders and Photos albums are live

## Why
Vault sharing (Vault 2: a family can share a Documents folder or a Photos album, end-to-end
encrypted) is LIVE since about 2026-12-02 — the server switch is on and the store app 1.18.0 has
the code; real users share folders (list #305, #379, #283; Ammar 2026-12-06 "Keep it on").

The privacy policy still says (EN `legal/privacy.en.html` :59): "Files in the vault are stored
**only on your device**. They are never uploaded to our servers…". For a shared folder or album
this is no longer true: the locked files pass through our storage. The home page texts say the
same ("never leave your phone"). All of this must be true again, today.

As in `2026-11-22/001` and `2026-11-29/003` (read one of them and its report first for the way
of working): **you write the sentences** in the style, tone and structure of the existing
`legal/privacy.en.html` and `legal/datenschutz.de.html` (German is authoritative, "du") —
**after checking every fact below against the code** in `/Users/ammarkhatib/Herd/familyplanner-api`
and `../familyplanner-app`. A fact the code does not confirm → do NOT write it; list it under
"Facts I could not confirm" in the report. Planning Claude reviews English + German before
Ammar deploys.

Where to read (do not read the whole plan, it is very long):
- api: `config/vault.php`, `routes/api.php` (the `vault` group), `app/Services/Vault/`,
  `app/Http/Controllers/Api/V1/Vault*Controller.php`, the migration that creates `vault_devices`,
  `vault_shared_folders`, `vault_key_boxes`, `vault_relay_items`, `DEPLOY.md` "Vault sharing".
- app: `lib/features/vault/` (or where the sharing engine lives — grep `vault_in`, `sharing.json`),
  `lib/l10n/app_en.arb` keys `documentsPrivacyLine`, `photosPrivacyLine` and the share sheet texts.
- plan, only these lines: `../familyplanner-app/claude-prompts/VAULT-SHARING-PLAN.md` — grep
  `Accepted` (the lines marked "privacy texts") and read the section "In short (for Ammar)".

## The facts to check, then cover
1. **Not shared = as before.** A folder or album that is NOT shared stays only on the device and
   is never uploaded. This stays the first sentence and stays bold.
2. **Sharing is a choice.** A member turns on "Share with <family>" for one Documents folder or
   one Photos album. Only then does anything leave the phone. Who may do that (roles) — check.
3. **Locked on the phone (end-to-end encrypted).** Each file is locked on the sender's phone with
   a key that only the family's allowed phones have. We cannot open the files, the file names or
   the folder list. Check what exactly is locked (file content, names, the list) and which
   library; write only what the code shows, in plain words (no algorithm names needed).
4. **Where they wait and how long.** The locked files wait in our storage at Hetzner in Germany
   (the same provider as today, prefix `relay/`) until the other family phones have fetched them,
   at most 30 days (`relay_days`), then they are deleted. A file is at most 25 MB. Check when a
   waiting file is deleted earlier (fetched by all phones? stop sharing? leaving the family?
   account deletion?) and write what is true.
5. **What the server does keep, readable:** which family and which kind (folder or album), who
   sent a file and when, sizes and counts; per phone: a public key, platform (iOS/Android), form
   (phone/tablet), app version, last seen; which phones are allowed and who allowed them. Check
   the columns and write the true list in user words.
6. **After arrival** the files sit on each member's phone like every other vault file: readable
   in the app on that phone, and part of that phone's own backup (iCloud / Google) if the person
   uses one. Check (plan: "received files are plain on the phone and travel in the phone's own backup").
7. **New phones.** A new phone gets the files only after a "yes" from the person's other phone
   or from a family member; we send a push and an email about it ("New phone in your account",
   "<name> has a new phone"). The pushes for "shared a folder / an album" and "new files" name
   the sender's first name and the kind, never a folder or file name. Check the push and mail
   texts in `lang/en/`.
8. **Honest limits (the plan's "Accepted" lines — one short, plain paragraph, no drama):** the
   list of a person's phones comes from our server, and the app has no extra code check between
   phones (no "safety number"); a member whose phone is allowed can delete or break a shared
   folder for the others (they are a member, they may delete files anyway); removing a phone or
   leaving the family stops NEW files, it cannot take back files a phone already has. Write only
   the ones the code/plan confirms.
9. **Stop sharing / leaving / deleting the account** — what happens to the files on the other
   phones and to what waits on the server. Check and write what is true.
10. **Web app and wall screen** do not show Documents or Photos (already said in `#wall-screens`).
    Check `../daili-web/src` for `vault`; say "the app" unless the code shows otherwise.

## Where the text goes
- Privacy, the paragraph "Photos & documents vault" (EN :59): keep it as the first paragraph
  (fact 1, reworded so it is true: "…unless you share a folder or album"), then ONE new paragraph
  right after it with a new anchor `id="vault-sharing"`, bold lead like
  **"Shared folders and albums (optional)."** covering facts 2–9. Keep it as short as the facts
  allow; the style is the existing page, not a contract.
- The service-providers list (Hetzner item) and the "where data is processed" paragraph: add the
  locked files of shared folders and albums if these parts list what Hetzner holds.
- The retention / deletion part, if the page has a list of how long things are kept: "at most 30 days".
- `#ai-apps` and `#wall-screens` already say the vault is never shown there — check they are
  still true, change nothing unless a sentence became false.
- Website texts `content/en.json` (and every other `content/<locale>.json`, same keys):
  the three places that say the vault never leaves the phone — today EN :204 ("only on your
  phone" / "Stays on this phone"), :416 ("they live only on your phone") and :432 ("never leave
  your phone"). Make each one true with the smallest change, e.g. "…stay on your phone, unless
  you share a folder with your family — then they travel end-to-end encrypted." The feature card
  (:204) may stay as it is if it is still true for a folder that is not shared — decide and say
  why in the report. Grep the whole repo (not `claude-*`, not `node_modules`, not the build
  output) for other places that claim the same, and list in the report what you found and changed.
- Help: find the help topic for sharing folders and albums (written by prompt
  `2026-11-23/003-help-share-folders-albums`). If it is hidden (the way hidden topics are marked
  in this repo), make it visible now — the feature is live. If it is visible, change nothing.
  Do not rewrite the article. Say in the report which it was.

## Requirements
1. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same changes in every other
   `legal/privacy.*.html` (28 locales). "Last updated" (text and `datetime`) = the day of this run.
2. You write English and German yourself. The other locales: translate from the English
   (sub-agents allowed; wait for all of them before the commit). Check every file on disk: same
   diff shape, the date, complete `<p>…</p>`, the anchor `id="vault-sharing"` in each.
3. Guard `tools/check-legal.mjs`: (a) a must-contain check that every privacy locale has
   `id="vault-sharing"`; (b) if the guard has (or can cheaply get) a must-NOT-contain check, add
   the old English sentence "They are never uploaded to our servers" for `privacy.en.html` and
   its German twin for `datenschutz.de.html`, each with a WHY line pointing to this prompt.
4. `content/*.json`: the same keys changed in every locale; no key added or removed; the JSON
   stays valid.
5. Terms pages: no change. No new picture.

## Constraints
- Write nothing the code does not confirm. Never promise more than is true ("we cannot read your
  files" only if the key never reaches the server — check where the folder key is made and that
  the server only ever gets it locked in a box for a phone's public key).
- No name of a user, no number of users, no word about how the feature went live.
- The German text is the authoritative one; "du".
- Trap for the report: do not start a line with "status" that also holds the word "blocked"
  unless the run really is blocked — the run script reads that as a stop.

## Build
`npm run build` passes (`legal OK · … 28 locale(s)`). Check that the guard would fail without the
new anchor (on a copy in a temp folder, or by reading the code) — do not commit a broken file.

## Commit & push
`docs(legal): shared folders and albums — what leaves the phone, locked, for at most 30 days (#283 #379)`;
body includes `Prompt: claude-prompts/2026-12-06/001-privacy-vault-sharing.md`. **Push now.**
A push does NOT put the website live — do not deploy. The deploy is Ammar's step after the review.

## Report
`claude-reports/2026-12-06/001-privacy-vault-sharing.md` (file-write tool; check `wc -c` is not 0):
- the full new ENGLISH and GERMAN paragraphs, pasted as text (so Planning Claude and Ammar can
  read them without opening the HTML);
- per fact 1–10: confirmed (file:line) or "could not confirm";
- "Facts I could not confirm";
- the changed website texts (EN old → new);
- the help topic: was hidden / was visible;
- **For the store privacy forms (Ammar fills them):** a short list in plain words of what data
  is now collected or processed for this feature and what is not (e.g. "user content: photos and
  files — sent off the device only locked, we cannot read them; device ids: a public key per
  phone; …"), so he can check the App Store "App Privacy" and Google Play "Data safety" answers;
- commit SHA, push result;
- `## Help impact`.
