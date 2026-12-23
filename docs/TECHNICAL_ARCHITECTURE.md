# LetsKorra — Technical Architecture

Related: [DATABASE_DESIGN.md](DATABASE_DESIGN.md) · [API_SPECIFICATION.md](API_SPECIFICATION.md) · [MOBILE_APP_STRUCTURE.md](MOBILE_APP_STRUCTURE.md)

## 1. Principles

1. One deployable backend (modular monolith). No microservices.
2. All business rules live in the API. The client is untrusted.
3. PostgreSQL enforces the invariants that must never break.
4. Buy commodity parts (auth, storage, push); write the football logic.
5. Add infrastructure only when a measurement calls for it.

## 2. Stack

| Concern | Choice | Why | Trade-off |
|---|---|---|---|
| Mobile | Expo (React Native), TypeScript, Expo Router | Required; one codebase | Native changes need a dev build |
| API | **NestJS** on Node LTS | Same language as mobile; shared validation schemas; module and DI structure that stays orderly | More boilerplate than Fastify alone |
| Database | **PostgreSQL + PostGIS** | Relational rules, geo queries, range exclusion for bookings | Geo types need some hand-written SQL |
| Managed platform | **Supabase** for Postgres, Auth, Storage only | Removes most ops; standard Postgres remains portable | Auth and storage are a vendor tie; keep them behind interfaces |
| DB access | Drizzle ORM + SQL migrations | Close to SQL, typed, allows PostGIS and constraints | Smaller ecosystem than Prisma |
| Validation and contracts | Zod in `packages/contracts` | One definition for API and app; OpenAPI generated from it | Needs a Zod–Nest adapter |
| Push | Expo Push Service (FCM/APNs behind it) | Free, simple with Expo | Extra hop; receipts must be processed |
| Jobs | pg-boss (queue inside Postgres) | No extra service | Lower throughput ceiling than Redis queues |
| Cache | None in MVP (client cache + HTTP ETags) | Data set is small | Add Redis when measured |
| Real-time | None in MVP (refetch on focus and on push) | Rosters change slowly | Screens may be seconds stale |
| Maps | `react-native-maps` | Mature, works with Expo; Google mobile SDK map display is free | Google key management; no web |
| Geocoding / Places | **Not used** in MVP | Paid per call, and Google's terms restrict storing its place data | Pitches are curated by us; custom places are pin + label |
| Errors and monitoring | Sentry (app and API), structured logs (pino), uptime check | Cheap, sufficient | |
| Product analytics | PostHog | Funnels for the pilot | Must exclude personal data and coordinates |
| API hosting | A container on Render, Railway or Fly.io, EU region near the database | Simple deploys | Egypt-to-EU latency; measure in Phase 0 |

