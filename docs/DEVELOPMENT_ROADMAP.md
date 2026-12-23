# LetsKorra — Development Roadmap

Revised 2026-12-23. Why it changed: [ROADMAP_REVIEW.md](ROADMAP_REVIEW.md). Progress is tracked in `CLAUDE.md`, not here.

The roadmap has two parts:

1. **[Demo](#part-1--demo)**: finish and publish the interview demo (Phase E).
2. **[Product](#part-2--product)**: the real app, from Phase 0 to the pilot and beyond.

Related: [PRODUCT_REQUIREMENTS](PRODUCT_REQUIREMENTS.md) · [DECISIONS_AND_ASSUMPTIONS](DECISIONS_AND_ASSUMPTIONS.md) · [TECHNICAL_ARCHITECTURE](TECHNICAL_ARCHITECTURE.md) · [DATABASE_DESIGN](DATABASE_DESIGN.md) · [API_SPECIFICATION](API_SPECIFICATION.md) · [MOBILE_APP_STRUCTURE](MOBILE_APP_STRUCTURE.md)

**Priorities used below:** Critical (blocks the next phase) · High (needed for the phase's goal) · Medium (should do) · Low (only if cheap).

**Proposed changes** to earlier decisions are marked **P-xx** (section 2.2). They need the owner's confirmation; then update `DECISIONS_AND_ASSUMPTIONS.md` and `TECHNICAL_ARCHITECTURE.md` to match.

---

## Part 1 — Demo

**Goal:** a React Native demo for interviews, shown on an Android phone and as a web link. It has no backend: sample data lives in the app, and changes are saved on the device.

**Stack:** Expo SDK 58, TypeScript (strict), Expo Router (side menu with tabs), Zustand with AsyncStorage.

### 1.1 What is built (checked in the code on 2026-12-23)

| Area | State |
|---|---|
| Screens | Home with filters; match details with join, leave and share; Create in three steps; My Matches; Pitches with call, WhatsApp and directions; Profile; side menu; How it works; About |
| Design | Phases A–D built: blue and red theme, light and dark, icons, side menu, cards, the three-step Create |
| Languages | English and Arabic. Expo Go ignores forced right-to-left; the screens set `direction` themselves |
| Checks | `tsc` and `expo-doctor` pass; the browser walkthrough covers Create only |
| Not present | Tests, lint, CI, iOS bundle ID, an EAS `development` profile, and a git history (one commit; 63 uncommitted changes; `docs/` is outside any repository) |

### 1.2 Design rules (kept)

Flat colors, no gradients or emojis, red used sparingly, small corner rounding, real icons, and every screen checked in English and Arabic, light and dark.

| Role | Color | Used for |
|---|---|---|
| Blue (main) | `#1546A0` | Buttons, selected chips, active tab |
| Red (accent) | `#C8102E` | Few spots left, Create button, Leave, errors |
| Navy | `#0E1A2B` | Headings, side menu header |
| Off-white | `#F5F4F0` | Background, with white cards |

Decided: after Create, the new match's details screen opens (2026-12-21). Each Create step checks its own fields. Android back goes to the previous step.

### 1.3 Phase E — Verify and publish

**Objective:** a published demo that works on a real Android phone in both languages.
**Depends on:** Phases A–D (built).

| # | Task | Priority | Done when |
|---|---|---|---|
| E1 | Put the whole project in one git repository at the root (docs and app), commit the current state, push to a private remote | Critical | `git status` is clean; the remote has the commit |
| E2 | Convert Arabic-Indic and Persian digits to 0–9 in the price field (open item) | High | `٥٠` is accepted as 50 |
| E3 | Extend the browser walkthrough: Home filters, details join and leave, My Matches, Pitches, switching language and theme | High | Walkthrough passes, no console errors |
| E4 | `npx tsc --noEmit` and `npx expo-doctor` | High | Both pass |
| E5 | Add a `development` profile to `eas.json`; build the `preview` APK | High | APK installs on a real Android phone |
| E6 | Phone checklist on the **APK, not Expo Go** (see below) | High | Every item passes, or has a written known limit |
| E7 | Decide `web.output`: keep `single` unless EAS Hosting needs `static` (check the SDK 58 docs); deploy the web build | Medium | The live link loads every route, including after a refresh |
| E8 | New screenshots, including Arabic; update README (replace `create.png`); record a 1-minute video | Medium | README shows the current design |
| E9 | README "Known limits": Android and web only; kick-offs 08:00–23:00; every match is 60 minutes | Low | Listed |

**Phone checklist (E6),** in English and Arabic, light and dark:
- Arabic: the side menu opens from the right, back arrows point the right way, and the layout stays right-to-left after an app restart.
- Android back inside Create goes to the previous step, then leaves Create.
- The keyboard never hides the price field or the Create button.
- Call, WhatsApp, Directions and Share open the right apps.
- At 130% system font size, cards and buttons do not clip or overlap.
- The Home list scrolls smoothly on a mid-range phone.

**Acceptance:** the APK and the live link work; every checklist item passes or is a written known limit.

### 1.4 What carries over to the product

| Keep as is | Adapt | Throw away |
|---|---|---|
| Theme tokens, `components/ui`, icons | `tr()`: add plural rules for Arabic's six plural forms | `useMatchesStore` as the holder of server data (replaced by React Query) |
| String tables in English and Arabic | `model/spots.ts`, `model/time.ts`: use the venue's time zone and the server's counts | `participantIds` array (replaced by participants with a status) |
| Create step structure and step validation | `model/draft.ts`: shared Zod schema, kick-offs after midnight, 60/90/120 min | Sample data, `persistence.ts` merge logic |
| Feature folders and the "routes only in `src/app`" rule | Price in minor units (piastres) and a currency code | Hardcoded `CURRENT_USER_ID` |

Demo rules (unchanged until Part 2): features in `src/features/<name>/`, routes only in `src/app/`; packages through `npx expo install`; `npx tsc --noEmit` before calling anything done.

---

## Part 2 — Product

### 2.1 Feature prioritization

**MVP**, the minimum that makes an organizer stop counting players by hand in WhatsApp:

| Area | MVP features |
|---|---|
| Account | **Phone-number sign-in only** (P-01); browsing without an account; onboarding (language, area, two value screens, skippable); account deletion |
| Profile | Name, birth date (18+), gender (for men / women / mixed matches), positions, self-rated level with plain-language descriptions, area; initials avatar (P-03) |
| Pitches | Curated directory with list and map, details, "last verified" date, call / WhatsApp / directions, "report wrong info", "create match here" |
| Discovery | List with filters: date, time of day, format, level, audience, has spots, area or distance; honest empty states with "Create one" and "Notify me" |
| Create and manage | Three-step Create; kick-off 00:00–23:30 in 30-minute steps, 60/90/120 min; public or link-only; auto-join or approval; price and payment method; notes; WhatsApp group link; edit with change rules; cancel with a reason; **repeat with the same roster** |
| Roster | Join, request, approve, reject, leave (late-cancel warning), waitlist, guests by name, remove; capacity never exceeded |
| Coordination | Share link with WhatsApp preview and app links; push and in-app notifications; reminders 24 h and 2 h before; area alerts (opt-in, at most 2 a day); T−3 h "match not full" prompt to the organizer |
| After the match | Mark payments and attendance; match history; attendance record on the profile ("18 of 19") |
| Trust | Report and block; per-user limits; admin through scripts and Supabase Studio, with an audit log |
| Platform | Arabic and English with right-to-left layout; dark mode; force-update check; crash reporting; analytics events |

**After the pilot** (in order of expected value; confirm with pilot data):
1. Team balancing: split the roster into two sides by self-rated level and position, then let the organizer adjust.
2. Co-organizers and organizer handover.
3. Squads, then teams: a saved group, then captains, invitations and team matches.
4. Custom match locations (pin plus label, shown only to confirmed players) (P-04).
5. Map view for matches (P-05).
6. Weekly availability ("tell me about Thursday-night 5-a-side matches").
7. Profile photos with the upload pipeline (P-03).
8. Google and Apple sign-in, as recovery and convenience.
9. Calendar export, notification preferences and digests.
10. Opt-in player directory and invitations (coarse distance only).
11. An admin web UI, once manual admin work takes more than about 2 hours a week.

**Future** (needs evidence first): pitch booking and an owner dashboard (gated, Phase 4); online deposits and payments; in-app chat; tournaments and leagues; statistics confirmed by other players; other sports; more countries.

**Will not build:** star ratings of players, a social feed, or fake matches and players to fill empty screens.

### 2.2 Recommended architecture

Most of [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) stands: a modular monolith, business rules in the API, invariants enforced in Postgres, PostGIS, pg-boss, no Redis or websockets at first, Expo Push, Sentry, and PostHog. The changes below make it workable for one developer.

| ID | Proposal | Replaces | Why | Trade-off |
|---|---|---|---|---|
| **P-01** | Phone OTP (SMS or WhatsApp, through Supabase Auth) is the only MVP sign-in | Google, Apple and email sign-in plus a separate phone check | Phone verification is required anyway (D-10): one integration instead of four, one step in the join funnel; with no third-party login, Sign in with Apple is not required | OTP cost on each new device; recycled phone numbers (risk R-07); no fallback if SMS delivery fails |
| **P-02** | **Hono** + `@hono/zod-openapi` on Node LTS for the API | NestJS | The Zod schemas in `packages/contracts` become validation, types and OpenAPI with no adapter; far less boilerplate for one person; the module layering stays | Fewer built-in conventions; layer boundaries are enforced by a lint rule instead of the framework. Keep NestJS if a second backend developer joins |
| **P-03** | No user photo uploads in the MVP; initials avatars; admins add venue photos to Storage directly | Signed-upload, re-encoding and location-stripping pipeline | Removes a whole subsystem and its security surface | Profiles look plainer |
| **P-04** | Curated pitches only in the MVP, plus a "suggest a pitch" form | Custom locations from day one | Removes the hidden-location privacy rules and the map pin picker | Matches at unlisted places are not possible; the team must add pitches quickly |
| **P-05** | Map on Pitches only; matches are a list with area and distance | Map on Home as well | Fewer map screens to build and test (clustering, right-to-left layout, permissions) | Less visual discovery |
| **P-06** | API and worker run in one process until a measurement says otherwise | Two processes "possibly" | One deploy, one log stream | A heavy job can slow requests; watch job time |
| **P-07** | Replace the side menu with five tabs (Home, Pitches, Create, My Matches, Profile); settings move to Profile > Settings | Side menu with four tabs (demo Phase B) | One navigation system; easier to find on iOS; the menu's items are settings anyway | Undoes demo work; **owner decision**, test in the Phase 0 interviews |
| **P-08** | Keep the demo's small `tr()` and add plural rules | i18next (MOBILE_APP_STRUCTURE §3) | It works today and costs no dependency | Translators get no tooling; revisit when a third language arrives |

**System view**

```mermaid
flowchart LR
  App[Expo app: React Query, Zustand for UI state]
  Share[Share page /m/code]
  API[API + worker: Hono, one process]
  Auth[Supabase Auth: phone OTP]
  DB[(Supabase Postgres + PostGIS, app schema)]
  Store[Supabase Storage: venue photos]
  Push[Expo Push]
  OTP[SMS or WhatsApp provider]
  Obs[Sentry, PostHog, uptime check]

  App -- OTP sign-in --> Auth --> OTP
  App -- HTTPS JSON + access token --> API
  Share --> API
  API -- verify token via JWKS --> Auth
  API --> DB
  API -- pg-boss jobs --> DB
  API -- send + receipts --> Push --> App
  App -. public image URLs .-> Store
  App --> Obs
  API --> Obs
```

**How the parts communicate**
- The app talks only to the API (plus Auth for sign-in). There is no table access from the app: app tables live in a non-exposed `app` schema with row-level security on and no client policies.
- Every join, approval, promotion and guest goes through one capacity function inside a transaction that locks the match row (DATABASE_DESIGN §4).
- Requests that create things carry an `Idempotency-Key`. Edits carry a `version`.
- Jobs (reminders, alerts, completion, push receipts) are pg-boss rows created in the same transaction as the change that causes them. Each one is safe to run twice, and its dedupe key is unique per user.
- The app refetches on focus and when a related push arrives. There is no live connection.

**Mobile layers:** `src/app` for routes; `features/*/api` for React Query hooks; `features/*/model` for pure logic; `components/ui`; `lib/api-client` (adds the token, language, app version and idempotency key; retries once after a 401; returns typed `ApiError`s). Zustand holds UI state only: filters and the Create draft.

**Repository:** one git repository holding `apps/mobile` (today's `my-app`), `apps/api`, `packages/contracts` and `docs/`, with pnpm workspaces (D-16). If Metro has trouble resolving packages in the Phase 0 trial, fall back to npm workspaces.

**Database changes on top of DATABASE_DESIGN.md:** `matches.series_id` (repeat and the same roster); `notifications` unique on `(user_id, dedupe_key)`; `matches.co_organizer_ids` waits until after the pilot.

**API additions:** `POST /matches/{id}/repeat`; `POST /matches/{id}/waitlist-offer/accept` (offer inside the cut-off). Price or time edits return the participants who must be notified.

### 2.3 Phases

Estimates are for **one full-time developer with AI help**. Double them for half-time. They are planning numbers, not promises.

| Phase | Outcome | Estimate | Depends on |
|---|---|---|---|
| 0A Decisions and discovery | Name, legal, accounts, area, interviews | 4–8 weeks of waiting, little work; **start now** | — |
| 0B Technical foundation | Repo, CI, tests, builds, trials | 3–4 weeks | Phase E |
| 1 Identity and pitches | Sign-in, profiles, pitch directory | 4–5 weeks | 0B; venue data from 0A |
| 2A Match core | Create, join, capacity, waitlist, guests | 4 weeks | 1 |
| 2B Coordination | Push, reminders, alerts, sharing | 3 weeks | 2A |
| 2C Trust and history | Moderation, attendance, payments, deletion | 2 weeks | 2A |
| L Launch readiness | Store testing, production, legal | 2–3 weeks (Play testing overlaps 2C) | 2B, 2C, 0A legal |
| Pilot | One area, 6–8 weeks, measured | 6–8 weeks | L |
| 3 Retention | Team balancing, squads and teams, co-organizers | 4–6 weeks | Pilot data |
| 4 Booking | Owner calendar, booking requests | 6–8 weeks | 5 venues committed in writing |
| 5 Scale | Measured hardening, second area | Ongoing | Real load |
| 6 Future | Chat, payments, leagues | — | Evidence |

**Time to pilot: about 4–5 months.**

```mermaid
flowchart LR
  E[Demo Phase E] --> B0[0B Foundation]
  A0[0A Decisions] --> P1
  A0 --> L
  B0 --> P1[1 Identity and pitches]
  P1 --> M2[2A Match core]
  M2 --> C2[2B Coordination]
  M2 --> T2[2C Trust]
  C2 --> L[Launch readiness]
  T2 --> L
  L --> Pilot
  Pilot --> P3[3 Retention]
  Pilot --> P4[4 Booking, gated]
```

Every phase ends with the per-phase Definition of Done (section 2.7).

---

#### Phase 0A — Decisions and discovery (start now, alongside Phase E)

**Objectives:** remove the blockers that take calendar time, and confirm the problem.

| Task | Priority | Output |
|---|---|---|
| Name clearance for LetsKorra: trademark, stores, domain, social handles | Critical | Go or no-go before any store upload (the app ID is permanent) |
| Legal advice on PDPL: licence, data protection officer, hosting abroad, minimum age | Critical | Written advice; hosting region confirmed |
| Company status; Google Play and Apple developer accounts (an Apple organization account needs a D-U-N-S number) | Critical | Accounts active |
| Choose the pilot area; start the verified venue sheet (who checked each row and when) | High | 30 venues verified |
| Interviews: 10 organizers, 10 players, 5 pitch managers, **using the demo APK as the prototype** | High | One-page summary; assumptions A-01 to A-07 updated |
| Try three competing apps | Medium | Notes |
| Get OTP quotes for SMS and WhatsApp in Egypt | High | Cost per message, delivery rate |
| Owner decisions: P-01 to P-08 and the open questions in section 2.8 | High | DECISIONS file updated |

**Acceptance:** the "blocking" questions in DECISIONS_AND_ASSUMPTIONS §5 are answered; at least 8 organizers say they would use it next week.

#### Phase 0B — Technical foundation

**Objectives:** a codebase that tells you when you break something, and the risky integrations proven.

**Tasks**
1. Monorepo: move `my-app` to `apps/mobile`; add `apps/api` and `packages/contracts`.
2. Tooling: `npx expo lint` (then fix the lint rule in AGENTS.md), Prettier, an import-boundary rule, and `jest-expo` with React Native Testing Library. **First tests: the demo's `model/` functions.** Vitest for the API.
3. CI on GitHub Actions: type check, lint, tests, `expo-doctor` on every pull request.
4. EAS: `development`, `preview` and `production` profiles with separate app IDs; `APP_ENV` in `app.config.ts`; `ios.bundleIdentifier`; a fingerprint runtime version.
5. API skeleton: Hono, `/health`, Drizzle, first migration, Supabase development project, deployed to an EU host.
6. Docker: move its data location to drive A before installing, or use the cloud development project locally and run Testcontainers only in CI.
7. Upgrade to the current stable Expo SDK (SDK 59 is expected in January 2027) before writing product code.

**Trials** (1–2 days each, each ends in a short written note):
- Phone OTP through Supabase to Egyptian networks: delivery time, cost, and a test number for store reviewers.
- Push end to end on Android and on iOS through TestFlight.
- Switching to Arabic in a development build: right-to-left after a restart, and the reload approach the SDK docs recommend.
- `react-native-maps` with right-to-left layout and the Google key restricted to the app.
- A pg-boss scheduled job; API latency from Egypt.
- Hermes `Intl.PluralRules` for `ar`.

**Deliverables:** a green pipeline, a development build on an Android phone and an iPhone that calls the deployed API, and the trial notes.

**Acceptance:** CI fails a pull request that has a type error, a lint error or a failing test; the development build receives a push on both platforms; the OTP arrives in under 30 s on two Egyptian networks.

**Testing:** at least one unit test per app; the migration applies to an empty database in CI.

#### Phase 1 — Identity, profiles and pitch directory

**Objectives:** a user can sign in and find a real pitch.

**Features:** browsing without an account; phone sign-in; profile; onboarding; pitch list, map and details; Arabic and English; account deletion; admin scripts for venues.

**Tasks**
1. Contracts: Zod schemas for users, profiles, areas, venues and errors (problem+json codes).
2. API: token verification through JWKS; `POST /me/bootstrap`; profile endpoints with the 18+ rule; `users.status` checked on every request.
3. Database: `app` schema lockdown with a CI test; users, profiles, areas, venues, pitches; PostGIS nearby search; a CSV import that records who verified each venue.
4. Mobile: `lib/api-client`, React Query, auth states (`loading → guest → signedIn`, and a guest's intended action resumes after sign-in), encrypted session storage, onboarding, profile, pitches.
5. Rate limits (in memory, one instance), Sentry in the app and API, pino logs with phone numbers and coordinates removed.
6. Analytics: define the event list (`match_created`, `join_requested`, `join_confirmed`, `left_late`, `attendance_marked`, and so on); no personal data in event properties.
7. Force-update check (`426 UPDATE_REQUIRED`).

**Acceptance**
- A new user signs in and completes a profile in under 2 minutes on a mid-range Android phone.
- A birth date under 18 is refused by the API, not only by the app.
- Nearby search returns correct order and radius for fixed test coordinates.
- With location permission denied, the app works by choosing an area.
- The public Supabase key cannot read any app table (CI test).
- Deleting an account removes the phone number, profile and devices.
- Every Phase 1 screen passes the UX rules (section 2.4) in both languages and both themes.

**Testing:** unit tests for validation, age and digit conversion; integration tests for every endpoint, including 401, 403 and suspended users; geo tests; component tests for sign-in and profile forms.

#### Phase 2A — Match core

**Objectives:** an organizer can fill a match, and capacity is never wrong.

**Tasks**
1. Match domain: state machine (published, cancelled, completed; "full" and "in progress" are derived); one capacity function; idempotent create; `version` on edit.
2. Participants: join, request, approve, reject, leave, waitlist, guests, remove, all under a row lock, with idempotency.
3. Change rules: a time or place change notifies confirmed players. A price rise requires them to confirm again; anyone who declines leaves without a late-cancel mark. Capacity cannot drop below the confirmed count.
4. Waitlist: before the cut-off (default 3 h), promote the first in line. Inside the cut-off, offer the spot to the whole waitlist, and the first to accept gets it.
5. Repeat: copy the match into the same series and invite last time's confirmed players.
6. Mobile: Create (reusing the demo's steps), details, manage roster, My Matches; join flow from a guest state.
7. Discovery list with filters and cursor paging.

**Acceptance**
- 50 simultaneous joins on a 10-player match leave exactly 10 confirmed, with no duplicates.
- Leaving promotes exactly the first waitlisted player (before the cut-off).
- Retrying a create request does not create a second match.
- A kick-off at 00:30 shows on the right day in Arabic and English, using Cairo time, including on daylight-saving change dates.
- A blocked user cannot see or join the blocker's matches.

**Testing:** a state-transition table test for every status pair; concurrency tests against real Postgres; an authorization matrix (role × endpoint); Maestro flow create → join → leave.

#### Phase 2B — Coordination

**Tasks:** device tokens; push sending with receipt processing and removal of dead tokens; in-app inbox; reminders 24 h and 2 h before kick-off, rescheduled when the match is edited; area alerts (opt-in, at most 2 a day, quiet hours); the T−3 h prompt to the organizer; share page with Open Graph tags; Android app links and iOS universal links; deep links from notifications; notification text rendered in the recipient's language.

**Acceptance**
- Cancelling notifies each participant once and stops their reminders.
- A WhatsApp-shared link shows a preview and opens the right screen in the app, or the store if it is not installed.
- Notifications open the right screen from a cold start.
- No user gets more than 2 area alerts a day.

**Testing:** job tests with a fake clock, including daylight saving and Ramadan night hours; a push contract test with a mocked Expo Push; manual link checks on Android and iOS.

#### Phase 2C — Trust and history

**Tasks:** report and block (block filtering applied in every query); per-user limits (5 upcoming matches, 20 joins a day, stricter for new accounts); payment and attendance marks (editable for 72 h, visible to that player); history and attendance record; account deletion that hands over or cancels organized matches; admin scripts with an audit log.

**Acceptance:** limits return `429` or `422` with translated messages; a reported user can be suspended and is refused with a valid token; deleted users show as "Deleted player" in others' history.

**Testing:** privacy assertions on every response (no phone numbers, no exact coordinates of other users); block matrix tests.

#### Phase L — Launch readiness

- [ ] Legal requirements met; privacy policy and terms in Arabic and English.
- [ ] Production environment; daily backups; **restore drill done and timed**.
- [ ] Alerts: error rate, API down, failed jobs, daily OTP spend.
- [ ] Security review against section 2.5.
- [ ] Store listings, privacy declarations, a reviewer test phone number.
- [ ] Google Play closed testing (new personal accounts have needed 12 testers for 14 days; check the current rule), **started during 2C**.
- [ ] TestFlight build tested on a real iPhone.
- [ ] 30 venues verified; 15 organizers recruited; a WhatsApp support channel.
- [ ] Who handles moderation, and the response time (for example, reports reviewed within 24 h).
- [ ] Pilot dashboard: fill rate, repeat organizers, no-shows, time to answer join requests.

#### Pilot

Run 6–8 weeks in one area. Review the success measures in PRODUCT_REQUIREMENTS §11 every week. Fix pilot problems before adding post-MVP features. **Stop or rethink** if fewer than 8 organizers use it weekly after 8 weeks.

#### Phase 3 — Retention (after the pilot)

**Features, in order:** team balancing; co-organizers and handover; squads, then teams (roles, invitations, team matches); weekly availability; custom locations; then whatever pilot data supports.
**Acceptance:** exactly one captain at all times; only captains and admins manage members; balanced sides differ by at most one level-point on average; invitations are limited per day.
**Testing:** role matrix; captain-transfer edge cases; property tests for the balancing algorithm.

#### Phase 4 — Pitch booking (gated)

**Entry condition (unchanged):** at least 5 venues commit in writing to record **all** bookings, including phone and walk-in ones. Otherwise do not build it.
Scope and acceptance are unchanged from the earlier plan: `venue_staff` roles, computed availability, the exclusion constraint, hold expiry, manual deposit confirmation, an owner web dashboard, and owner notifications (WhatsApp may matter more than push). Two simultaneous requests for one slot: one succeeds, the other gets `SLOT_UNAVAILABLE`. Midnight-crossing hours and daylight-saving changes compute correctly.

#### Phase 5 — Scale (only when measured)

Load test at 10× the observed peak; review indexes from slow queries; split the worker; add Redis for rate limits and queues; read replica; external security test; a playbook for opening a second area.
**Acceptance:** p95 targets met under load; crash-free sessions at least 99.5%; restore within 4 h proven.

#### Phase 6 — Future

Each item needs evidence first: chat, online deposits (Paymob, Fawry, wallets; InstaPay is a transfer network, not a checkout), tournaments, statistics, padel, more countries.

### 2.4 UX rules (every screen must pass)

| Topic | Rule |
|---|---|
| States | Every data screen has a loading skeleton, an empty state with an action, an error state with retry, and an offline banner over cached data |
| Feedback | Successful actions show a short confirmation; errors come from translated error codes, never server text |
| Confirmation | Ask before leave (show the late-cancel warning), cancel, remove a player and delete the account; never ask before join |
| Forms | Each step checks its own fields; errors appear next to the field; digits are converted; input survives going back |
| Layout | Start/end spacing, not left/right; icons that point a direction flip in Arabic; text in both languages fits at 130% font size |
| Accessibility | Screen-reader labels on icon buttons; AA contrast in both themes; 44 pt touch targets; no information carried by color alone (the red "nearly full" bar also says "2 left") |
| Motion | Short and functional (screen changes, sheets, press feedback); respect the system "reduce motion" setting |
| Design system | Use `components/ui` and theme tokens; a new pattern used twice becomes a component |
| Permissions | Ask for location and notifications at the moment they help, with an explanation; the app works if refused |

### 2.5 Security and privacy checklist

Expands TECHNICAL_ARCHITECTURE §7. Checked in Phase L and on every release:

- Tokens: short-lived access tokens, rotating refresh tokens, the session encrypted on the device, and the service-role key never in the app or the repository.
- Authorization: an ownership or role check in every use case, and a test per endpoint for 401, 403 and another user's resource.
- Input: strict Zod schemas that reject unknown fields; paging and radius limits; only `https://chat.whatsapp.com/` group links accepted.
- Abuse: OTP limits per number, per IP and on daily spend; only supported country codes; per-user limits; share codes long enough, with rate limits, to resist guessing.
- Location: foreground permission only; the device position is not stored; distance shown in bands.
- Personal data: phone numbers are never returned to other users; age is shown as a band; logs and analytics hold no phone numbers or coordinates; a retention schedule exists; data export and deletion work.
- Secrets: kept in the host's and CI's secret stores; map keys restricted by package name and signing certificate.

### 2.6 Testing strategy

| Level | Tool | Why this tool | Covers | When |
|---|---|---|---|---|
| Unit (app) | Jest + `jest-expo` | The preset Expo supports for React Native | `model/`, formatting, digits, plurals | Every commit |
| Unit (API) | Vitest | Fast, native TypeScript and ESM | Domain rules, state machine | Every commit |
| Components | React Native Testing Library + MSW | Tests what the user sees; MSW fakes the API | Forms, states, error mapping | Every pull request |
| API integration | Vitest + Testcontainers (PostGIS) | Real Postgres for locks and constraints | Endpoints, concurrency, jobs | Every pull request (in CI) |
| Authorization | Test-signed tokens | No auth server needed | Role × endpoint matrix | Every pull request |
| End to end | Maestro on preview builds (local Android emulator, or EAS Workflows' Maestro job) | Simple YAML flows, works on both platforms | Critical journeys, deep links | Before each release |
| Manual | Device checklist (Phase E list, extended) | — | Low-end Android, iPhone, Arabic, slow network, push | Each release |

Coverage goal: every domain rule and every authorization path, with no blanket percentage target.

### 2.7 Definition of Done

**A task is done when:** it meets its acceptance criteria; type check, lint and tests pass in CI; new logic has tests; it was checked in English and Arabic, light and dark; it is committed; and `CLAUDE.md` progress is updated.

**A phase is done when:** every task is done; its tests are in CI; a preview build was tested on a real Android phone (and on an iPhone from Phase 2B); the affected docs match the code; known limits are written down.

**The app is production-ready when:**
- Every MVP feature in section 2.1 passes its acceptance criteria on Android and iOS.
- Concurrency, authorization and privacy tests pass in CI.
- The security checklist (section 2.5) has been reviewed and signed off.
- A backup restore has been done in under 4 h.
- Sentry, uptime, job and OTP-spend alerts reach a person.
- Crash-free sessions are at least 99.5% in closed testing.
- Legal: PDPL advice followed; privacy policy and terms published in both languages; account deletion works in the app.
- Store listings are approved; the reviewer test account works.
- The force-update path has been tested from an older build.
- Rollback has been rehearsed: redeploy the previous API and republish the previous update.

### 2.8 Environments and release (unchanged, with additions)

| | Database | API | App |
|---|---|---|---|
| development | Supabase development project (or local Docker on drive A) | local | EAS `development` build, separate app ID |
| preview | staging project (the free tier pauses when idle; accept that or pay) | staging | EAS `preview`: internal APK and TestFlight |
| production | production project | production | EAS `production`: Play app bundle and App Store |

- `eas build` for native changes. `eas update` for JavaScript-only fixes, with a fingerprint runtime version so an update never reaches an incompatible build.
- `eas submit` to Play (internal → closed → production, staged rollout) and to TestFlight and the App Store.
- CI: on pull request, run checks. On merge to main, migrate staging, deploy the API and publish a preview update. On a release tag, with manual approval, back up, migrate production, deploy, build and submit.
- The API deploys **before** the app that needs it and stays compatible with released app versions. Database changes are forward-only: expand first, contract later.

### 2.9 Risk register

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Not enough local players and organizers (cold start) | High | High | One area; organizer-first; guests; recruit 15 organizers by hand; anchor matches |
| R-02 | WhatsApp is "good enough" | High | High | Demo-based interviews in 0A; measure repeat organizers; stop rule after 8 weeks |
| R-03 | Solo developer overload or burnout delays the pilot | High | High | Cut scope (P-01 to P-06); a fixed weekly scope; postpone after-pilot features |
| R-04 | No-shows destroy trust | Medium | High | Attendance record, late-cancel marks, reminders, waitlist offers |
| R-05 | The PDPL licence or hosting rules block launch | Medium | High | Legal advice in 0A before any real data; hosting region decided early |
| R-06 | Name conflict found after the store upload | Medium | High | Clearance before any upload; the app ID is permanent |
| R-07 | Recycled phone number gives a stranger an old account | Medium | Medium | Confirm the profile on sign-in from a new device after long inactivity; add a recovery email after the pilot |
| R-08 | OTP cost spikes (SMS pumping) | Medium | Medium | Limits per number and IP, a daily spend cap and alert, Egyptian numbers only |
| R-09 | Arabic and right-to-left bugs found late | Medium | Medium | Test on development builds, not Expo Go; Arabic in every checklist |
| R-10 | iOS untested (Windows-only setup) | Medium | Medium | TestFlight on a real iPhone from Phase 0B; push trial on iOS |
| R-11 | Over-booking or a double join under load | Low | High | Row lock, a unique active participation, concurrency tests |
| R-12 | Harassment, especially in women-only matches | Medium | High | Block and report, approval mode, hidden phone numbers, a moderation response time |
| R-13 | Drive C full breaks tools or Docker | High | Medium | Caches and Docker data on drive A; cloud development database |
| R-14 | An Expo SDK upgrade breaks libraries | Medium | Medium | Upgrade at the start of a phase; `expo-doctor`; few native libraries |
| R-15 | Lost work | Low after E1 | High | One repository, pushed daily |

### 2.10 Open questions for the owner

1. Approve P-01 (phone-only sign-in) and P-02 (Hono instead of NestJS)?
2. P-07: keep the side menu or move to five tabs in the product?
3. P-04: are matches at unlisted places (school pitches, beaches) common enough in the pilot area to need custom locations in the MVP?
4. Should women-only matches be visible only to women (gender is self-declared)?
5. Is an Android-only first pilot acceptable, with iOS following in the first update?
6. OTP channel: WhatsApp, SMS, or both (after the 0A quotes)?
7. Waitlist cut-off: is 3 hours right for the pilot area?
8. The brief says "Yala-Shoot", but D-01 chose LetsKorra. Confirm LetsKorra, and rename the `yala-shoot` folder when convenient.

### 2.11 Docs to bring into line once the proposals are decided

- `TECHNICAL_ARCHITECTURE.md`: API framework (P-02), sign-in (P-01), no upload pipeline (P-03).
- `MOBILE_APP_STRUCTURE.md`: navigation (P-07), "pitch-green" becomes the blue and red theme, remove "➕", i18n (P-08).
- `PRODUCT_REQUIREMENTS.md` §8: Google, Apple and email sign-in and photos move to after the pilot.
- `DATABASE_DESIGN.md`: `series_id`, notification uniqueness per user.
- `API_SPECIFICATION.md`: repeat and waitlist-offer endpoints; no media endpoints in the MVP.
- `my-app/AGENTS.md` versus `CLAUDE.md`: the lint instruction (resolved by Phase 0B task 2).
