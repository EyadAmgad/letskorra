# LetsKorra — API Specification (proposed)

The implemented source of truth will be the Zod schemas in `packages/contracts`, published as OpenAPI.

## 1. Conventions

- Base: `https://api.<domain>/v1` · JSON, `camelCase`.
- Times: ISO 8601 with offset. Money: `{ "amountMinor": 7500, "currency": "EGP" }`.
- Auth: `Authorization: Bearer <Supabase access token>`.
- Headers: `Accept-Language: ar|en`, `X-App-Version`, `X-Request-Id` (optional).
- `Idempotency-Key` (UUID) required on POSTs that create matches, participants or bookings. Same key and body returns the first response; same key with a different body returns 422.
- Lists: `?limit=20&cursor=...` (max 50) → `{ "items": [], "nextCursor": null }`.
- `PATCH` on a match requires `version`; a stale value returns 409.
- Access levels: **P** public, **U** signed in, **V** phone verified and profile complete, **O** match organizer, **A** admin.

## 2. Errors

```json
HTTP/1.1 409 Conflict
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/match-full",
  "title": "Match is full",
  "status": 409,
  "code": "MATCH_FULL",
  "requestId": "req_01J",
  "errors": []
}
```

| Status | Codes |
|---|---|
| 400 | `VALIDATION_FAILED` |
| 401 | `UNAUTHENTICATED` |
| 403 | `FORBIDDEN`, `PHONE_NOT_VERIFIED`, `PROFILE_INCOMPLETE`, `ACCOUNT_SUSPENDED` |
| 404 | `NOT_FOUND` (also used to hide blocked or private resources) |
| 409 | `MATCH_FULL`, `ALREADY_PARTICIPATING`, `MATCH_NOT_OPEN`, `VERSION_CONFLICT`, `SLOT_UNAVAILABLE` |
| 422 | `BUSINESS_RULE`, `IDEMPOTENCY_MISMATCH` |
| 426 | `UPDATE_REQUIRED` |
| 429 | `RATE_LIMITED` (with `Retry-After`) |

## 3. Authentication

Sign-up, sign-in, refresh and phone OTP are handled by Supabase Auth through its SDK; the API has no password endpoints.

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/me/bootstrap` | U | Create or return the local user (idempotent) |
| GET | `/me` | U | Profile, flags, stats |
| PATCH | `/me/profile` | U | Update profile and alert settings |
| DELETE | `/me` | U | Delete account |
| POST | `/me/devices` | U | Register push token |
| DELETE | `/me/devices/{id}` | U | On sign-out |
| GET | `/users/{id}` | U | Public profile: name, photo, age band, positions, level, attendance |

`PATCH /me/profile`
```json
{ "displayName": "Karim", "birthDate": "2002-04-10", "gender": "male",
  "skillLevel": "intermediate", "positions": ["midfielder"],
  "areaId": "3f0c…", "matchAlerts": true }
```

## 4. Matches

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/matches` | P | Discover. Query: `lat,lng,radiusKm` or `areaId`, or `bbox`; `from,to,level,audience,playersPerSide,position,hasSpots` |
| POST | `/matches` | V | Create |
| GET | `/matches/{id}` | P | Detail; fields depend on viewer |
| PATCH | `/matches/{id}` | O | Edit; time or place change notifies |
| POST | `/matches/{id}/cancel` | O | `{ "reason": "..." }` |
| GET | `/matches/shared/{shareCode}` | P | Resolve share link |
| GET | `/me/matches?scope=upcoming\|past\|requests` | U | Own matches |
| POST | `/matches/{id}/participants` | V | Join, request or waitlist |
| DELETE | `/matches/{id}/participants/me` | U | Leave |
| POST | `/matches/{id}/guests` | O | `{ "name": "Ali" }` |
| PATCH | `/matches/{id}/participants/{pid}` | O | `{ "action": "approve\|reject\|remove" }` or `{ "paymentStatus": "paid" }` |
| PUT | `/matches/{id}/attendance` | O | After the match |
| POST | `/matches/{id}/invitations` | O | Invite users (Phase 3) |
| POST | `/matches/{id}/invitations/me` | V | `{ "response": "accept\|decline" }` (Phase 3) |

`POST /matches`
```json
{
  "title": "Thursday 5s",
  "pitchId": "b1a2…",
  "startsAt": "2027-03-11T21:00:00+02:00",
  "durationMin": 90,
  "playersPerSide": 5,
  "capacity": 10,
  "skillLevel": "any",
  "audience": "men",
  "visibility": "public",
  "joinPolicy": "approval",
  "pricePerPlayer": { "amountMinor": 7500, "currency": "EGP" },
  "paymentMethod": "cash_at_pitch",
  "groupLink": "https://chat.whatsapp.com/…",
  "notes": "Bring a dark and a light shirt"
}
```
Instead of `pitchId`, send `"customLocation": { "lat": 30.05, "lng": 31.36, "label": "School pitch" }`.
`paymentMethod`: `cash_at_pitch | instapay | wallet | free`. Only `https://chat.whatsapp.com/` links are accepted.

