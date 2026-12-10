# Help pictures owed — 1.19.0

Written by website prompt `2026-12-10/008` (the help sync's final check) from the "Pictures owed" lists of reports
004–008 and the help list items #844 #792 #701 #533 #538 #682 #709. Input of the app prompt
`../familyplanner-app/claude-prompts/2026-12-10/011-help-pictures-1-19-0.md`, then of website prompt `009`.

- One row per picture, no duplicates. "new: <id>" = a picture the article does not have yet (the id is a proposal;
  the app prompt may pick another and say so in its report). An existing id = re-shoot that picture.
- "(check)" = shoot it and look: re-shoot only if the current picture is no longer true.
- "(optional)" = nice to have; the article is complete without it.
- **manual** = the help-shot harness cannot take it (home-screen / lock-screen widgets, the Watch tool, the wall
  screen in a browser, a notification). Skip in the app prompt; it stays `mediaPending`.
- Demo data = the help-shots demo family (the Bergers: Lena, Emma, Noah …) unless a row says more.
- Alt texts: an existing picture keeps its alt text unless the row says it must change.

| # | Article id | Picture id | What it must show (screen, state, the ringed button) | Route | Demo data it needs |
|---|---|---|---|---|---|
| 1 | chat-basics | new: chat-basics | The chat list with **Family** and one group; then a chat with the **Message** field and "Anna is writing…" under the name. Ring: the Family chat row | /chat, /chat/:id | Chat on; a Family chat and one group with a few messages; a second member typing |
| 2 | chat-children | new: chat-children | A member's sheet from Family with the **May use chat** switch. Ring: the switch | /family | A child with a login |
| 3 | chat-photos-cards | new: chat-photos-cards | The photo preview after **+** (Take a photo / Choose photos), and an event card in a chat. Ring: the event card | /chat/:id | A chat with one shared event card; one demo photo |
| 4 | chat-edit-delete-report | new: chat-edit-delete-report | The long-press menu: emoji pill, Reply, Copy text, Edit, Report, Hide messages from …, Delete for everyone. Ring: the menu | /chat/:id | A chat with an own message and another member's message |
| 5 | start-voice-commands | new: start-voice-commands | Home with the microphone above **+**; the voice sheet with the heard words and the "Change this event?" card (#844). Ring: the microphone, then the card | / | Voice commands on, an adult, one event to change (e.g. Dentist) |
| 6 | contacts-basics | new: contacts-basics | The contact list with ★ Favourites on top, and a contact with Call · Message · WhatsApp · Mail · Route · Share. Ring: the button row | /contacts, /contacts/:id | 5–6 contacts, 2 favourites, one with phone, mail and address |
| 7 | contacts-from-phone | new: contacts-from-phone | The import check list with Type, **Only me** and the save button. Ring: Only me | /contacts/import | A fake phone address book (3–4 entries) |
| 8 | contacts-only-me-and-events | new: contacts-only-me-and-events | An event sheet with the **Contact** chip under **Add**, and an event showing its contact. Ring: the Contact chip | /calendar (event sheet) | One event linked to a contact (e.g. Dentist → Dr. Weber) |
| 9 | lists-wish-lists | new: lists-wish-lists | Own wish list (rows with price, link, photo thumb, "Got it" section); someone else's list with **I buy this** / **You buy this** + **Take back**; New wish list with **For whom?** faces. Ring: I buy this | /lists/:id, /lists/new?type=wish | Two wish lists (own + a child's), 4–5 wishes with price/link/photo, one bought |
| 10 | lists-shopping | lists-shopping (or new: lists-shopping-wishes) | The Shopping screen with the **Wishes** group, and the **+** sheet with its three rows. Ring: the Wishes group | /lists/shopping | Shopping lists + one wish list |
| 11 | lists-shopping | lists-shopping-amount | The add bar now has the microphone; re-shoot, keep the alt text | /lists/:id | Voice commands on |
| 12 | lists-todos | lists-add-details-button | The add bar is lock · details · microphone · arrow. Re-shoot AND fix the alt ("small arrow button before the send arrow" is no longer exact) | /lists/:id | A to-do list, voice on |
| 13 | start-home | start-home | Home with the microphone above **+** (voice on, adult); the week card circled as now | / | Voice commands on, an adult |
| 14 | account-plus | plus-sheet (check) | The Plus sheet: re-shoot only if it now lists voice commands | /settings | — |
| 15 | account-preferences | account-app-colour | The Appearance sheet with **App color**: daili green · My color · Pick a color (15 swatches open). The alt text must name the third choice | /settings | — |
| 16 | account-delete | new: account-delete-reasons (optional) | Step 1 "Why are you leaving?" with the 6 answers and **Skip this question** (the current `account-delete` shot stays true) | /settings/profile | — |
| 17 | account-share-gift | new: account-share-gift | The share page, plus the gift sheet "A gift from …" with Day 1 ✓ · Day 2 · Day 3 · Gift. Ring: the share link button | /settings/share | A family with a gift code; one friend joined |
| 18 | lists-stock-scan | new: lists-stock-scan | A stock list sorted by place with **Use soon** on top and dates on rows; the scan screen with **Save · next**. Ring: Use soon | /lists/:id | A stock list with places and best-before dates (one due soon) |
| 19 | lists-customer-cards | new: lists-customer-cards | The Shopping screen's **Customer cards** row, the cards grid, and the big card at the till. Ring: the Customer cards row | /lists/shopping, /customer-cards, /customer-cards/:id | 3–4 fake customer cards (no real shop logos) |
| 20 | account-feedback | new: account-feedback-rating (optional) | The Rating sheet "Made by a family" with Rate Daili / Send feedback / Not now | (after What's new) | — |
| 21 | start-today | start-today | The round 2 Today sheet: birthday line on top, a "… free" row, "Now · … left", a meal picture, to-do chips, the Habits group, the Shopping row; the gear next to the X (#538). The alt text "The weather card at the top is circled." must change with it | /today | A day with a birthday, 2–3 events with a gap, a planned dinner with a photo, untimed to-dos, habits, a shopping list |
| 22 | calendar-phone-calendars | calendar-link-only-me | The link sheet opened from the **Add from a link** row, **Only me** switch circled (#792) | /calendar/settings | — |
| 23 | calendar-phone-calendars, calendar-import | calendar-other-calendars | Calendar settings with the two cards, scrolled to **ADD A CALENDAR** with its rows and tiles (#792). Check both articles' alt texts | /calendar/settings | — |
| 24 | calendar-phone-calendars | calendar-phone-calendars | The phone calendars row / picker in the new layout (#792) | /calendar/settings | Fake phone calendars |
| 25 | family-invite | new: family-home-invite-card (anchor `help.family.homeInviteCard`) | Home with the "Still only you in …?" card, **Invite** circled (#701) | / | An admin alone in a family older than 24 h |
| 26 | calendar-reminders | new: calendar-reminder-snooze (optional, manual) | An event reminder notification with Snooze 15 min / Snooze 1 hour | (notification) | — |
| 27 | calendar-categories | calendar-categories (check) | The ⋮⋮ drag handles must show; re-shoot if the current shot has none | /family/event-categories | — |
| 28 | calendar-views | calendar-views (check) | If the Month shot shows a birthday with the old cake, re-shoot with a birthday chip | /calendar | A birthday in the shown month |
| 29 | birthdays-import | new: birthdays-import-pick (optional) | The Android 17+ intro with **Pick people** | /celebrations/import | — |
| 30 | anywhere-widgets | (mediaPending) **manual** | A home screen with daili widgets in the new look (#709) | / | — |
| 31 | anywhere-widgets-month | (mediaPending, new) **manual** | The Month widget on a home screen (iPhone large; optionally Android see-through) (#709) | / | Events spread over a month |
| 32 | anywhere-widgets-lock-screen | (mediaPending, new) **manual** | An iPhone lock screen with daili circles and boxes (#709) | / | — |
| 33 | anywhere-widgets-settings | (mediaPending) **manual** | The Edit Widget sheet, best of the Calendar widget with **Show** (#709) | / | — |
| 34 | anywhere-watch | watch-shopping (Watch tool) | The shopping page as the list of lists (`tool/watch-shots.sh`, #682). Its alt "The Groceries list on the watch, with Add item at the top." describes level 2: if the new shot shows level 1, change the alt (all languages) | watch | 2–3 shopping lists |
| 35 | anywhere-watch | watch-todos (check, Watch tool) | The To-dos page with mine + nobody's to-dos; the alt "two open tasks, due today and tomorrow" stays true if the shot does (#682) | watch | Own + unassigned to-dos, dated and undated |
| 36 | vault-documents | vault-documents | Glass folders, the tag inside a folder, a document picture, the small scan button above the folder button; the ⋮ on the first folder circled (#533; alt already says "glass folders") | /documents | 3–4 document folders with files |
| 37 | vault-photos | vault-photos | Glass folders with **All photos** first and the thin line on the front photo; the ⋮ on the first album circled (#533) | /photos | 3 albums with demo photos |
| 38 | start-create-family | start-create-family (check) | Must be the "Welcome, {name}!" screen after sign-in with **Create a family or group** circled — not the new first-start tile screen | /onboarding | A signed-in user without a family |
| 39 | start-sign-in | start-sign-in, start-register (check) | If either shot shows the old first-start slides, re-shoot | /login, /register | — |
| 40 | meals-side-recipes | new: meals-side-recipes | A main recipe with a side recipe's title row (picture, name, chevron) in **Ingredients**; ring the side's title row (#646) | /recipes/:id | A main recipe (e.g. Vegetable curry, 4 servings) with 1–2 side recipes linked (Rice, Raita), one side without servings |
| 41 | meals-side-recipes | new: meals-side-recipes-edit | The **Side recipes** section at the end of Edit recipe with two sides and **Add a side recipe**; ring Add a side recipe (#646) | /recipes/:id/edit | Same as row 40 |
| 42 | meals-cook-mode | new: meals-recipe-sideways (optional) | A recipe on a phone turned sideways: thin bar with Cook mode · Plan · ⋮, ingredients left, steps right | /recipes/:id (landscape phone) | A recipe with 6+ ingredients and 4+ steps |
| 43 | habits-tick | new: habits-later-today (optional) | The Habits screen with the "2 later today · Show" line under today's cards; ring the line (#718) | /habits | Two habits with Time of day Evening, shot before 17:00 |
| 44 | habits-rewards | new: habits-reward-limit (optional) | A child's Rewards page with a limited reward ("1 of 2 left today"), or the reward form's **Limit** row; ring the line | /habits/rewards | A repeating star reward with a limit of 2 per day, one used |
| 45 | anywhere-wall-focus | (mediaPending, new) **manual** | The wall's **Focus & Exercise** page with the two cards, and a routine with **Show me how** (wall screen in a browser) | app.daili.app/board?view=focus | A paired wall screen |
| 46 | anywhere-wall-tick | (mediaPending) **manual** | Hand-made photo of a hand ticking a to-do on a wall screen | app.daili.app/board | A paired wall screen |
