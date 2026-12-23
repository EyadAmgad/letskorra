# LetsKorra

A football match organizer for Egypt: find a match, join it, or create your own.
React Native demo built with Expo, in English and Arabic.

> **Demo scope:** all data is sample data stored on the device. There is no backend or sign-in,
> so two devices do not see each other's matches.

| Matches | Match details | Create | Arabic |
|---|---|---|---|
| ![Matches](docs/screenshots/home.png) | ![Match details](docs/screenshots/match.png) | ![Create](docs/screenshots/create.png) | ![Arabic menu](docs/screenshots/menu-ar.png) |

*Screenshots are from the web build.*

## Features

- Match list with format and availability filters
- Match details with roster, join, leave and share
- Create a match in three steps, with a preview before publishing
- My Matches (upcoming and past)
- Pitch directory with call, WhatsApp and directions
- Side menu with profile, dark mode, and English / Arabic with right-to-left layout
- Changes are saved on the device

## Stack

React Native, Expo SDK 58, TypeScript, Expo Router, Zustand (saved with AsyncStorage).

```
my-app/src/
  app/             routes only
  features/        matches, menu, pitches, players, profile
  components/ui/   shared components
  lib/             translations and formatting
  theme/           colors and spacing
```

The plan for the full product (backend, database, roadmap) is in [docs/](docs/).

## Run it

```powershell
conda create -p ./.conda --file conda-win-64.lock   # first time only
conda activate ./.conda
cd my-app
npm install
npx expo start
```

## Publish

From `my-app/`, with a free Expo account:

```powershell
npx eas-cli@latest login

# web link
npm run build:web
npx eas-cli@latest deploy --prod

# installable Android APK
npx eas-cli@latest build --platform android --profile preview
```

## Known limits

- Joining is instant; there is no approval or waitlist.
- Venues are invented and their phone numbers are deliberately invalid.
- Expo Go ignores forced right-to-left, so parts of the navigation can stay left-to-right in Arabic.
