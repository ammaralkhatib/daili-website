# Help sync 1.19.0 (2 of 5): open Stock scan and Customer cards; Share gift, Delete account, App colour, Rating sheet

Standard lane, website only. Part 2 of the 1.19.0 help sync (release 1.19.0, chat 79.3; list #813 #656 #777 #843).
Prompt 004 ran before you. **Read first:** `claude-prompts/2026-12-10/HELP-SYNC-1-19-0-COMMON.md` and **Part 005**
of `claude-prompts/2026-12-10/help-impact-1-19-0.md`.

## Scope
- In: `help/<loc>/lists/*` (except `wish-lists.md`, done in 004), `help/<loc>/account/*`, the articles the Part 005
  lines name, `help/routes-allowlist.json`, `help-impact-1-19-0.md` (tick Part 005).
- Out: everything another Part owns, legal pages, marketing pages, pictures, `LIVE_APP_VERSION`.

## Requirements
1. **Open** `lists/stock-scan` and `lists/customer-cards` (`since: 99.0.0` → `1.19.0`, all 25 locales); remove their
   routes from "pending". Check every fact against the tag (food barcodes in stock lists, best-before date per item
   with the morning reminder, places fridge / freezer / pantry; customer cards: scan, photo or number, the barcode at
   the till also offline, one tap from the Shopping screen, the wallet button in every shopping and stock list).
2. **#813 Share Daili, get Plus** (`account/share-gift`, `since: 1.19.0` already): the gift code is in the share
   message; type it on Create family or in Settings during the first week; after a good code a sheet shows who the
   gift is from and the 3 days you need to open Daili; while the gift waits, a card on Home and the "Got a gift
   code?" row in Settings show the days left; if it did not count, you see that once. Facts from the app at the tag.
3. **#656 Delete your account** (`account/delete`): rewrite for the new steps — full note in Part 005 (3 steps:
   reason, a screen for that reason, confirm; 6 answers; Skip this question; an owner with other members first
   hands over the family; the goodbye screen). Check round 2 (#738) in the note.
4. **#777 App colour:** a third choice "Pick a colour" — any of the 15 family colours, only on this phone / this
   browser, the member colour does not change (app + web).
5. **#843 Feedback:** one sentence in `account-feedback`: after an app update Daili may show a Rating sheet (Rate
   Daili / Send feedback / Not now), at most once every 120 days.
6. All other Part 005 lines. Tick Part 005.

## Verify (on top of the common checks)
- `dist/help/<loc>.json` carries `lists/stock-scan` and `lists/customer-cards` with `since: 1.19.0` (25 locales); with
  `LIVE_APP_VERSION` 1.18.0 neither has a page.

## Commit
`docs(help): 1.19 open stock scan and customer cards; share gift, delete account, app colour, rating sheet (#813
#656 #777 #843)`, body: help sync 1.19.0 part 2 of 5,
`Prompt: claude-prompts/2026-12-10/005-help-sync-1-19-0-lists-share-account.md`. Push.
