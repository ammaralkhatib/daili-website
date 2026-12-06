# 003 — Privacy policy: the one-way phone code on Android for shared folders

**Result:** done · **Commit:** `10575840` docs(legal): shared folders — the one-way phone code on Android (#587 #283). Pushed to origin/main (`1166382c..10575840`, 28 files, one changed line each). `./deploy.sh` was NOT run: Ammar deploys after the review.
**Step 0:** `1166382c` docs(plan): sync planning docs (prompts 002 and 003), pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched, as in earlier runs.

I read the code at api `50ca1d07` (+ its report `9cfcba97`) and app `fbf927ea7` (+ its report `b306587b2`).

## What changed — English (`legal/privacy.en.html`, `<p id="vault-sharing">`)

1. The per-phone list.
   - Old: "…for each phone, a random ID, its public keys, whether it is an iPhone, iPad, Android phone or Android tablet, …"
   - New: "…for each phone, a random ID, its public keys, on Android also a one-way code made on the phone from its Android ID and your account (we never get the Android ID itself; the code only lets us remove the phone's old entry when Daili is installed again, and it cannot link accounts), whether it is an iPhone, iPad, Android phone or Android tablet, …"
2. The removal sentence (prompt step 2). It said "If you … remove one of your phones", so it did not cover a removal the server does by itself. I added six words, one more than the prompt's "four or five". I wanted to say "Android": an iPhone reinstall is not removed automatically.
   - Old: "If you leave the family or remove one of your phones, no new files come to those phones, …"
   - New: "If you leave the family or remove one of your phones (also automatically after an Android reinstall), no new files come to those phones, …"

The sentence "A new phone, also after Daili is installed again, gets shared files only after a yes…" is unchanged. It is still true: the new row still needs the yes.

## What changed — German (`legal/datenschutz.de.html`, binding)

1. The per-phone list.
   - Old: "…zu jedem Handy eine zufällige Kennung, seine öffentlichen Schlüssel, ob es ein iPhone, iPad, Android-Handy oder Android-Tablet ist, …"
   - New: "…zu jedem Handy eine zufällige Kennung, seine öffentlichen Schlüssel, bei Android zusätzlich ein Einweg-Code, der auf dem Handy aus dessen Android-ID und deinem Konto gebildet wird (die Android-ID selbst erhalten wir nie; der Code dient nur dazu, den alten Eintrag des Handys zu entfernen, wenn Daili neu installiert wird, und lässt sich nicht nutzen, um Konten zu verknüpfen), ob es ein iPhone, iPad, Android-Handy oder Android-Tablet ist, …"
2. The removal sentence.
   - Old: "Verlässt du die Familie oder entfernst du eines deiner Handys, kommen auf diese Handys keine neuen Dateien mehr, …"
   - New: "Verlässt du die Familie oder entfernst du eines deiner Handys (bei Android nach Neuinstallation auch automatisch), kommen auf diese Handys keine neuen Dateien mehr, …"

## The other 26 locales

Four sub-agents (Opus) translated from the English, and I waited for all four before the commit. I then checked every file on disk:
- In all 28 files, `git diff --numstat` shows `1 1`.
- Every changed line is a complete `<p id="vault-sharing">…</p>`.
- "Android" appears 2 → 6 times in the paragraph of every locale. That is the same +4 as English, so both insertions are in each file.
- I read the Korean and Japanese placement of the second insertion myself; both read naturally.

Local spellings: da "Android-id", nb "Android-ID-en", sv/nl "Android-ID", ro "Android ID-ul". Each page keeps its own "you" form (formal: cs, fr, ru, tr; informal: e.g. de, uk, sk). There is no word for "fingerprint" or "tracking" in any locale.

"Last updated": all 28 files already said `2026-12-06` (prompt 001 ran today), so the date line did not change.

## Facts 1–5

1. **Only Android sends it — confirmed.** App `lib/core/device/device_tag.dart:59` (`if (!_isAndroid) return null`) and `:89` (reader is Android only); `lib/features/vault_sharing/application/phone_registration.dart:205` (`platform == 'android' ? … : null`).
2. **Made on the phone, SHA-256 of Android ID + account; server never gets the Android ID — confirmed.** `device_tag.dart:25-30` (SHA-256 over `daili-vault-device-tag-v1|<user id>|<android id>`). `android/app/src/main/kotlin/app/daili/MainActivity.kt:198, 229-230`: the channel reads `ANDROID_ID` and gives it to the Dart code only. `lib/features/vault_sharing/data/vault_api.dart:107` sends only `device_tag`. Api `RegisterVaultDeviceRequest.php:45` accepts only 64 lowercase hex.
3. **Different code per account, cannot link accounts — confirmed.** The user id is part of the hashed text (`device_tag.dart:25-30`, doc comment lines 19-21). On the server, matching is only within the same user's rows: `VaultDeviceController.php:351-367`.
   - About "of no use outside Daili": the fixed `daili-vault-device-tag-v1` label makes the code specific to Daili. I did NOT write this in the policy, and I did not claim that the Android ID differs per app.
4. **Purpose: remove the old entry after a reinstall — confirmed.** `VaultDeviceController.php:360-367, 387-394`: a new row with the same tag removes the same user's older rows. It goes through `VaultMembershipMaintainer::phonesRemoved` (`VaultMembershipMaintainer.php:215-221`), so files waiting only for that phone go too. The tag is used nowhere else.
5. **Stored with the row, deleted with it, never shown or sent elsewhere — confirmed.**
   - Stored and hidden: column `database/migrations/2026_12_06_100000_add_device_tag_to_vault_devices.php:23`; hidden on the model `app/Models/VaultDevice.php:91-92`.
   - Deleted with the row:
     - remove a phone: `VaultDeviceController.php:155`
     - sign out everywhere: `VaultMembershipMaintainer.php:171, 189`
     - account deleted: `VaultMembershipMaintainer.php:123, 136`
     - not used for a year: `app/Console/Commands/PurgeVault.php:171-201` with `config/vault.php:55` (`device_delete_days` = 365)
   - Never in an API answer: test `tests/Feature/Vault/VaultFixRound7Test.php:380` (`test_the_tag_is_in_no_answer`).

## Facts I could not confirm

None of the five. I did not write a sixth claim: that the Android ID is different per app or per signing key. That comes from Android itself, not from our code, and the policy does not need it.

## For the store privacy forms (Ammar fills them, list #283)

This is a suggestion, not legal advice:
- **Google Play "Data safety":** I think this counts as **"Device or other IDs"**. It is a value derived from the Android ID.
  - Collected: yes.
  - Shared: no (it goes to no third party).
  - Purpose: "App functionality".
  - Linked to the user's account: yes (it is stored on the person's phone row and contains the account id).
  - Optional: it is sent only when the phone takes part in shared folders, which the person chooses.
  - Encrypted in transit: yes (HTTPS, like all API calls).
  - Deletion: with the phone row and the account.
- **App Store "App Privacy":** no change. The iPhone and iPad app never sends the code (fact 1).

## Verification

```
$ npm run build
legal OK · 2 document(s) × 28 locale(s)
build OK · 4109 pages · 4078 in hreflang clusters
detector OK · 32 cases · 28 locale(s) built
help search OK · 38 cases · 2 built page(s)
```
Self-correction: none needed. No change to terms, `content/*.json`, help or blog. No new guard was added.

## Commit & push

- `1166382c` docs(plan): sync planning docs — pushed.
- `10575840` docs(legal): shared folders — the one-way phone code on Android (#587 #283) — pushed (`1166382c..10575840`).
- This report follows in its own `docs(report)` commit, pushed too.

## Help impact

none

## Open items for the owner

- Deploy the website (`./deploy.sh`) after your review. The text should be live before an Android app build that sends the tag reaches users.
- Play "Data safety" (#283): see the suggestion above.
