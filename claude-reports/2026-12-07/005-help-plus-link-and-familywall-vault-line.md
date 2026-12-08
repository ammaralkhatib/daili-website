# Report 005 — help "Daili Plus" shows "Link" (#605) + FamilyWall post: shared vault folders (#586)

Prompt: `claude-prompts/2026-12-07/005-help-plus-link-and-familywall-vault-line.md`
Commit: `91ca7343` — pushed to origin/main. Not deployed.

Step 0: nothing to commit (only the untracked `static/assets/img/photos/`, left alone). No commits were held.
No sub-agents were used; all edits were done directly.

## Part A — help `account-plus` (25 languages)

Final English line:
> On app.daili.app, click your name, then **Daili Plus**. Stripe takes the payment under its name **Link**: the checkout, receipt email and card statement say Link (the charge starts with LINK.COM).

German:
> Auf app.daili.app klickst du auf deinen Namen und dann auf **Daili Plus**. Stripe wickelt die Zahlung unter dem Namen **Link** ab: Kasse, Beleg per E-Mail und Kartenabrechnung zeigen Link (die Abbuchung beginnt mit LINK.COM).

Deviations from the prompt (the guards forced them):
1. **`LINK.COM*` is written `LINK.COM`.** The help checker rejects a single `*` ("only **bold**") and has no escape. The text is still true (the charge starts with LINK.COM). If the asterisk matters, the checker needs an escape: owner's call.
2. **Line trimmed by two words:** "the receipt email and your card statement" became "receipt email and card statement" (word cap).
3. **Keyword.** Replacing `how much` made `tools/test-help-search.mjs` fail (queries "how much", "wie viel"). So `how much` and each locale's own "how much" word stay, and `link` replaced **`premium`** (its locale equivalent in each language) instead. Not `pricing`.
   In the 24 locales the keyword `link` sits where the locale's `premium` word was.
4. `updated:` (en) and `translatedFrom:` (24) = 2026-12-08. The 24 translations were written from the new English, with "Link", "Stripe" and "LINK.COM" kept as names.

English word count: before about 150 (at the cap); after: passes the 150 cap (the checker says OK). The new line adds 16 words, so I tightened other lines. Old → new:
- `Free families get 3 AI actions per calendar month. Plus gives the family 50, and 5 GB of Daili cloud.` → `Free: 3 AI actions a month. Plus: 50 for the family, and 5 GB of Daili cloud.`
- `Open **Settings** and tap **Daili Plus**. It also opens when free actions run out.` → `Open **Settings**, tap **Daili Plus**. It opens when free actions run out.`
- Step 2: `… €9.99 a year in the euro area, shown in your currency.` → `… €9.99 a year in the euro area, in your currency.` (`it costs` kept: the search test needs "cost")
- `Plus belongs to the family open when you buy. One subscription per person, even with several families.` → `… open at purchase. … even across families.`
- `Cancel in the App Store or Google Play, or on the web in **Manage billing** (card, invoices too).` → `Cancel in the App Store, Google Play or the web (**Manage billing**: card, invoices).`
- `Bought on the web? Full refund within 14 days: write to support@daili.app.` → `Web purchase? Full refund within 14 days: email support@daili.app.`

The translations of those other lines were not touched (each locale still passes its own cap).

## Part B — FamilyWall post (6 languages)

English (`blog/familywall-alternative.en.html:70`):
> daili's vault keeps documents on your phone, offline and off our servers, unless you share a folder: then it reaches your family's phones end-to-end encrypted, and daili can't open it.

German:
> Der Tresor von daili bewahrt Dokumente auf deinem Handy auf, offline und nicht auf unseren Servern, es sei denn, du teilst einen Ordner: Dann kommt er Ende-zu-Ende-verschlüsselt auf die Handys deiner Familie, und daili kann ihn nicht öffnen.

nb, nl, sv, uk done the same way, with each language's words from its `help/<loc>/vault/sharing.md`. Only that sentence changed; `.json` files untouched.

## Grep (requirement 5)
`blog/familywall-alternative.*.html`: no "never on our servers" or translation left (0 hits in all 6). A search of the English blog and help for other "never uploaded / never leaves" vault lines found none.

## Verify
- `npm run build`: build OK · 4132 pages; help OK; blog-i18n OK; no new `account-plus` warning.
- `npm test`: detector OK, check-help OK (99 cases), help search OK (48 cases), blog-i18n OK (48 cases).
- `git diff --stat`: 25 help files + 6 blog files, nothing else.

## Open items for the owner
- Deploy (`./deploy.sh`) is not run.
- Decide whether `LINK.COM*` needs its asterisk (would need an escape in `tools/help-lib.mjs`).

## Help impact
`account-plus`: says that a web purchase shows "Link" on the checkout, the receipt e-mail and the card statement.

DONE
