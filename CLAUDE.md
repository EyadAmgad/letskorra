# LetsKorra

Demo of a football match organizer (React Native, Expo SDK 58, TypeScript). The app is in `my-app/`.
Plan: `docs/DEVELOPMENT_ROADMAP.md`. Expo rules: @my-app/AGENTS.md

Keep the **Progress** section below up to date after each piece of work.

## Working notes

- Features go in `my-app/src/features/<name>/`; `src/app/` holds routes only.
- Every screen is checked in English and Arabic, light and dark. No gradients or emojis; red is used sparingly.
- Drive C is nearly full: keep installs, caches and temp files on A. Node is in `.conda/`.
- Checks, from `my-app/`: `npx tsc --noEmit` and `npx expo-doctor`. ESLint is not set up.
- Browser walkthrough (mostly the Create flow so far): from `my-app/`, run
  `npx expo export --platform web --output-dir ../.cache/check/web`, then `node ../.cache/check/walk.mjs`.
  It drives the installed Chrome; screenshots land in `.cache/check/shots/`. `.cache/` is git-ignored.

## Progress

Design upgrade (Phases A to E):

| Phase | Status |
|---|---|
| A Colors, type, icons | Built |
| B Side menu | Built |
| C Match cards and details | Built |
| D Create match in three steps | Built 2026-12-21 |
| E Verify and publish | In progress (E1, E2, E4 done) |

No phase has been checked on a real phone yet.

### Phase D

- Steps: Where (pitch cards), When (day, time, format), Who (players, price, level, title, card preview).
- After Create the new match's details screen opens (user's choice, 2026-12-21).
- Each step validates its own fields (`model/draft.ts`: `stepErrors`, `firstInvalidStep`). Android back goes to the previous step.
- Checked: type check, `expo-doctor` (20/20), browser walkthrough with no console errors.
- To check on a phone: Android back button, and whether the keyboard hides the price field or the Create button.

### Phase E

Task details and "done when" are in the roadmap, section 1.3.

| Task | Status |
|---|---|
| E1 One git repository, pushed | Done 2026-12-23 (`3f4d013` on `origin/main`) |
| E2 Arabic digits in the price field | Done 2026-12-23 (`src/lib/digits.ts`; also Persian digits and `٫`) |
| E3 Wider browser walkthrough | **Next** (Create is covered; Home and details only get a men-only check) |
| E4 Type check and `expo-doctor` | Done 2026-12-23: `tsc` passes, `expo-doctor` 20/20 after 5 patch updates. Rerun before the APK |
| E5 to E9 APK, phone check, web link, README | Not started |

Men only (user's choice, 2026-12-23): the audience field, its labels and the women's sample match and players are removed.

## Open items

- `docs/screenshots/create.png` shows the old one-page form (replace in Phase E).