Supabase Pro is about $25/month per organization ([secondary summary](https://uibakery.io/blog/supabase-pricing); confirm on supabase.com). SMS/WhatsApp messages are billed by the messaging provider, not Supabase.

### Alternatives considered

| Option | Verdict |
|---|---|
| **Supabase only** (client → PostgREST + RLS + Edge Functions) | Fastest start and least ops. Rejected: join, waitlist, approval and booking state machines would spread across SQL policies, functions and client code, harder to test and maintain. Reasonable if there is only one developer and speed beats structure. |
| **FastAPI** | Excellent, but adds a second language and duplicates types. Choose it only if the team is clearly stronger in Python. |
| **Self-hosted everything** | Too much operational work for no user value. |

## 3. System context

```mermaid
flowchart LR
  App[Expo mobile app]
  Web[Share-link web page]
  API[NestJS API]
  Worker[Worker process]
  Auth[Supabase Auth]
  Store[Supabase Storage]
  DB[(PostgreSQL + PostGIS)]
  Push[Expo Push]
  OTP[SMS or WhatsApp provider]
  Maps[Google and Apple map SDKs]

  App -- sign in --> Auth
  Auth -- send code --> OTP
  App -- HTTPS JSON with JWT --> API
  App -- signed upload --> Store
  App -- map tiles --> Maps
  Web --> API
  API -- verify JWT via JWKS --> Auth
  API --> DB
  API -- signed URLs --> Store
  Worker --> DB
  Worker --> Push
  Worker --> Store
  Push -- APNs and FCM --> App
```

API and worker are the same codebase started in two modes. In the MVP they may run in one process.

## 4. Communication flows

**Authentication**
1. App signs in with Supabase Auth and receives access and refresh tokens.
2. App calls `POST /v1/me/bootstrap`; API creates the local user if missing.
3. Each request carries the access token. API verifies signature, issuer, audience and expiry locally, then loads the user and checks `status`.
4. Suspended users are refused even with a valid token.

**Join a match**
1. `POST /v1/matches/{id}/participants` with an idempotency key.
2. In one transaction: lock the match row, check status, time, blocks, gender rule, existing participation and remaining capacity; insert as `confirmed`, `requested` or `waitlisted`; enqueue the notification job.
3. Worker writes the in-app notification and sends push.

**Image upload**
1. API issues a signed upload URL for a private staging path (size and type limited).
2. App resizes, uploads, and confirms.
3. Worker validates the real file type, re-encodes, strips EXIF (including GPS), moves to the public path.

**Shared link:** `https://<domain>/m/{shareCode}` returns a small server-rendered page with Open Graph tags; universal links and Android app links open the app. Custom places and participant names are never on the public page. Installing from a link does not carry the match through automatically without a third-party service, so the page shows the code to enter.

## 5. Backend modules

| Module | Responsibility |
|---|---|
| `identity` | Token verification, user record, roles, phone-verified flag, account deletion |
| `profiles` | Player profile, area, preferences, attendance summary |
| `matches` | Match lifecycle, participants, waitlist, guests, payment and attendance marks, share codes |
| `pitches` | Venues, pitches, facilities, photos, geo search |
| `notifications` | In-app records, push tokens, preferences, area alerts, reminders |
| `moderation` | Reports, blocks, suspensions, audit log |
| `media` | Upload URLs, image processing |
| `admin` | Staff-only endpoints |
| `teams` (P3) | Teams, roles, invitations, team matches |
| `bookings` (P4) | Hours, pricing rules, holds, confirmations, owner access |

### Layering inside a module

```
http/            controllers, DTO schemas, guards
application/     use cases (transaction boundaries, authorization)
domain/          pure rules and state machines, no framework imports
infrastructure/  Drizzle repositories, external adapters
```

Rules: a module uses another only through its exported service or a domain event; no cross-module table writes. Add interfaces only at external boundaries (auth, storage, push, OTP, clock). Enforce import boundaries with a lint rule.

## 6. Errors, validation, observability

- Validate every input with a strict schema (unknown fields rejected).
- Errors use RFC 9457 `application/problem+json` with a stable `code`; the app translates codes, never server text.
- Domain errors map to 409 or 422; no stack traces to clients.
- Every request has a request ID in logs and Sentry. Redact tokens, phone numbers and coordinates.
- Minimum-supported-app-version check so broken builds can be forced to update.

## 7. Security and reliability

| Risk | Control |
|---|---|
| Public Supabase key used to read tables directly | App tables live in a non-exposed `app` schema, Data API disabled, RLS enabled with no client policies. Test this in CI. |
| Token theft | Short access tokens, refresh rotation, encrypted on-device session |
| Broken authorization (acting on others' matches) | Ownership and role checks in every use case; negative tests per endpoint |
| Roles | `user`, `admin`; per-resource: match organizer, team captain/admin, venue owner/staff |
| Location tracking or stalking | Foreground permission only; device position used for the query and not stored; only a coarse area saved; others' coordinates never returned; distance shown in buckets; custom match place revealed only to confirmed players |
| Fake accounts and spam | Phone verification before join/create; per-user limits (e.g. 5 upcoming matches, 20 joins/day); limits for new accounts; report and block; admin suspend |
| OTP abuse (SMS pumping costs money) | Per-number, per-IP and daily spend caps; CAPTCHA if abused; allow only supported country codes |
| Over-booking a match | Row lock plus unique active participation |
| Double pitch booking | Database exclusion constraint (Phase 4) |
| Duplicate submissions | `Idempotency-Key` on creating requests |
| API abuse | Rate limits per IP and user; pagination caps; limit on geo radius and map bounds |
| Malicious uploads | Signed URLs, size limit, content sniffing, re-encode, no SVG |
| Personal data | Collect the minimum; 18+ only; show age band, not birth date; phone hidden; deletion and export; retention schedule |
| Secrets | Server secrets only in host and CI secret stores; anything in the app bundle is public; restrict map keys by package and signing certificate |
| Data loss | Daily backups, restore drill before launch |

### Egyptian data protection (PDPL, Law 151/2020)

The Executive Regulations' grace period ended around 31 October / 1 November 2026 ([Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/2026/10/egypt-personal-data-protection-law-update)). Guides report that controllers need a licence or permit and a data protection officer, that breaches are reportable within 72 hours, and that transfers abroad are regulated. Hosting outside Egypt is therefore a legal question, not only a technical one. **Get qualified legal advice before storing real users' data, including in a beta.** This document is not legal advice.

## 8. Scaling path (only when measured)

1. Indexes and query tuning; connection pooling.
2. Separate the worker; run several stateless API instances.
3. Redis for rate limits, cache and queues.
4. CDN and image variants.
5. Read replica.
6. Supabase Realtime or a WebSocket gateway for chat and live rosters.
7. Extract a service only when one module has a clearly different load or team.
