# 001 — What's new 1.18.0 (website, en + de)

## Result
Added the `v1-18-0` block to `changelog/whats-new.en.html` and `changelog/whats-new.de.html`, directly under the "releases" comment. Only those two files changed. No sub-agents were used.

## English block
Daili 1.18.0 · 30 November 2026
- Exercise: short home workouts and yoga without any equipment. A little sloth shows each exercise, every one has a demo video, a timer with a voice leads you through, and quiet music (Happy, Calm or Drive) plays while you move.
- Habits: your buddy comes alive in short moving clips when you tap it or tick a habit – on Wi-Fi they load by themselves. There is also a new full-screen Focus timer where your buddy keeps you company, on iPhone also on the Dynamic Island and the lock screen.
- Recipes: "Cook with what we have" – say or photograph the food you have and see which recipes fit, plus new ideas. Share a TikTok link and Daili makes the recipe from the text under the video, and you can import all your recipes from Paprika.
- Calendar: Google events keep their Google colour, meals get a usual time and show in the calendar, and the new shift plan lets you plan your shifts. On iPhone your next event counts down on the Dynamic Island.
- Home: choose Large, Medium or Small tiles, Today opens as a sheet, and Read aloud reads your day in more natural sentences.
- Also new: steps in to-dos, "Make a copy" for lists, the four Quick add widget buttons, a time wheel or round clock, save a bill before you know the amount, chore turn order and month view, reminders on Android phones without Google services. Plus smaller fixes and polish.

(The file uses typographic quotes and dashes.)

## Checks
- Forbidden-word grep (both blocks, case-insensitive): 0 hits. A first German draft matched "tipps" inside "antippst"/"tippst", so I reworded it to "berührst".
- `npm run build`: OK, 3759 pages, detector OK, help search OK. Run in the foreground, twice.
- Stop conditions: store-listings file exists, no `v1-18-0` before, tree clean apart from planning docs and `static/assets/img/photos/` (left alone, never staged).
- Sub-agent model: the prompt said claude-opus-5-5, the run instruction said claude-sonnet-5-5. No sub-agent was started, so it did not matter.

## Commits
- Planning docs: 41ed6555 `docs(plan): sync planning docs`, pushed.
- Changelog: 7464150d `docs(changelog): 1.18.0 what's new`, pushed.
- Report commit: `docs(report): 001-whats-new-1-18-0` (SHA in git log), pushed.

## Not deployed
No `deploy.sh`, no deploy build. Ammar deploys the website before he submits the app.

## Help impact
none

DONE
