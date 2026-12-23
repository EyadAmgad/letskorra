# LetsKorra — Mobile App Structure and UX

## 1. Repository layout (monorepo, pnpm workspaces)

```
letskorra/
  apps/
    mobile/          Expo app
    api/             NestJS API and worker
  packages/
    contracts/       Zod schemas, types, error codes
    config/          shared tsconfig, eslint
  docs/              (planning documents may move here)
```

One repository keeps the API contract and the app changing together. A pitch-owner web app joins as `apps/owner-web` in Phase 4.

## 2. Mobile structure

```
apps/mobile/
  app.config.ts
  eas.json
  src/
    app/                          Expo Router: thin route files only
      _layout.tsx                 providers, auth gate, splash
      onboarding.tsx
      (auth)/sign-in.tsx  verify-phone.tsx  complete-profile.tsx
      (tabs)/
        _layout.tsx
        index.tsx                 Home / Discover
        pitches.tsx               map and list
        create.tsx                opens the create flow
        my-matches.tsx
        profile.tsx
      matches/[id]/index.tsx  manage.tsx  edit.tsx
      matches/new.tsx
      pitches/[id].tsx
      players/[id].tsx
      teams/                      Phase 3
      notifications.tsx
      settings/
      m/[code].tsx                deep-link resolver
    features/
      auth/  profile/  matches/  pitches/  notifications/  moderation/
        api/         query and mutation hooks
        components/
        hooks/
        model/       mappers, pure logic
        index.ts     public surface
    components/ui/   Button, Input, Card, Sheet, EmptyState, ErrorState, Skeleton
    lib/             apiClient, auth, i18n, location, notifications, analytics, env
    theme/           colors, spacing, typography
    locales/ar.json  en.json
```

Conventions:
- Routes compose features; no business logic in `src/app`.
- A feature imports another only through its `index.ts`; `components/ui` imports no feature.
- No raw `fetch` in components.
- Every data screen handles loading (skeleton), empty (with an action), error (with retry) and offline.
- All text through i18n; logical styles (`marginStart`, not `marginLeft`).

## 3. Libraries

| Library | Why |
|---|---|
| `expo-router` | Required; typed file-based routes and deep links |
| `@tanstack/react-query` | Server state: cache, retry, invalidation, offline persistence |
| `zustand` | Small client state (filters, create-match draft). Never copy server data into it |
| `react-hook-form` + `zod` | Forms with the same schemas as the API |
| `@supabase/supabase-js` | Auth only; no table access |
| `expo-secure-store` + encrypted storage | A session can exceed SecureStore's comfortable size: keep an encryption key in SecureStore and the encrypted session in local storage |
| `expo-apple-authentication`, Google sign-in library | Native social sign-in |
| `react-native-maps` (+ `supercluster` if markers crowd) | Map |
| `expo-location` | Foreground location only |
| `expo-notifications`, `expo-device` | Push (needs a development build) |
| `expo-image`, `expo-image-picker`, `expo-image-manipulator` | Cached images; resize before upload |
| `expo-localization`, `i18next`, `react-i18next` | Arabic and English |
| `expo-linking` | Deep links, open external maps, dial, WhatsApp |
| `date-fns` + `date-fns-tz` | Time-zone-safe formatting |
| `@sentry/react-native`, `posthog-react-native` | Crashes and funnels |

Styling: React Native `StyleSheet` with theme tokens; no styling framework until it earns its place. Verify each library's compatibility with the chosen SDK using `npx expo install` and `expo-doctor`.

**SDK:** SDK 58 is the latest stable (October 2026); SDK 59 is in beta with stable release planned for early January 2027 ([changelog](https://expo.dev/changelog/sdk-59-beta)). Use 59 if it is stable and libraries support it when Phase 0 setup starts, otherwise 58.

## 4. State, API and auth

- **API client:** one wrapper that adds the token, `Accept-Language`, app version and idempotency key, refreshes once on 401, and turns problem responses into a typed `ApiError`.
- **Query keys:** a factory per feature. Refetch on screen focus and when a related push arrives. Optimistic updates only for reversible actions (mark read), never for joining.
- **Auth states:** `loading` → `guest` → `signedIn` (→ `needsPhone` / `needsProfile` only when an action requires it). A guest's intended action is remembered and resumed.
- **Permissions:** ask for location and notifications at the moment of value, with an explanation; the app works if refused (choose an area manually).
- **Errors:** root error boundary plus one per route group; map error `code` to translated text.
- **Environment:** `app.config.ts` reads `APP_ENV`; only `EXPO_PUBLIC_*` values reach the client and are all public; validate them with Zod at start-up. Separate app IDs for development, preview and production so they install side by side.

## 5. Navigation

Bottom tabs:

| Tab | Content |
|---|---|
| **Home** | Upcoming matches near the chosen area, filters, list/map toggle; bell icon for notifications |
| **Pitches** | Map and list of venues |
| **➕ Create** | Primary action, centre |
| **My Matches** | Upcoming, requests, past; Teams segment added in Phase 3 |
| **Profile** | Profile, stats, settings |

Five tabs stay stable across phases. In Arabic the order mirrors.

## 6. Screens

| Screen | Key content and actions |
|---|---|
| Splash | Restore session, check minimum version |
| Onboarding | Language, area, 2 short value slides; skippable |
| Sign in | Apple, Google, email code |
| Verify phone | Shown only when needed |
| Complete profile | Name, birth date, positions, level (with plain descriptions) |
| Home | Match cards: time, place, format, spots left, price, level, audience |
| Match details | Info, roster, join/leave/waitlist, share, group link and map directions (confirmed only), report |
| Create match | 3 steps: where and when → players and money → who can join; "repeat last" |
| Manage match | Requests, roster, guests, payments, attendance, cancel |
| Pitches | Clustered pins, bottom-sheet cards, filters (format, surface, price, facilities) |
| Pitch details | Photos, price range, hours with "last verified", call, WhatsApp, directions, create match here, "report wrong info" |
| Notifications | Grouped, deep-linked |
| Profile | Matches played, attendance ("18 of 19"), history |
| Settings | Language, alerts, blocked users, privacy, delete account |
| Teams, Team details | Phase 3 |
| Nearby players | Phase 3: opt-in users, coarse distance, invite only |
| Booking | Phase 4 |

## 7. Visual direction

Pitch-green accent on neutral surfaces, high contrast for outdoor use, dark mode, large tap targets, an Arabic typeface designed for UI. The most visible number on a match card is **spots left**.
