# LetsKorra — Database Design

PostgreSQL 15+ with `postgis`, `btree_gist`, `pg_trgm`, `citext`. All app tables are in schema `app` (not exposed by Supabase's Data API).

## 1. Conventions

- `id uuid` primary key, `created_at` / `updated_at timestamptz`.
- Times are `timestamptz` (UTC); locations carry an IANA `timezone` (`Africa/Cairo`). Never hardcode an offset: Egypt observes daylight saving.
- Money is integer minor units plus ISO 4217 `currency`.
- Points are `geography(Point,4326)`.
- Phones are E.164.
- Statuses are `text` with `CHECK` constraints (easier to evolve than enum types).
- Arabic search uses a normalized column (unify alef forms, ya/alef maqsura, ta marbuta, strip diacritics) with a trigram index.

## 2. ERD

Tables marked P3/P4 are not created until that phase.

```mermaid
erDiagram
  USERS ||--|| PLAYER_PROFILES : has
  USERS ||--o{ DEVICES : registers
  USERS ||--o{ NOTIFICATIONS : receives
  USERS ||--o{ MATCHES : organizes
  USERS ||--o{ MATCH_PARTICIPANTS : joins
  MATCHES ||--o{ MATCH_PARTICIPANTS : has
  AREAS ||--o{ PLAYER_PROFILES : locates
  AREAS ||--o{ VENUES : contains
  VENUES ||--o{ PITCHES : has
  PITCHES |o--o{ MATCHES : hosts
  USERS ||--o{ VENUE_STAFF : works_as
  VENUES ||--o{ VENUE_STAFF : employs
  VENUES ||--o{ OPENING_HOURS : defines
  PITCHES ||--o{ PRICE_RULES : priced_by
  PITCHES ||--o{ BOOKINGS : reserved_by
  BOOKINGS |o--o| MATCHES : supports
  TEAMS ||--o{ TEAM_MEMBERS : has
  USERS ||--o{ TEAM_MEMBERS : belongs
  TEAMS |o--o{ MATCHES : plays
  BOOKINGS ||--o| REVIEWS : allows
  USERS ||--o{ REPORTS : files
  USERS ||--o{ BLOCKS : creates

  USERS {
    uuid id PK
    uuid auth_id UK
    text phone UK
    timestamptz phone_verified_at
    text role
    text status
    text locale
    timestamptz deleted_at
  }
  PLAYER_PROFILES {
    uuid user_id PK, FK
    text display_name
    text avatar_path
    date birth_date
    text gender
    text skill_level
    textArray positions
    uuid area_id FK
    boolean match_alerts
  }
  AREAS {
    uuid id PK
    text country_code
    text name_en
    text name_ar
    geography center
    text timezone
  }
  VENUES {
    uuid id PK
    uuid area_id FK
    text name_en
    text name_ar
    geography location
    text phone
    text whatsapp
    textArray facilities
    text status
    timestamptz verified_at
  }
  PITCHES {
    uuid id PK
    uuid venue_id FK
    text label
    int players_per_side
    text surface
    boolean covered
    int price_from_minor
    int price_to_minor
    text currency
  }
  MATCHES {
    uuid id PK
    uuid organizer_id FK
    uuid pitch_id FK
    uuid home_team_id FK
    uuid away_team_id FK
    uuid booking_id FK
    text title
    geography location
    text location_label
    timestamptz starts_at
    int duration_min
    int players_per_side
    int capacity
    text skill_level
    text audience
    text visibility
    text join_policy
    int price_per_player_minor
    text currency
    text payment_method
    text group_link
    text notes
    text cancel_reason
    text status
    text share_code UK
    int version
  }
  MATCH_PARTICIPANTS {
    uuid id PK
    uuid match_id FK
    uuid user_id FK
    text guest_name
    uuid added_by FK
    text status
    text payment_status
    text attendance
    timestamptz queued_at
  }
  DEVICES {
    uuid id PK
    uuid user_id FK
    text push_token UK
    text platform
  }
  NOTIFICATIONS {
    uuid id PK
    uuid user_id FK
    text type
    jsonb data
    text dedupe_key UK
    timestamptz read_at
  }
  VENUE_STAFF {
    uuid venue_id PK, FK
    uuid user_id PK, FK
    text role
  }
  OPENING_HOURS {
    uuid id PK
    uuid venue_id FK
    int weekday
    time opens_at
    time closes_at
  }
  PRICE_RULES {
    uuid id PK
    uuid pitch_id FK
    int weekday
    time starts_at
    time ends_at
    int price_minor
  }
  BOOKINGS {
    uuid id PK
    uuid pitch_id FK
    uuid requested_by FK
    tstzrange period
    text source
    text status
    timestamptz expires_at
    int price_minor
    int deposit_minor
    text currency
  }
  TEAMS {
    uuid id PK
    text name
    uuid area_id FK
    text crest_path
    text status
  }
  TEAM_MEMBERS {
    uuid team_id PK, FK
    uuid user_id PK, FK
    text role
    text status
  }
  REVIEWS {
    uuid id PK
    uuid booking_id FK, UK
    uuid venue_id FK
    int rating
    text body
  }
  REPORTS {
    uuid id PK
    uuid reporter_id FK
    text target_type
    uuid target_id
    text reason
    text status
  }
  BLOCKS {
    uuid blocker_id PK, FK
    uuid blocked_id PK, FK
  }
```

Also: `venue_photos`, `idempotency_keys` (user, key, request hash, response, expiry), `audit_log`, `admin`-managed `app_config`, and pg-boss's own schema.

The requested entities map as: PitchOwners → `venue_staff`; PitchAvailability → `opening_hours` + `price_rules` + `bookings` (availability is **computed**, not stored).

A **venue** is a place; a **pitch** is one playable field in it.

## 3. Value sets

| Column | Values |
|---|---|
| `users.status` | active, suspended, deleted |
| `matches.status` | published, cancelled, completed |
| `matches.visibility` | public, link_only |
| `matches.join_policy` | auto, approval |
| `matches.audience` | men, women, mixed |
| `skill_level` | beginner, intermediate, advanced; matches also allow `any` |
| `match_participants.status` | invited, requested, confirmed, waitlisted, declined, rejected, left, removed |
| `payment_status` | unpaid, paid, waived |
| `attendance` | unknown, attended, no_show, late_cancel |
| `bookings.source` | app_request, offline, maintenance |
| `bookings.status` | held, confirmed, rejected, cancelled, expired, completed, no_show |

"Full" and "in progress" are derived, not stored.

## 4. Business rules and constraints

**Matches**
- `players_per_side BETWEEN 4 AND 11`; `capacity BETWEEN 2*players_per_side AND 2*players_per_side+10`.
- `duration_min BETWEEN 30 AND 240`; `starts_at` in the future at creation (API rule).
- `location` is always set (copied from the venue when `pitch_id` is used).
- Capacity: `count(confirmed) <= capacity`, checked while holding `SELECT ... FOR UPDATE` on the match. Every path that confirms (join, approve, promote, add guest, accept invite, lower capacity) goes through one domain function.
- Capacity cannot be lowered below the confirmed count.
- The organizer is inserted as a confirmed participant at creation (they may leave the roster and still organize).

**Participants**
- `CHECK ((user_id IS NULL) <> (guest_name IS NULL))`.
- `UNIQUE (match_id, user_id) WHERE user_id IS NOT NULL` — rejoining updates the row and resets `queued_at`.
- Waitlist order is `queued_at, id`.
- Waitlist and approval: in `auto` matches a join on a full match becomes `waitlisted`. In `approval` matches every join is `requested` first; approving moves it to `confirmed`, or to `waitlisted` if full. So automatic promotion only ever promotes approved players.
- Leaving inside the cut-off (default 3 h) sets `late_cancel`.

**Profiles**
- Age 18+ enforced by the API (a date-relative `CHECK` is not reliable).

**Teams (P3)**
- One captain: `UNIQUE (team_id) WHERE role='captain' AND status='active'`.
- A captain must transfer the role before leaving.

**Bookings (P4)**
```sql
ALTER TABLE app.bookings ADD CONSTRAINT bookings_no_overlap
  EXCLUDE USING gist (pitch_id WITH =, period WITH &&)
  WHERE (status IN ('held','confirmed'));
```
- Offline and maintenance blocks are rows in the same table, so one constraint covers every kind of conflict.
- `period` is half-open `[)`, so back-to-back slots are allowed.
- A constraint cannot depend on `now()`: a job expires stale holds, and the booking transaction also expires overlapping stale holds before inserting.
- Opening hours may cross midnight (`closes_at <= opens_at` means next day).
- Pitches that physically share space (two 5-a-side halves forming one 7-a-side) are **not** covered by this constraint; model linked pitches before onboarding such a venue.
- Price is copied onto the booking at request time.

**Account deletion**
- Remove phone, photo, birth date, devices and auth identity; rename to "Deleted player"; keep participation rows so others' history stays consistent; cancel future organized matches and notify.

## 5. Indexes

| Table | Index | Purpose |
|---|---|---|
| venues | GiST `(location)`; trigram on normalized names | Nearby and search |
| matches | GiST `(location)` `WHERE status='published' AND visibility='public'` | Discovery |
| matches | `(starts_at, id)` `WHERE status='published'` | Upcoming lists, cursor paging |
| matches | `(organizer_id, starts_at DESC)` | My matches |
| match_participants | `(user_id, status)`; `(match_id, status, queued_at)` | History, roster, waitlist |
| player_profiles | `(area_id) WHERE match_alerts` | Alert fan-out |
| notifications | `(user_id, created_at DESC)`; partial on unread | Inbox |
| bookings | GiST from the exclusion constraint; `(requested_by, created_at)` | Conflicts, history |
| all foreign keys | btree where not already leading an index | Joins and deletes |

Nearby query shape:
```sql
SELECT id, ST_Distance(location, :p) AS meters
FROM app.matches
WHERE status='published' AND visibility='public'
  AND starts_at BETWEEN :from AND :to
  AND ST_DWithin(location, :p, :radius_m)
ORDER BY starts_at, id
LIMIT :n;
```

## 6. Migrations and seed data

- Forward-only, versioned SQL migrations, applied in CI before deploying the API; expand-then-contract for breaking changes because old app versions stay in use.
- Seed `areas` for the pilot and import venues from a reviewed CSV that records who verified each row and when.
