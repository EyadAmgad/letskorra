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
| 1 Small fixes | Built 2026-12-23, checked in the browser only |
| 2 Share matches between phones (Supabase) | **Next**; needs the user's Supabase account |
| 3 WhatsApp list, repeat, who paid, guests, real pitches | Not started; needs the user's real pitches |
| 4 Web link and APK for friends | Not started; needs the user's Expo account |

Step 1 notes:
- The web has its own bottom tab bar (`(tabs)/_layout.web.tsx`); phones keep the system one. Add a new tab to both files.
- Screens opened from a link show Home instead of Back (`app/_layout.tsx`).
- Leaving asks inside the match screen, because `Alert` does nothing on the web.
- To check on a phone: the Home button from a link, and Latin names in Arabic.

Men only (user's choice, 2026-12-23): the audience field, its labels and the women's sample match and players are removed.

## Open items

- The GitHub repository is going public for the user's resume (asked 2026-12-23): never commit keys, the group code, or friends' names and phone numbers.
- README and its screenshots were refreshed 2026-12-23; update them when the look or features change.