Response `201`
```json
{
  "id": "9d7e…", "version": 1, "status": "published", "shareCode": "K7QF2M",
  "shareUrl": "https://example.com/m/K7QF2M",
  "title": "Thursday 5s", "startsAt": "2027-03-11T21:00:00+02:00",
  "capacity": 10, "confirmedCount": 1, "spotsLeft": 9,
  "viewer": { "role": "organizer", "participation": "confirmed" }
}
```

`POST /matches/{id}/participants` → `201`
```json
{ "participantId": "c41…", "status": "requested", "waitlistPosition": null }
```
In `auto` matches a full match returns `201` with `"status": "waitlisted"`. In `approval` matches the status is `requested`; approving while full sets `waitlisted`. `MATCH_FULL` applies to adding a guest to a full match.

## 5. Venues and reference data

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/areas` | P | Launch areas |
| GET | `/venues` | P | `lat,lng,radiusKm` or `bbox`, `q`, `playersPerSide`, `surface`, `maxPriceMinor`, `facilities` |
| GET | `/venues/{id}` | P | Pitches, photos, contact, hours, `verifiedAt` |
| POST | `/venues/{id}/corrections` | U | Report wrong information |

```json
{ "items": [ { "id": "7aa…", "name": "Green Arena", "distanceM": 1400,
  "location": { "lat": 30.06, "lng": 31.34 },
  "playersPerSide": [5, 7],
  "priceFrom": { "amountMinor": 30000, "currency": "EGP" },
  "verifiedAt": "2027-01-15T10:00:00+02:00" } ], "nextCursor": null }
```

## 6. Notifications, moderation, media

| Method | Path | Access |
|---|---|---|
| GET | `/notifications` | U |
| POST | `/notifications/read` (`{ "ids": [] }` or `{ "all": true }`) | U |
| POST | `/reports` | U |
| GET, PUT, DELETE | `/me/blocks`, `/me/blocks/{userId}` | U |
| POST | `/media/uploads` → signed URL | U |
| POST | `/media/uploads/{id}/complete` | U |

Notification types: `join_requested, request_approved, request_rejected, player_joined, player_left, promoted_from_waitlist, match_updated, match_cancelled, match_reminder, match_needs_players`, later `match_invited, team_invited, booking_*`. Payloads carry IDs and parameters; text is rendered in the recipient's language.

## 7. Admin (A)

`POST|PATCH /admin/venues`, `POST|PATCH /admin/venues/{id}/pitches`, `GET /admin/reports`, `POST /admin/reports/{id}/resolve`, `POST /admin/users/{id}/suspend`. All writes are audit-logged.

## 8. Later phases

**Teams (P3):** `POST /teams`, `GET /teams/{id}`, `PATCH /teams/{id}`, `POST /teams/{id}/invitations`, `POST /teams/{id}/members/me` (accept), `DELETE /teams/{id}/members/{userId|me}`, `PATCH /teams/{id}/members/{userId}` (role), `POST /teams/{id}/challenges`. `GET /players` (opt-in only; distance buckets, no coordinates).

**Bookings (P4):** `GET /pitches/{id}/availability?date=`, `POST /bookings`, `GET /me/bookings`, `POST /bookings/{id}/cancel`, `GET /owner/venues/{id}/calendar`, `POST /owner/bookings/{id}/confirm|reject`, `POST /owner/pitches/{id}/blocks`, `PUT /owner/venues/{id}/hours`, `PUT /owner/pitches/{id}/price-rules`.

```json
POST /bookings
{ "pitchId": "b1a2…", "startsAt": "2027-06-03T21:00:00+03:00", "durationMin": 60, "matchId": "9d7e…" }

201 { "id": "f02…", "status": "held", "expiresAt": "2027-06-03T12:30:00+03:00",
      "price": { "amountMinor": 40000, "currency": "EGP" },
      "deposit": { "amountMinor": 10000, "currency": "EGP" } }

409 { "code": "SLOT_UNAVAILABLE", "status": 409, "title": "Slot is no longer available" }
```

## 9. Initial rate limits (tune from data)

| Scope | Limit |
|---|---|
| Anonymous reads | 60/min per IP (generous: mobile carriers share IPs) |
| Signed-in reads | 120/min per user |
| Writes | 30/min per user |
| Match creation | 5/day; 5 upcoming at most |
| Reports | 20/day |
| OTP | Configured in Auth: per number and per IP, with a daily spend alert |
