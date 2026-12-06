# Privacy policy: one more thing our server keeps per Android phone for shared folders (the phone tag)

## Why
The privacy paragraph `id="vault-sharing"` (written today by prompt
`2026-12-06/001-privacy-vault-sharing`, live) lists what our server can read for each phone of
a shared folder: "…for each phone, a random ID, its public keys, whether it is an iPhone, iPad,
Android phone or Android tablet, the app version, when it was last used, and which phone
allowed it and when."

Fix round 7 of Vault sharing (list #587) adds one more thing on **Android only**: a hidden,
one-way code of the phone ("phone tag"). Reason: after Daili is installed again on an Android
phone, the phone got a second entry on our server and was counted twice; with the tag the
server removes the phone's old entry at once. The list in the policy must say so before an app
version that sends the tag reaches users.

## The facts — check each one in the code, then write
Code: api `/Users/ammarkhatib/Herd/familyplanner-api` (commit of prompt
`2026-12-06/003-vault-device-tag`: the migration that adds `vault_devices.device_tag`,
`RegisterVaultDeviceRequest`, `VaultDeviceController::store` / `create`) and app
`../familyplanner-app` (commit of prompt `2026-12-06/005-vault-device-tag-android`:
`MainActivity.kt` channel `app.daili/device_tag`, the Dart tag function, `phone_registration.dart`).
Both reports are in each repo's `claude-reports/2026-12-06/` and hold a section "For the
privacy text and the store forms" — read them first.

1. Only the Android app sends it; an iPhone / iPad does not.
2. It is made on the phone: a one-way code (SHA-256) from the phone's Android ID and the
   person's account. Our server gets only the code, never the Android ID itself.
3. Because the account is part of it, the same phone gives a different code for another
   account — the code cannot be used to link accounts, and it is of no use outside Daili.
4. What it is for: when Daili is installed again on the same phone, the server finds the
   phone's old entry and removes it (with what waited only for it), so the phone is not counted
   twice.
5. It is stored with the phone's entry and deleted with it (remove the phone, sign out
   everywhere, delete the account, a phone not used for a year). It is never shown to other
   family members and never sent anywhere else.
A fact the code does not confirm → do NOT write it; list it under "Facts I could not confirm".

## What to change
1. In the paragraph `id="vault-sharing"`, in the list "for each phone, …": add the tag right
   after "its public keys". Keep it to ONE clause plus, if needed, ONE short sentence after the
   list. A wording to start from (make it true to the code and fit the page's style):
   - EN: "…its public keys, on Android also a one-way code made on the phone from its Android ID
     and your account (we never get the Android ID itself; the code only lets us remove the
     phone's old entry when Daili is installed again, and it cannot link accounts), whether it
     is an iPhone, …"
   - DE (authoritative, "du"): "…seine öffentlichen Schlüssel, bei Android zusätzlich ein
     Einweg-Code, der auf dem Handy aus dessen Android-ID und deinem Konto gebildet wird (die
     Android-ID selbst erhalten wir nie; der Code dient nur dazu, den alten Eintrag des Handys
     zu entfernen, wenn Daili neu installiert wird, und lässt sich nicht nutzen, um Konten zu
     verknüpfen), ob es ein iPhone, …"
2. The sentence about a new phone ("A new phone, also after Daili is installed again, gets
   shared files only after a yes…") stays true — do not change it. Check the sentence "If you
   … remove one of your phones … files that wait only for them are deleted" still covers the
   automatic removal; if not, add four or five words, not a new sentence.
3. `legal/privacy.en.html`, `legal/datenschutz.de.html` and the same change in every other
   `legal/privacy.*.html` (28 locales in all). "Last updated" (text and `datetime`) = the day of
   this run, in every locale.
4. You write English and German yourself. The other locales: translate from the English
   (sub-agents allowed; wait for all of them before the commit). Check every file on disk: the
   same diff shape, the date, a complete `<p id="vault-sharing">…</p>`.
5. Nothing else on the page changes. No change to terms, `content/*.json`, help or blog.
6. Guard `tools/check-legal.mjs` stays green (`id="vault-sharing"` is already a must-contain).
   Do not add a new guard.

## Constraints
- Write nothing the code does not confirm. No algorithm name is needed in the text ("one-way
  code" is enough); no word like "fingerprint" or "tracking" — it is neither shown nor used to
  follow anyone.
- No name of a user, no number of users.
- Trap for the report: never write a line that starts with "status" and holds the word
  "blocked" unless the run really is blocked.

## Build
`npm run build` passes (`legal OK · … 28 locale(s)`).

## Commit & push
`docs(legal): shared folders — the one-way phone code on Android (#587 #283)`; body includes
`Prompt: claude-prompts/2026-12-06/003-privacy-vault-phone-tag.md`. **Push now.** A push does
NOT put the website live — do not deploy. The deploy is Ammar's step after the review.

## Report
`claude-reports/2026-12-06/003-privacy-vault-phone-tag.md` (file-write tool; check `wc -c` is
not 0):
- the changed ENGLISH and GERMAN sentences, old → new, pasted as text;
- per fact 1–5: confirmed (file:line) or "could not confirm";
- "Facts I could not confirm";
- **For the store privacy forms (Ammar fills them, list #283):** say plainly whether this is a
  "Device or other IDs" item for Google Play "Data safety" (collected, not shared, for app
  functionality, tied to the account) and that the App Store form is not touched (iOS sends
  nothing) — as a suggestion for Ammar, not as legal advice;
- commit SHA, push result;
- `## Help impact`: none.
