# Help: the getting-started checklist has three rows (#473)

## Goal

The app shows a "Get started with daili" checklist on a new account's Home. Its rows come from this website:
every English help article with `checklist: <order>` + `checklistDoneIf: <key>` in its front matter is one row
(`tools/help-lib.mjs`; translations take these two keys from the English article, so they are only in
`help/en/`). Today there are six rows. Ammar (2026-11-29) wants three: add an event, add a shopping item, add
the widget. The first run of the app already asks for the invite and for notifications, and a birthday is not a
first step.

Done = `dist/help/<every language>.json` has exactly three `checklist` rows, in this order: `calendar-add-event`,
`lists-shopping`, `anywhere-widgets`.

## Scope

- In: the front matter of six files in `help/en/` (below). Nothing else.
- Out: every article body, every translation file, `tools/`, `build.mjs`, `site.config.mjs`, `LIVE_APP_VERSION`,
  the `updated:` line of any article (the translations' `translatedFrom` hangs on it — do not touch it).

## Requirements

1. **Remove** the two lines `checklist: …` and `checklistDoneIf: …` from:
   - `help/en/family/invite.md` (was 1, `hasOtherLoginMember`)
   - `help/en/notifications/turn-on.md` (was 3, `notificationsOn`)
   - `help/en/birthdays/add.md` (was 5, `hasCelebrations`)
   Keep every other line of these files as it is (the tip keys `tipTitle` … stay — tips are another thing).
2. **Renumber** the three that stay (keep their `checklistDoneIf`):
   - `help/en/calendar/add-event.md` → `checklist: 1` (`hasEvent`)
   - `help/en/lists/shopping.md` → `checklist: 2` (`hasListItem`)
   - `help/en/anywhere/widgets.md` → `checklist: 3` (`hasWidget`)
3. Check `help/en/start/home.md`: its sentence about the checklist ("A new account also gets a **Get started
   with daili** checklist. **Hide this list** removes it for good.") stays true — change nothing there. If any
   English help text names the NUMBER of checklist rows or one of the three removed rows as a checklist step,
   do not edit it: name the file and line in the report.

## Constraints

- 🔴 Do not deploy (`./deploy.sh` is Ammar's step).
- Other chats may have uncommitted or untracked work on disk (for example `static/assets/img/photos/`,
  `help/routes-allowlist.json`): do not commit it, do not undo it. `git add` only your six files and your report
  by path, never `git add -A`.
- If a check fails for a reason that is not yours (another chat's half-done file), do not "fix" that file: say
  so in the report with the exact output.
- In the report, never put the word "status" and the word "blocked" on one line unless you really are blocked.

## Verify

- `npm run check:help` and `npm run build` green (FOREGROUND, wait for them).
- Proof, paste the output into the report:
  `node -e "for (const l of ['en','de','ja','zh-Hans']) { const j = JSON.parse(require('fs').readFileSync('dist/help/'+l+'.json','utf8')); console.log(l, j.checklist.map(c => c.order + ':' + c.article + ':' + c.doneIf).join(' | ')); }"`
  → each line: `1:calendar-add-event:hasEvent | 2:lists-shopping:hasListItem | 3:anywhere-widgets:hasWidget`.
- `/usr/bin/grep -rn "^checklist" help | wc -l` → 6 (three articles × two lines), all under `help/en/`.

## Commit & push

- `docs(help): the getting-started checklist has three rows — event, shopping item, widget (#473)`; body names
  `Prompt: claude-prompts/2026-11-29/002-checklist-three-rows.md`.
- **Push now.** If pushing fails, stop and report (never force). **No deploy.**

## Report

- `claude-reports/2026-11-29/002-checklist-three-rows.md`: the six front-matter changes, the proof output, any
  English text that names the old rows (Requirement 3), SHA, pushed.
- `## Open items for the owner`: `./deploy.sh` in `daili-website` makes it live. Every app version reads the
  help file from the website and keeps a copy for 24 hours, so all users get the short list within a day — no
  app release needed.
