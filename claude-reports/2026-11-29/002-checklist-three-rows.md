# Help: the getting-started checklist has three rows (#473)

**Prompt:** `claude-prompts/2026-11-29/002-checklist-three-rows.md`
**Completed:** 2026-11-29 · **Status:** done

## Summary

The getting-started checklist now has three rows: add an event, add a shopping item, add the widget. I removed the `checklist` and `checklistDoneIf` lines from three English articles and renumbered the three that stay. All 25 locales rebuilt with 3 checklist rows. No sub-agents were used.

## Files touched

- `help/en/family/invite.md` — removed `checklist: 1` + `checklistDoneIf: hasOtherLoginMember` (tip keys kept).
- `help/en/notifications/turn-on.md` — removed `checklist: 3` + `checklistDoneIf: notificationsOn`.
- `help/en/birthdays/add.md` — removed `checklist: 5` + `checklistDoneIf: hasCelebrations`.
- `help/en/calendar/add-event.md` — `checklist: 2` → `1`.
- `help/en/lists/shopping.md` — `checklist: 4` → `2`.
- `help/en/anywhere/widgets.md` — `checklist: 6` → `3`.

## Decisions

- Step 0 committed only the untracked prompt file (`fe1dc593`). `static/assets/img/photos/` is another chat's untracked work, so I left it alone and did not commit it. Nothing was held, so I pushed.
- The code commit is separate from this report, because the report needed the commit SHA.

## Verification

```
$ npm run check:help
help OK · 126 article(s) · locale(s) en, de, nl, sv, da, nb, fi, fr, it, es, pt, pl, cs, sk, ro, tr, el, uk, bg, ja, ko, zh-Hans, zh-Hant, th, id · 100 app routes checked

$ npm run build
build OK · 3759 pages · 3728 in hreflang clusters
detector OK · 32 cases · 28 locale(s) built
help search OK · 38 cases · 2 built page(s)

$ node -e "…checklist proof…"
en 1:calendar-add-event:hasEvent | 2:lists-shopping:hasListItem | 3:anywhere-widgets:hasWidget
de 1:calendar-add-event:hasEvent | 2:lists-shopping:hasListItem | 3:anywhere-widgets:hasWidget
ja 1:calendar-add-event:hasEvent | 2:lists-shopping:hasListItem | 3:anywhere-widgets:hasWidget
zh-Hans 1:calendar-add-event:hasEvent | 2:lists-shopping:hasListItem | 3:anywhere-widgets:hasWidget

$ grep -rn "^checklist" help | wc -l
6
```

The 6 lines are all under `help/en/`. Self-correction: none needed.

## English text naming the old rows (Requirement 3)

None found. `help/en/start/home.md:21` ("A new account also gets a **Get started with daili** checklist. **Hide this list** removes it for good.") stays true and is unchanged. No English article names the number of rows or the three removed rows as checklist steps. Other "checklist" hits are about unrelated features (habits Checklist view, notes checklists, a troubleshooting list).

## Commit & push

- **Commit:** `6a8ee574` — `docs(help): the getting-started checklist has three rows — event, shopping item, widget (#473)`
- **Push:** `origin/main` — ok (the report is pushed in a follow-up docs commit). No deploy.

## Help impact

`start-home`: the Get started checklist on a new account's Home shows 3 steps (event, shopping item, widget) instead of 6. The article text is still true.

## Open items for the owner

- Run `./deploy.sh` in `daili-website` to make it live. Every app version reads the help file from the website and keeps a copy for 24 hours, so all users get the short list within a day. No app release is needed.
