# Help "Where are my vault files" + blog lines: no longer true for shared folders

## Why
Follow-up of `2026-12-06/001-privacy-vault-sharing` (read its report first, part "Found but NOT
changed"). Vault sharing is live: a shared Documents folder or Photos album sends its files,
end-to-end encrypted, through our storage for at most 30 days. The privacy policy and the home
page say so since `2b354d60`. These places still claim that NO vault file is ever uploaded or
shared, and they now clash with the visible help article `vault-sharing`:

1. `help/en/vault/where.md` (+ its translations): the summary says "daili never uploads them or
   shares them with your family"; the body says "stays on this phone, and nowhere else" and
   "nothing is sent to daili's servers".
2. `site.config.mjs`, the blog CTA lines (about lines 319, 354, 396, 502, 571, 615, 688, 840,
   1126, 1196 — grep, the numbers may have moved): "on your device only — never uploaded to our
   servers, and not part of any backup we hold".
3. `blog/family-app-children-data.en.html` about line 51: link text "never leaves the device"
   (and the same sentence in the other languages of that post, if they exist).

## Requirements
1. Make each place true with the SMALLEST change. The rule to write: a folder or album that is
   not shared stays only on the phone; a folder or album you share with your family travels
   end-to-end encrypted, daili cannot open it, and it waits on our server for at most 30 days.
   Use the words of the new privacy paragraph (`legal/privacy.en.html`, `id="vault-sharing"`)
   and of `content/en.json` `faq.items[13].a` — do not invent new facts.
2. `help/en/vault/where.md`: fix the summary and the body lines; add ONE short line that points
   to the sharing article (the way help articles link to each other in this repo). Keep the
   article's length and tone; set `updated` to today. Same change in every translation of the
   article (translate from the English; sub-agents allowed, wait for all of them).
3. `help/en/vault/photos.md` line 29 ("they are only on this phone, and only you see them"):
   check that it clearly speaks about a PRIVATE album. If a reader could take it for every
   album, add two or three words; else leave it and say so in the report.
4. The blog CTA lines and the blog link text: the same smallest fix in every language the line
   exists in. A marketing line may stay short, e.g. "on your device — shared only if you choose,
   and then end-to-end encrypted". It must not say "never uploaded" without the "unless shared" part.
5. Grep the whole repo once more (not `claude-*`, `node_modules`, `dist`) for "never upload",
   "never leave", "only on this phone", "nowhere else", "nie hochgeladen", "verlassen … nie" and
   list in the report every hit and whether it is true as it stands.
6. Only help, blog and `site.config.mjs` change. `legal/**`, `content/*.json`, `tools/**`: no change.

## Build
`npm run build` and `npm test` pass.

## Commit & push
`docs(help,blog): vault files stay on the phone unless you share a folder (#283 #379)`; body
includes `Prompt: claude-prompts/2026-12-06/002-vault-sharing-help-where-and-blog-lines.md`.
**Push now.** A push does NOT put the website live — do not deploy.

## Report
`claude-reports/2026-12-06/002-vault-sharing-help-where-and-blog-lines.md` (file-write tool;
check `wc -c` is not 0): EN old → new for every changed line, the grep list of requirement 5,
the locales done, build result, commit SHA, push result, `## Help impact`.
Trap: do not start a line with "status" that also holds the word "blocked" unless the run
really is blocked.
