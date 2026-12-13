# Rasa — Food & Recipes

Rasa is a React Native recipe discovery app for IN3210 Assignment 2. It uses TheMealDB and implements the **offline-first** twist: the last successfully loaded category list and saved favourites remain available without a connection.

## Run locally

```sh
cd rasa
npm install
cp .env.example .env
npm start
```

On Windows PowerShell, copy the environment file with `Copy-Item .env.example .env`. The example uses TheMealDB's public development key. Expo reads `EXPO_PUBLIC_MEALDB_API_KEY` at bundle time; restart Expo after changing `.env`.

Run on a device with Expo Go or an emulator. On iOS and Android, the auth token uses Expo SecureStore. Browser preview keeps the signed-in state in memory only because browser JavaScript does not provide the same Keychain/Keystore storage; reloading the page signs out. The DummyJSON auth API needs a working internet connection; local recipe data and favourites are available offline after they have been loaded once.

## App flow

1. Register with the form, or log in using a DummyJSON account.
2. Browse TheMealDB categories and open a recipe card.
3. Save or remove a favourite from a card or its details.
4. Open Favourites, turn on airplane mode, and browse the saved list. Home shows its last successfully loaded category list and an offline banner.
5. Restore connectivity; the active recipe list refreshes from TheMealDB.

DummyJSON's `POST /users/add` is a simulated registration endpoint. As permitted by the assignment, successful registration returns the user to Login; it does not create a persistent DummyJSON account. For a demo login, DummyJSON currently documents the seeded account `emilys` with password `emilyspass`; these credentials are documented here for testing and are not embedded in the app.

## Architecture

- `src/features/auth`: Zod validation, React Hook Form screens, DummyJSON API calls, secure session storage.
- `src/features/recipes`: typed TheMealDB API endpoints, category browsing, recipe details and ingredient mapping.
- `src/features/favourites`: Redux state and AsyncStorage persistence for saved recipes and the last successful Home list.
- `src/app`: Redux store, typed React Navigation flows and connectivity state.
- `src/components` and `src/theme`: reusable UI states, fields, buttons, recipe cards and centralized design tokens.

### State management

Redux Toolkit with RTK Query manages remote recipe requests and their loading/error states. A small local-data slice stores favourite snapshots and the Home cache. AsyncStorage persists this recipe data; Expo SecureStore separately stores the DummyJSON token and session profile. NetInfo supplies connection status, and the RTK Query hook starts fetching again when an online-only skipped query becomes active after reconnection.

## Key decisions

1. **RTK Query for recipe requests:** endpoints live beside recipe types and screens consume their loading, error and data states without embedding HTTP code in UI components.
2. **Keep two kinds of storage separate:** recipes and favourites are ordinary local app data, while the auth token uses the platform secure storage required for credentials.
3. **Save useful snapshots:** the Home cache stores its category and last successful list, and favourites store recipe cards. This lets both tabs render offline without replacing good cached data with a failed response.
4. **Details route carries an ID:** the Details screen receives `recipeId` and requests that recipe itself; it can fall back to a local snapshot while offline.
5. **Expo runtime:** the workspace had no existing React Native project. Expo supports the required secure storage, vector icons, navigation and TypeScript setup while keeping device setup straightforward.

## Tests

Three focused Jest tests cover login/registration validation, the favourites reducer, and cached-list selection when the remote response is missing. Run them with `npm test`.

## Screenshots and demo

Add the required Login, Home, Details, Favourites and offline-state screenshots under `docs/screenshots/` before submission. The demo should stay under 3 minutes: show login, browse/details/favourite, restart and offline availability, then narrate navigation, API, Redux, secure/local storage and the offline refresh flow.

## Assignment notes

AI use and one correction are recorded in [AI_USAGE.md](./AI_USAGE.md). The assignment deadline in the supplied PDF is 13 December 2026 at 11:59 PM. Add feature-based commits as each part is completed and publish the repository link required by the assignment.

![alt text](<Screenshot 2026-12-13 215351.png>) ![alt text](<Screenshot 2026-12-13 215245.png>) ![alt text](<Screenshot 2026-12-13 215230.png>) ![alt text](<Screenshot 2026-12-13 215207.png>) ![alt text](<Screenshot 2026-12-13 215152.png>)