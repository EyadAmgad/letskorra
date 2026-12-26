# LetsKorra

A mobile app for organizing football matches with friends in Egypt: find a match, join it, or create your own.
One React Native codebase for Android, iOS and the web, in English and Arabic.

| Matches | Match details | Create a match | Arabic, dark mode |
|---|---|---|---|
| ![List of matches with dates, prices and spots left](docs/screenshots/home.png) | ![Match details with time, place and players](docs/screenshots/match.png) | ![Last step of creating a match, with a card preview](docs/screenshots/create.png) | ![The match list in Arabic, right to left, in dark mode](docs/screenshots/home-ar-dark.png) |

*Screenshots are from the web build.*

> **Status:** working demo. Matches, players and pitches are sample data saved on the device, so two devices
> do not see each other's matches yet. Sharing them through Supabase is the next step in the [roadmap](docs/DEVELOPMENT_ROADMAP.md).

## Features

- Match list with filters for format and free spots
- Match details with the player list, join, leave and share
- Create a match in three steps, each with its own validation, and preview the card before publishing
- My Matches, upcoming and past
- Pitch directory with call, WhatsApp and directions
- English and Arabic with a full right-to-left layout, in light and dark mode

## Technical highlights

- **Right-to-left done properly:** layouts mirror in Arabic, Latin names still line up, and the price field accepts Arabic and Persian digits ([digits.ts](my-app/src/lib/digits.ts)).
- **Feature-based structure:** routes hold no logic; each feature keeps its own components and model.
- **Browser walkthrough without a test framework:** Node scripts drive Chrome through the DevTools Protocol. They run about 100 checks across every screen, in both languages and both themes ([check-web](my-app/scripts/check-web/)).

## Stack

React Native, Expo SDK 58, TypeScript, Expo Router, Zustand (saved with AsyncStorage).

```
my-app/
  src/app/             routes only
  src/features/        matches, menu, pitches, players, profile
  src/components/ui/   shared components
  src/lib/             translations, digits and formatting
  src/theme/           colors and spacing
  scripts/check-web/   browser walkthrough
```

## Run it

You need Node.js.

```sh
cd my-app
npm install
npx expo start
```

Press `w` for the browser, or scan the QR code with Expo Go.

### Checks

From `my-app/`, with Chrome installed (outside Windows, set `CHROME` to its path):

```sh
npx tsc --noEmit
npx expo-doctor
npx expo export --platform web --output-dir ../.cache/check/web
node scripts/check-web/run.mjs
```

## Known limits

- Tested in the browser; not yet tested on a physical phone.
- Joining is instant; there is no waitlist.
- Pitches are invented and their phone numbers are deliberately invalid.
- Expo Go ignores forced right-to-left, so parts of the navigation can stay left-to-right in Arabic.

## Planning docs

[DEVELOPMENT_ROADMAP.md](docs/DEVELOPMENT_ROADMAP.md) is the plan being followed. The other files in [docs/](docs/) are
an earlier design study for a larger public product (API, database, architecture). None of that is built.
