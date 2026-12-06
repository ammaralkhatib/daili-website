# 001 — Privacy policy + website texts: shared Documents folders and Photos albums are live

**Result:** done · **Commit:** `2b354d60` docs(legal): shared folders and albums — what leaves the phone, locked, for at most 30 days (#283 #379). Pushed to origin/main (58 files: 28 privacy pages, 28 `content/*.json`, `help/en/vault/sharing.md`, `tools/check-legal.mjs`). `./deploy.sh` was NOT run: Ammar deploys after Planning Claude's review.
**Step 0:** `38dd626b` docs(plan): sync planning docs (this prompt file), pushed. No commits were held. `static/assets/img/photos/` stayed untracked and untouched, as in earlier runs.

I read the code at api `49641632` (main) and app `97f3b4d7` (main). The app's crypto and sharing core (`lib/core/vault/`, the sync engine, the share sheet words) is the same as in the store tag `v1.18.0+26`. Only screens and cards changed since then.

## New text — English (`legal/privacy.en.html`)
First paragraph (it stays first and bold):
> **Photos & documents vault.** Files in the vault are stored **only on your device, unless you share a folder or album** (see the next paragraph). Files in a folder or album that is not shared are never uploaded to our servers and are not part of any backup we hold.

New paragraph `id="vault-sharing"`:
> **Shared folders and albums (optional).** Any family member with their own login can share one Documents folder or one Photos album with one family ("Share with family"). Only then do its files leave the phone: they go to every family member with their own login, onto each of their phones that is allowed for shared folders; children without their own login get nothing. Each file is locked (end-to-end encrypted) on the sender's phone, and so is the folder's list with the folder name and the file names. The key that opens them is made on the phone and reaches our server only locked for one allowed phone at a time, so we cannot open the files, their names or the list. A locked file waits in our private storage at Hetzner Online GmbH in Germany until every phone it is for has fetched it, and is then deleted — after 30 days at the latest. A file can be up to 25 MB. We keep the locked list while the folder is shared. What our server can read: which family a shared folder belongs to, whether it is a folder or an album, who shared it and who last changed it; for each file, who sent it from which phone and when, its locked size, and which phones have fetched it; for each phone, a random ID, its public keys, whether it is an iPhone, iPad, Android phone or Android tablet, the app version, when it was last used, and which phone allowed it and when. Once a file has arrived, it is on that phone like every other vault file: readable in the app there, and part of that phone's own backup (iCloud or Google) if the person uses one. A new phone, also after Daili is installed again, gets shared files only after a yes on the person's other phone or, if they no longer have it, from a family member. We send a notification that asks for this yes ("New phone in your account", "… has a new phone") and, after the yes, an e-mail to the person ("A new phone was added to your shared folders"). Notifications about shared folders name only the sender's first name and whether it is a folder or an album ("… shared an album", "New files from …"), never a folder or file name. Any member can "Stop sharing": it stops for everyone, everyone keeps the files they have as a private folder or album, and the locked list and the files still waiting on our server are deleted. If you leave the family or remove one of your phones, no new files come to those phones, and files that wait only for them are deleted; what a phone already has stays on it and cannot be taken back. Deleting your account removes your phones the same way; files you sent that are still waiting still reach the others. When a family is deleted, all its shared folders and waiting files are deleted; a shared folder that someone deletes loses its locked list 31 days later. Good to know: the first time your phone sees a family member's phones, it trusts our server's word on which phones are theirs, and there is no extra code to compare between phones (no "safety number"). A member whose phone is allowed can also delete or break a shared folder for everyone — as a member, they may delete its files anyway. Shared folders and albums work only in the app on phones and tablets. Legal basis: performance of the contract with you (Art. 6(1)(b) GDPR).

The two Hetzner changes:
- **Service providers:** "…Hetzner Online GmbH (Germany), which stores note files in Daili cloud, server backups, the videos and music of Focus and Move, the buddy clips of Habits and the locked files of shared folders and albums while they wait; …"
- **Section 7, where data lives:** "Note files in Daili cloud, server backups, the videos and music of Focus and Move, the buddy clips of Habits and the locked files of shared folders and albums while they wait are stored by Hetzner Online GmbH in Germany."

## New text — German (`legal/datenschutz.de.html`, binding)
First paragraph:
> **Foto- & Dokumenten-Tresor.** Dateien im Tresor liegen **nur auf deinem Gerät, außer du teilst einen Ordner oder ein Album** (siehe nächster Absatz). Dateien in einem Ordner oder Album, der oder das nicht geteilt ist, werden nie auf unsere Server hochgeladen und sind nicht Teil unserer Sicherungen.

New paragraph `id="vault-sharing"`:
> **Geteilte Ordner und Alben (freiwillig).** Jedes Familienmitglied mit eigenem Login kann einen Ordner in Dokumente oder ein Album in Fotos mit einer Familie teilen („Mit der Familie teilen“). Erst dann verlassen seine Dateien das Handy: Sie gehen an jedes Familienmitglied mit eigenem Login, auf jedes seiner Handys, das für geteilte Ordner zugelassen ist; Kinder ohne eigenen Login bekommen nichts. Jede Datei wird auf dem Handy des Absenders verschlossen (Ende-zu-Ende-verschlüsselt), ebenso die Liste des Ordners mit dem Ordnernamen und den Dateinamen. Der Schlüssel dazu entsteht auf dem Handy und erreicht unseren Server nur verschlossen, jeweils für ein zugelassenes Handy – deshalb können wir weder die Dateien noch ihre Namen noch die Liste öffnen. Eine verschlossene Datei wartet in unserem privaten Speicher bei der Hetzner Online GmbH in Deutschland, bis jedes Handy, für das sie bestimmt ist, sie abgeholt hat, und wird dann gelöscht – spätestens nach 30 Tagen. Eine Datei darf bis zu 25 MB groß sein. Die verschlossene Liste behalten wir, solange der Ordner geteilt ist. Lesen kann unser Server: zu welcher Familie ein geteilter Ordner gehört, ob es ein Ordner oder ein Album ist, wer ihn geteilt und wer ihn zuletzt geändert hat; zu jeder Datei, wer sie wann von welchem Handy geschickt hat, ihre verschlossene Größe und welche Handys sie abgeholt haben; zu jedem Handy eine zufällige Kennung, seine öffentlichen Schlüssel, ob es ein iPhone, iPad, Android-Handy oder Android-Tablet ist, die App-Version, wann es zuletzt genutzt wurde und welches Handy es wann zugelassen hat. Ist eine Datei angekommen, liegt sie auf diesem Handy wie jede andere Tresor-Datei: in der App dort lesbar und Teil des eigenen Backups dieses Handys (iCloud oder Google), wenn die Person eines nutzt. Ein neues Handy – auch wenn Daili neu installiert wurde – bekommt geteilte Dateien erst nach einem Ja auf dem anderen Handy der Person oder, wenn sie es nicht mehr hat, von einem Familienmitglied. Wir schicken eine Benachrichtigung, die um dieses Ja bittet („Neues Handy in deinem Konto“, „… hat ein neues Handy“), und nach dem Ja eine E-Mail an die Person („Ein neues Handy wurde zu deinen geteilten Ordnern hinzugefügt“). Benachrichtigungen zu geteilten Ordnern nennen nur den Vornamen des Absenders und ob es ein Ordner oder ein Album ist („… hat ein Album geteilt“, „Neue Dateien von …“), nie einen Ordner- oder Dateinamen. Jedes Mitglied kann „Nicht mehr teilen“ wählen: Dann endet das Teilen für alle, alle behalten die Dateien, die sie haben, als privaten Ordner oder privates Album, und die verschlossene Liste und die Dateien, die noch auf unserem Server warten, werden gelöscht. Verlässt du die Familie oder entfernst du eines deiner Handys, kommen auf diese Handys keine neuen Dateien mehr, und Dateien, die nur noch auf sie warten, werden gelöscht; was ein Handy schon hat, bleibt darauf und lässt sich nicht zurückholen. Löschst du dein Konto, werden deine Handys genauso entfernt; Dateien, die du geschickt hast und die noch warten, kommen trotzdem bei den anderen an. Wird eine Familie gelöscht, werden alle ihre geteilten Ordner und wartenden Dateien gelöscht; löscht jemand einen geteilten Ordner, wird seine verschlossene Liste 31 Tage später entfernt. Gut zu wissen: Wenn dein Handy die Handys eines Familienmitglieds zum ersten Mal sieht, vertraut es der Angabe unseres Servers, welche Handys zu dieser Person gehören; einen zusätzlichen Code zum Vergleichen zwischen den Handys gibt es nicht (keine „Sicherheitsnummer“). Ein Mitglied, dessen Handy zugelassen ist, kann einen geteilten Ordner auch für alle löschen oder unbrauchbar machen – als Mitglied darf es seine Dateien ohnehin löschen. Geteilte Ordner und Alben gibt es nur in der App auf Handys und Tablets. Rechtsgrundlage: Erfüllung des Vertrags mit dir (Art. 6 Abs. 1 lit. b DSGVO).

The two Hetzner changes: "…die Kumpel-Clips von Gewohnheiten sowie die verschlossenen Dateien geteilter Ordner und Alben, solange sie warten, speichert…" (service providers and section 7).

The quoted words come from the app and the server: `vaultShareSwitchTitle`, `vaultShareMenuStop`, `documentsTitle`, `photosTitle` (app ARB), `lang/<loc>/reminders.php` `vault_*` and `lang/<loc>/mail.php` `vault_phone_added.subject` (api).

## Facts 1–10: what the code shows
1. **Not shared = as before: confirmed.** Nothing is sent until a folder has a server row. The relay only exists under `vault_shared_folders` (migration `2026_11_23_120000_create_vault_sharing_tables.php`, `vault_relay_items.shared_folder_id`). App line `documentsPrivacyLineMixed` (app_en.arb:8463): "Private folders stay only on this phone."
2. **Sharing is a choice; who: confirmed.** There is no role check, in the api or the app.
   - `VaultFolderController.php:39-41`: "Any login member may change, re-key or stop sharing (D3)." `store()` is at :124.
   - Members = `FamilyMember` rows that have a user (`VaultFolderAccess.php` `directory()`, `whereHas('user')`).
   - Receivers = approved phones of current login members, never the sending phone (`VaultRelayController.php:266-285` `targets()`). Children without a login: `vaultShareLineChildren` (arb:8447).
   - The share sheet and switch (`vault_share_sheet.dart`, `vault_share_switch_row.dart`) have no role check either.
3. **Locked on the phone: confirmed.**
   - Library: package:cryptography (`pubspec.yaml:332-338`, `vault_primitives.dart:9-12`).
   - The file content is locked in 64 KiB pieces (`vault_file_lock.dart`). The folder list holds the folder name, file names, sizes, check sums and who added what (`shared_list.dart:5-17`), and it is locked too (`vault_list_lock.dart:14-27`).
   - The folder key is made on the phone and kept in memory only (`vault_box.dart:62-64`). It leaves the phone only inside a "box" locked for one phone's public key (`vault_box.dart:13-29`).
   - The app sends only `client_id, kind, key_generation, list, boxes` (`vault_api.dart:198-203`) and, per file, `client_id, entry_id, key_generation, bytes, sha256` (:345-350). No name is sent.
   - Server: `VaultRelayController.php:36-38` says the server "never sees a plain byte, a name or a key".
   - `kind` (folder or album) is stored unlocked on purpose (D7).
4. **Where and how long: confirmed.**
   - Storage: the attachments bucket, path `relay/<family>/<item>` (`VaultRelayController.php:382`). It is Hetzner fsn1 in production (`.env.example:70-71`, `config/filesystems.php:72`).
   - Limits: `relay_days` 30 and `max_file_bytes` 25 MiB (`config/vault.php`). `expires_at` = now + 30 days (:419).
   - Deleted early when every target phone has the file (`delivered()`, :224-259). Also deleted early by Stop sharing (`destroy()`, `VaultFolderController.php:412-428`) and by family deletion (`VaultMembershipMaintainer::familyGone`, :89-111).
   - Leaving the family or removing a phone deletes the files that waited only for that person or phone (`memberLeft` :50-80, `phonesRemoved` :215-222).
   - Hourly purge (`PurgeVault.php:24-28, 74`).
5. **What the server keeps readable: confirmed, from the migration columns.**
   - Phones: `vault_devices` (uid, public_key, identity_key, key_sig, platform, form, app_version, last_seen_at, approved_at, approved_by_device_id, rejected_at, family_ask_at). Approvals: `vault_device_approvals` (approver phone and uid, family, kind, signature, time).
   - Folders: `vault_shared_folders` (family, kind, created_by_user_id, list_updated_by_user_id, revision, list_bytes, the locked list).
   - Files: `vault_relay_items` (sender user, sender phone, bytes, sha256 of the LOCKED bytes, times) and `vault_relay_targets` (`delivered_at` per phone).
   - The text says this in user words.
6. **After arrival: confirmed.**
   - The engine unlocks a file and inserts it into the normal vault store (`vault_sync_engine.dart:3012-3060`, `insertEntry`).
   - The vault root is the app's Documents folder (`vault_scope.dart:48`), which iCloud backs up. Android's backup rules include `app_flutter/vault/` (`backup_rules.xml:20`).
   - Plan line `VAULT-SHARING-PLAN.md:829` says the same.
7. **New phones and notifications: confirmed, with one correction to the prompt.**
   - The pushes are "New phone in your account" / ":name has a new phone" (`lang/en/reminders.php:35-38`).
   - **The e-mail is sent AFTER the yes, not about the request:** "A new phone was added to your shared folders" (`lang/en/mail.php:88-92`, `VaultPhoneAddedMail.php:16-24`). The text says it that way.
   - Shared and new-files pushes: `reminders.php:26-33`. The name is the first word of the display name (`BuildsVaultFilesMessage.php`, `vaultSenderFirstName`). They never carry a folder or file name (`VaultFilesPushNotifier.php:28`).
8. **Honest limits: confirmed and written.** I wrote the three main ones:
   - Trust on first use, no safety number: `vault_pins.dart:7-27`, plan :395-397 and :739. A grep for "safety" in `lib/features/vault_sharing` finds nothing.
   - An allowed member can break or delete a folder: plan :703-704, D19.
   - What a phone already has cannot be taken back: `VaultMembershipMaintainer.php:19-23`, `vaultRemovePhoneBody` arb:8565.
9. **Stop sharing / leaving / deleting the account: confirmed.**
   - Stop sharing: `vaultStopBodyFiles` (arb:8453) says everyone keeps their files as a private folder, and `destroy()` deletes the row, the list, the keys and the waiting files.
   - Leaving: `vaultLeaveDialogLine` (arb:8677) and `memberLeft`.
   - Deleting the account: `accountGone` (:123-160) removes the person's phones; the files they SENT stay for the others.
10. **Web app and wall screen: confirmed.**
   - `../daili-web/src` has no vault code. The only hit is a comment, `DeleteAccountDialog.tsx:20` "there is no vault to erase".
   - The vault routes give a wall screen 403 (`routes/api.php:1069-1076`, `EnsureVaultSharingOn.php:22`).
   - The MCP server never exposes the vault (`app/Mcp/Servers/DailiServer.php:31`).
   - `#wall-screens` and `#ai-apps` are still true; no change.

## Facts I could not confirm (left out)
- **The 31-day Hetzner bucket rule** (the last safety net). DEPLOY.md lists it as an owner TODO; I cannot see the Hetzner console.
- **"Not part of any backup we hold" for SHARED files.** Plesk backs up the server, and the relay files sit in the bucket, not on the server. No line says it outright, so I did not write it. The database rows (the locked list, the locked keys, the phone rows) ARE in the server backups for about 4 weeks. The general backup paragraph in section 8 already covers that.
- **"30 days at the latest" is the rule, not to the minute.** The hourly purge deletes expired files, at most 2,000 per run, and retries the bucket. So in practice the delete can happen up to about an hour later.
- **Not written, to keep the text short (all true):** a phone unseen for a year is deleted; there is a 1 GB waiting limit per family; there are at most 10 phones per person; "Sign out everywhere" on the server also removes the phones (I found no app label for it, so I left it out).
- **Plan "Accepted" lines not written** (too technical for the policy): a stolen login in a family that never shared could become the first sharer (the e-mail tells the person); a copied signed request could be sent again (needs broken TLS); a former member together with a hostile server can make keys up to the generation from when they left; removing a phone does not undo the trust it vouched for; two signed lists for one revision can exist.

## Changed website texts (`content/*.json`, all 28, same 3 keys, no key added or removed)
- `faq.items[9].a`: "…they live **only** on your phone." → "…they live on your phone."
- `faq.items[13].a`: "Photos and documents in the vault never leave your phone." → "Photos and documents in the vault stay on your phone, unless you share a folder or album with your family — then they travel end-to-end encrypted and wait on our server for at most 30 days."
- `support.deleteWhat`: "Files in the offline vault live **only** on your phone…" → "…live on your phone…" (this is a 4th place my grep found; it is the same claim).
- **Kept: the feature card `home.day.cards[11]`** ("A private vault for passports and important papers, only on your phone." / "Stays on this phone"). Its demo file, a passport in a private folder, really stays on the phone. A folder that is not shared works exactly as the card says, and sharing is an extra you turn on.
- **Kept: chip "Your vault stays on your phone"** and the web-app FAQ "photos and documents stay on your phone". Both are still true: every vault file, shared or not, is kept on the phone, and the web app has no vault.

**Found but NOT changed (outside this prompt's files; now partly untrue for shared folders). I recommend a follow-up prompt:**
- `help/en/vault/where.md` (+ 24 translations): the summary says "daili never uploads them or shares them with your family"; the body says "stays on this phone, and nowhere else" and "nothing is sent to daili's servers". This now clashes with the newly visible sharing article.
- `help/en/vault/photos.md:29` "they are only on this phone, and only you see them". It quotes the private-album line, so it is fine for private albums.
- `site.config.mjs` blog CTAs at :319, :354, :396, :502, :571, :615, :688, :840, :1126, :1196 say "on your device only — never uploaded to our servers, and not part of any backup we hold". The blog link text at `blog/family-app-children-data.en.html:51` says "never leaves the device".
- `help/en/account/download-data.md:28` (Documents and Photos are not in the export). Still true, no change needed.

## Help topic
`vault-sharing` **was hidden** (`since: 99.0.0`). It is now `since: 1.18.0` (the English file carries `since` for all 25 languages). The text is unchanged, `updated` stays 2026-11-23, and `mediaPending` stays (no picture yet). Because `since` equals `LIVE_APP_VERSION`, the build lists it as new in 1.18.0. Built pages: `dist/help/vault/sharing/index.html` and the locale copies.

## Locales
- 26 locales translated from the English by 4 sub-agents (model Opus 5.5, foreground). I waited for all 4 before the build and the commit.
- **Checked on disk myself, all 28 privacy pages:**
  - exactly one `id="vault-sharing"`, one `datetime="2026-12-06"`;
  - diff shape 5+/4−, the same as English;
  - both paragraphs are complete one-line `<p>…</p>`;
  - `<p>`, `<li>` and `<strong>` are balanced, with no raw `&`;
  - "Hetzner", 30, 25 and 31 are in each new paragraph.
- **All 28 JSON files:** they parse, the key sets equal HEAD, and exactly the 3 keys above changed.
- **Notes from the translators:**
  - cs, sk, uk: the quoted mail subject uses the polite "your" of the server text; it was copied as-is.
  - ro: the app says "dosar", the mail says "folderele"; copied as-is.
  - **ar, hi, ru have no app or api strings.** The labels and push texts there were translated by the agent, so a native check is worth it.
  - es uses "bloqueado" for "locked".

## Guard and build
- `tools/check-legal.mjs`:
  - `VAULT_SHARING_MUST_CONTAIN` (every privacy locale needs `id="vault-sharing"`);
  - `VAULT_OLD_SENTENCE` must-NOT-contain for `privacy.en.html` ("They are never uploaded to our servers") and `datenschutz.de.html` ("Sie werden nie auf unsere Server hochgeladen");
  - each check has a WHY line pointing to this prompt.
- **Proof that the guard fails:**
  - Before the translations it failed for exactly the 26 untranslated locales.
  - On a temp copy of `legal/` + `tools/` (real files untouched), putting the old English sentence back gave exit 1 ("still says …").
  - Removing the German anchor gave exit 1 ("does not contain id="vault-sharing"").
- `npm run build`: exit 0, `legal OK · 2 document(s) × 28 locale(s)`, `build OK · 4109 pages`. There are 54 warnings, all old "length ratio" content warnings; none is about the 3 changed keys.
- `npm test`: exit 0.

## For the store privacy forms (Ammar fills them)
What this feature collects or processes now:
- **User content (photos, files):** they leave the phone only when someone shares a folder or album. They leave only locked (end-to-end encrypted), and we cannot open them. They wait at most 30 days and are deleted once every phone has them. Apple "Photos or Videos" / "Other User Content", Google "Photos" / "Files and docs": these are *transferred off the device*, but end-to-end encrypted.
  - Apple: data that only you and the receiver can read with end-to-end encryption does not have to be declared. Google Data safety also lets you say "encrypted in transit"; data that only passes through, end-to-end encrypted, is usually NOT "collected".
  - Please check both answers against the store help texts; I did not open the store consoles.
- **File and folder names:** locked inside the list; we cannot read them.
- **Device IDs:** per phone, a random ID (made by the app, not an advertising or hardware ID), two public keys, iPhone/iPad/Android phone/tablet, app version, last used time. This counts as "Device or other IDs", for app functionality, linked to the account.
- **Usage / metadata:** who sent which file when, the locked size, which phones fetched it, who shared a folder, folder or album. This is app functionality, linked to the account.
- **Name in notifications:** the sender's first name goes to family members by push (through Firebase, as before).
- **E-mail:** the "new phone was added" mail goes to the person's own address (already collected).
- **Not collected:** readable files, file names, folder names, the folder key, location, contacts.
- No tracking, no sharing with third parties beyond Hetzner (storage, on our behalf) and Google FCM (pushes).

## Changelog
No line: only legal, content, help and the guard changed.

## Open items for Ammar
- Planning Claude reviews EN + DE, then Ammar runs `./deploy.sh` (this push does not put the site live).
- Hetzner console: the 31-day lifecycle rule on `relay/` (DEPLOY.md TODO, list #282), if it is not done yet.
- A follow-up prompt for the places listed under "Found but NOT changed" (above all `help/*/vault/where.md` and the blog CTAs in `site.config.mjs`).
- The store privacy forms (list above).

## Help impact
vault-sharing: the article is now visible in every language (since 1.18.0). vault-where: now partly out of date for shared folders; not changed here, follow-up recommended.
