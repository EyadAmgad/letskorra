# LetsKorra

Football match organizer for the user and their friends only, not a public product (user's choice, 2026-12-23).
Keep it simple: no stores, no separate server, no paid services. Currently a demo with data on each phone (React Native, Expo SDK 58, TypeScript). The app is in `my-app/`.
Plan: `docs/DEVELOPMENT_ROADMAP.md`. The other planning docs describe a public product and are not followed. Expo rules: @my-app/AGENTS.md

Keep the **Progress** section below up to date after each piece of work.

## Working notes

- Features go in `my-app/src/features/<name>/`; `src/app/` holds routes only.
- Every screen is checked in English and Arabic, light and dark. No gradients or emojis; red is used sparingly.
- Drive C is nearly full: keep installs, caches and temp files on A. Node is in `.conda/`.
- Checks, from `my-app/`: `npx tsc --noEmit` and `npx expo-doctor`. ESLint is not set up.
- Browser walkthrough (`my-app/scripts/check-web/`): from `my-app/`, run
  `npx expo export --platform web --output-dir ../.cache/check/web`, then `node scripts/check-web/run.mjs`.
  It drives the installed Chrome in three parallel parts (create, browse, screens) and takes under a minute.
  Screenshots land in `.cache/check/shots/`; look at them too. `.cache/` is git-ignored.

## Progress

Design upgrade (Phases A to E):

| Phase | Status |
|---|---|
| A Colors, type, icons | Built |
| B Side menu | Built |
| C Match cards and details | Built |
| D Create match in three steps | Built 2026-12-21 |
| E Verify and publish | E1 to E4 done; continues as the roadmap steps |

No phase has been checked on a real phone yet.

### Phase D

- Steps: Where (pitch cards), When (day, time, format), Who (players, price, level, title, card preview).
- After Create the new match's details screen opens (user's choice, 2026-12-21).
- Each step validates its own fields (`model/draft.ts`: `stepErrors`, `firstInvalidStep`). Android back goes to the previous step.
- Checked: type check, `expo-doctor` (20/20), browser walkthrough with no console errors.
- To check on a phone: Android back button, and whether the keyboard hides the price field or the Create button.

### Phase E

E1 to E4 done 2026-12-23: one pushed repository, Arabic digits in the price field (`src/lib/digits.ts`), browser walkthrough
of every screen (93 checks), `tsc` and `expo-doctor` clean. The rest is now in the roadmap steps below.

### Roadmap steps

| Step | Status |
|---|---|
| 1 Small fixes | **Next** |
| 2 Share matches between phones (Supabase) | Not started; needs the user's Supabase account |
| 3 WhatsApp list, repeat, who paid, guests, real pitches | Not started; needs the user's real pitches |
| 4 Web link and APK for friends | Not started; needs the user's Expo account |

Men only (user's choice, 2026-12-23): the audience field, its labels and the women's sample match and players are removed.

## Open items

- A screen opened straight from a link or after a refresh has no back button (match, Profile, How it works, About). Roadmap step 1.
- In Arabic, Latin text such as `LetsKorra` on About and a Latin name in the side menu aligns left (seen on web).
- `docs/screenshots/create.png` shows the old one-page form (replace in Phase E).
