# AGENTS.md

## Cursor Cloud specific instructions

### What this is
FreshFitAI is a single Expo SDK 49 / React Native 0.72 app written in TypeScript. It is a Phase-1 MVP that runs entirely on in-memory mock data (`src/mockData.ts`) — there is no backend, no network calls, and no database. The `supabase_schema.sql` file is a planned (not yet wired) schema and is not needed to run or test the app.

### Running the app
- Best target in the cloud VM is **web**: `npm run web` (serves at `http://localhost:8081`). Metro bundles on first request.
- `npm start` runs the Expo dev server (QR for Expo Go); `npm run android` / `npm run ios` require an emulator/simulator, which is not available in the cloud VM.
- Setting `CI=1` disables Metro watch/reload (useful for one-off bundling); omit it for normal hot-reload development.
- On web, react-native-web renders raw strings inside a `<View>` as plain DOM text, so the few "text directly in a View" spots in the screens do NOT crash on web (they would on native).

### Standard commands (see `package.json` scripts)
- Lint: `npm run lint` — config is `.eslintrc.js`.
- Type-check: `npm run type-check` (`tsc --noEmit`).
- Tests: `npm test` (Jest + jest-expo). There are currently no test files in the repo, so it exits non-zero with "No tests found" unless run with `--passWithNoTests`.

### Known pre-existing issues (not environment problems)
- `npm run type-check` and `npm run lint` report numerous pre-existing errors in the screen code (unused imports, `style` props passed to `Card`/`PrimaryButton` which don't accept them, etc.). These do not block Metro bundling because Babel strips types without checking.
- `ProfileScreen` and `ConnectedAppsScreen` have hard runtime bugs (references to undefined `TouchableOpacity` / `settingsIcon`) and will crash if those tabs are opened. `Home`, `Fridge`, `Meals`, and `Track` render on web.
