# LetsKorra — Full product plan (not being followed)

Set aside on 2026-12-23: the app is for me and my friends only. The current plan is [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md).
Kept in case the app ever goes public. "Phase E" below means finishing the demo.

## Part 2 — Product

**The one-line strategy:** first make one organizer's weekly match easier than WhatsApp, prove it with real matches, and only then open matches to strangers.

### 2.1 Feature prioritization

The MVP is built in two slices. Slice 1 is useful with no other users on the platform. Slice 2 only makes sense once slice 1 is used every week.

**MVP slice 1 — Organizer loop** (Phase 1; private matches shared by link)

| Area | Features |
|---|---|
| Account | Organizers sign in with a phone code (P-01). Name, 18+ confirmation, language. Account deletion |
| Create | The three-step form; kick-off 00:00–23:30 in 30-minute steps; 60, 90 or 120 min; price and payment method; notes. Place: a pitch from the curated list, **or a typed name with an optional Google Maps link** |
| Join | **Friends join from the shared web page with a first name: no app, no account** (P-09). They can also leave from that page. App users join in the app |
| Roster | Capacity never exceeded; waitlist; guests added by name; remove; undo a removal |
| WhatsApp | Share link with a preview; **one-tap roster message**: a numbered list of who is in, who is waiting, spots left, time, place and price, ready to paste in the group |
| Money | Mark who has paid; total collected and outstanding. No money moves through the app |
| Every week | **Repeat the match** with the same settings, and invite the same people through one message |
| Changes | Edit and cancel, with a ready WhatsApp message; push to app users |

**MVP slice 2 — Open matches** (Phase 2; strangers can find and join)

| Area | Features |
|---|---|
| Discovery | Public matches by area and date, with format, level and "has spots" filters; honest empty states |
| Trust | Phone-verified players only; organizer approval; attendance record ("18 of 19"); report and block; per-user limits |
| Profile | Positions, self-rated level in plain words, area; initials avatar (P-03) |
| Pitches | Curated list with "last verified" date, call, WhatsApp, directions, "create match here", "report wrong info" |
| Coordination | Reminders 24 h and 2 h before; area alerts (opt-in, at most 2 a day); a T−3 h "match not full" prompt; notification inbox |

**After the pilot** (in order of expected value; confirm with pilot data)
1. Team balancing: split the roster into two fair sides, then let the organizer adjust.
2. Co-organizers and handover. Organizers get sick, and the group must survive that.
3. Automatic weekly series, once manual "repeat" is used a lot.
4. Squads, then teams with captains and team matches.
5. Pitch map and "near me", with PostGIS (P-10).
6. Weekly availability ("tell me about Thursday-night 5-a-side matches").
7. Calendar export; notification preferences.
8. Profile photos (P-03); Google and Apple sign-in as recovery.
9. An admin web page, once manual admin work passes about 2 hours a week.

**Future** (needs evidence): pitch booking (gated, Phase 4), online deposits, chat, tournaments, statistics, other sports, more countries.

**Will not build:** star ratings of players, a social feed, a browsable list of nearby players, fake matches or players.

**If the schedule slips, cut in this order:** area alerts → notification inbox → attendance record → level and position filters → English copy on the web join page. **Never cut:** the capacity rules, their tests, account deletion, backups, report and block.

### 2.2 Decisions this plan proposes

They need the owner's confirmation. P-01, P-04 and P-05 changed in this revision; P-09 to P-12 are new.

| ID | Proposal | Replaces | Why | Trade-off |
|---|---|---|---|---|
| **P-01** (changed) | Phone code is the only sign-in, **sent by WhatsApp first, SMS as fallback**, behind a provider adapter (Supabase's send-SMS hook) | SMS or WhatsApp undecided | Twilio lists [$0.3959 per SMS to Egypt](https://www.twilio.com/en-us/sms/pricing/eg). Third-party price lists put a WhatsApp code between about $0.004 and $0.065 (they disagree; get a quote). The adapter lets a local provider replace Twilio without an app release | WhatsApp Business setup and approval; two channels to test |
| **P-02** | **Hono** + `@hono/zod-openapi` for the API | NestJS | One Zod schema gives validation, types and OpenAPI; much less boilerplate for one person | Layer boundaries need a lint rule |
| **P-03** | No user photos in the MVP; initials avatars | Upload pipeline | Removes a subsystem and its security risks | Plainer profiles |
| **P-04** (changed) | **Private matches may use a typed place; public matches must use a curated pitch** | Curated pitches only | An organizer whose pitch is missing from the list would leave on day one. In a private match only link holders see the place, so the hidden-location rules are not needed | Typed places have no verified details |
| **P-05** (changed) | **No map in the MVP.** Directions opens Google Maps | Map on Pitches | About 30 pitches in one area fit in a list. Saves a native library, a Google key and right-to-left map bugs | Less visual |
| **P-06** | API and worker run in one process | Two processes | One deploy, one log | Watch job time |
| **P-07** | Five tabs instead of the side menu; settings under Profile | Side menu | One navigation system; standard on iOS and Android | Undoes demo work; **owner decision**, ask in the interviews |
| **P-08** | Keep the small `tr()`, add Arabic plural rules | i18next | Works today, no dependency | Revisit for a third language |
| **P-09** (new) | **Join a private match from the web page, without an app or account** | Everyone installs the app and verifies a phone (D-10) | The competitor is typing "I'm in" on WhatsApp. Asking 13 friends to install an app and enter a code loses. It also covers iPhone users from day one, and avoids about $5 in SMS per 14-player match | Names are not verified. Acceptable: the organizer shared the link and can remove anyone. D-10 still applies to public matches |
| **P-10** (new) | **Areas instead of GPS.** No location permission and no PostGIS in the MVP; pitches store plain latitude and longitude | PostGIS nearby search (D-08) | The pilot is one area. Removes a permission prompt, a privacy risk, store declarations and geo tests | No "nearest first"; add PostGIS with the second area |
| **P-11** (new) | **Build the organizer loop first and run an alpha with 3–5 real organizers** | Discovery and accounts first, real users only at the pilot | The two biggest risks (R-01, R-02) would otherwise be tested after about 5 months of work | Discovery arrives later |
| **P-12** (new) | npm workspaces | pnpm (D-16) | The project already uses npm. Changing tools solves no problem it has | pnpm is stricter about undeclared packages |

**Kept from earlier decisions:** Expo and TypeScript; one modular API; business rules on the server; Postgres enforcing what must never break; pg-boss; no Redis, websockets or microservices; Expo Push; organizer first; no in-app chat or payments; Arabic and English from the first screen; men only (D-12), so **gender is not collected at all**.

**Alternatives considered and rejected**

| Option | Why not |
|---|---|
| Supabase only (the app talks to the database through row-level security) | The most tempting choice for one developer. But the web join page, scheduled jobs, push and the capacity rules need server code anyway. Splitting rules between SQL policies, functions and the app is harder to test than one TypeScript API |
| Firebase | Capacity, waitlist and history are relational problems; moving away later is hard |
| The Expo web build as the join page | A large JavaScript download on mobile data for a page that needs one text field. The API serves a small HTML page instead |

### 2.3 Architecture

```mermaid
flowchart LR
  App[Expo app: iOS and Android]
  Page[Web join page, served by the API]
  API[API + jobs: Hono, one process]
  Auth[Supabase Auth]
  Hook[Code sender: WhatsApp, then SMS]
  DB[(Supabase Postgres, app schema)]
  Push[Expo Push]
  Obs[Sentry, uptime check, PostHog]

  App -- sign-in --> Auth --> Hook
  App -- HTTPS JSON + token --> API
  Page -- form posts --> API
  API -- verify token (JWKS) --> Auth
  API --> DB
  API -- jobs in the same transaction --> DB
  API --> Push --> App
  App --> Obs
  API --> Obs
```

**Rules that hold the system together**
- The app and the web page talk only to the API. App tables sit in a schema the public Supabase key cannot read, checked by a CI test.
- **One function changes the roster.** App join, web join, guest, approval and promotion all go through it, in a transaction that locks the match row.
- Requests that create something carry an `Idempotency-Key`; edits carry a `version`.
- Jobs are written in the same transaction as the change that causes them. Each is safe to run twice and checks the match is still valid before it sends.
- The server decides the time. The phone's clock and time zone are never trusted for "has it started" or "is it late".
- The app refetches on focus and after a push. There is no live connection.

**Web join page: how it stays safe**
- Opening the link never changes anything, because WhatsApp fetches links to build previews. Joining is a separate form post.
- The share code has at least 10 random characters. The 6-character example in the API spec is too short now that the link lets people join. The organizer can reset it.
- After joining, the browser keeps a secret token so that person can leave. The database stores only its hash.
- The page asks for a first name and nothing else. It shows names only to people who have joined, and tells search engines not to index it.
- Limits: attempts per IP (generous, since mobile carriers share addresses) and a fixed waitlist size per match.
- A web joiner cannot receive push. When one is promoted from the waitlist, the organizer gets a prompt with a ready WhatsApp message.

**Database changes on top of DATABASE_DESIGN.md**
- `match_participants`: `source` (app, web, guest) and `join_token_hash`.
- `matches`: `series_id`; `place_name` and `place_url` for typed places; `CHECK` that a public match has a pitch.
- `notifications`: unique on `(user_id, dedupe_key)`, not on `dedupe_key` alone.
- Remove `audience` and `gender` (D-12). Replace `geography` columns with latitude and longitude (P-10).

**Repository:** `apps/mobile` (today's `my-app`), `apps/api`, `packages/contracts`, `docs/`.

### 2.4 Phases

Estimates are weeks for **one full-time developer with AI help**. They are planning numbers, not promises. At 15 hours a week, multiply by about 2.5.

| Phase | Outcome | Estimate | Depends on |
|---|---|---|---|
| 0A Decisions and discovery | Interviews, legal, name, budget | 4–8 weeks, mostly waiting; **start now** | Demo |
| 0B Foundation | Repo, CI, tests, builds, trials | 3 | Phase E |
| **1 Organizer loop** | A private match runs end to end | 6 | 0B |
| **Alpha** | 3–5 organizers run real matches | 3 | 1, **gate G0** |
| **2 Open matches** | Strangers can join safely | 6 | **gate G1** |
| L Launch readiness | Stores, production, legal | 2–3 | 2 |
| Pilot | One area, measured | 6–8 | L |
| 3 Retention | Balancing, co-organizers, squads | 4–6 | Pilot data, **gate G2** |
| 4 Booking | Owner calendar and requests | 6–8 | 5 venues committed in writing |
| 5 Scale · 6 Future | Second area, measured hardening | — | Real load, evidence |

Time to the pilot is about 5 months, much like the previous plan. The difference is that **real organizers use it after about 9 weeks of work instead of about 20.**

```mermaid
flowchart LR
  E[Phase E] --> B0[0B Foundation] --> P1[1 Organizer loop]
  A0[0A Discovery] --> G0{G0}
  P1 --> G0 --> Alpha --> G1{G1} --> P2[2 Open matches] --> L[Launch] --> Pilot --> G2{G2} --> P3[3 Retention]
```

**Gates: where the project may stop or change direction**

| Gate | Pass when | If not |
|---|---|---|
| **G0** before any real person's data | Written legal advice followed; at least 8 of 10 organizers describe the problem without being led; 5 agree to an alpha date; monthly budget agreed | Fix the blocker. If compliance costs too much, stop here: the demo is still a finished portfolio piece |
| **G1** after the alpha | At least 3 of 5 organizers run a match in 3 weeks out of 3 without a reminder, and most spots are filled by people joining themselves rather than typed in by the organizer | Interview, fix and repeat the alpha once. Do not build open matches on a loop nobody repeats |
| **G2** after the pilot | At least 8 organizers use it weekly in week 8 | Rethink or stop |

**Calendar.** If 0B starts in January 2027, the pilot falls around June. Ramadan is expected about 8 February to 8 March, when matches move past midnight: a good time for interviews. If the pilot area is a **campus**, June and July mean exams and an empty campus, so pick a neighbourhood or hold the pilot until term starts. Decide this together with the area.

---

#### Phase 0A — Decisions and discovery (start now)

| Task | Priority | Output |
|---|---|---|
| Interview 10 organizers with the demo. Ask to see their last WhatsApp roster, and how they collected the money | Critical | One page; A-01 confirmed or not |
| **Paper test:** for two real matches, keep the roster by hand and post it in the message format of slice 1 | High | Did the group use it? Costs nothing |
| Legal advice on Egypt's data protection law (questions below) | Critical | Written advice |
| Name clearance: trademark, stores, domain | Critical | Go or no-go; the app ID is permanent |
| Pilot area and season; 5 alpha organizers named | High | Written down |
| Code quotes: WhatsApp and SMS, from Twilio and one local provider | High | Cost per code, time to approve |
| Monthly budget and weekly hours | High | Estimates turned into dates |
| Interview 5 players and 3 pitch managers; try three competing apps | Medium | Notes |
| Google Play account when 0B starts; Apple account when Phase 1 starts | High | Accounts active |
| Confirm P-01 to P-12 and section 2.12 | High | DECISIONS file updated |

**Questions for the lawyer.** The grace period ended around 31 October 2026. Search summaries say small volumes may be exempt from licence *fees*, while a data protection officer and a separate licence for hosting abroad may still apply. None of this is confirmed ([Clyde & Co](https://www.clydeco.com/en/insights/2026/01/egypt-regulatory-update-on-data-privacy), [CMS](https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins)). Ask:
1. Does a test with 5 organizers and about 70 first names need a licence?
2. Is a data protection officer required for one person?
3. May the data be hosted in the EU, and with what consent?
4. Can an individual hold the licence, or is a company needed?

#### Phase 0B — Technical foundation

**Objective:** a codebase that tells you when you break something, and the risky integrations proven.

**Tasks**
1. Repository layout with npm workspaces; move `my-app` to `apps/mobile`. Pin the Node version in `package.json` (today it is only in the Windows conda lock file).
2. Update to SDK 59 if it is stable by then (it was in beta on 2026-12-16). Otherwise stay on 58; do not wait. Remove packages nothing uses: the app code never imports `@expo/ui`, `expo-device`, `expo-glass-effect`, `expo-image` or `expo-web-browser` (check that no other package needs them).
3. ESLint with an import-boundary rule, Prettier, `jest-expo`. First tests: the demo's `model/` functions and `lib/digits.ts`.
4. GitHub Actions on every pull request: types, lint, tests, `expo-doctor`, and **the existing browser walkthrough** (`scripts/check-web`; it accepts a `CHROME` path).
5. API skeleton: `/health`, Drizzle, first migration, deployed to an EU host next to the database.
6. EAS: three profiles with separate app IDs, `ios.bundleIdentifier`, automatic build numbers (a second store upload fails without them), a fingerprint runtime version.
7. Crash reporting in the app and API from the first build.

**Trials** (1–2 days each, one written note each)
- Code delivery by WhatsApp and SMS on two Egyptian networks: time, cost, and a test number for store reviewers.
- Push on a low-cost Android phone with battery saving on. Push does not work in Expo Go.
- Switching to Arabic in a development build, including after a restart.
- A pg-boss job written inside a Drizzle transaction.
- `Intl.PluralRules` for Arabic in Hermes, and `Intl` time zones for `Africa/Cairo`.
- API response time from Egypt on mobile data.

**Acceptance:** CI blocks a type error, a lint error and a failing test; a development build on a real Android phone calls the deployed API and receives a push; a code arrives in under 30 s on both networks.

#### Phase 1 — Organizer loop

**Objective:** an organizer runs a weekly match with less effort than in WhatsApp alone.

**Tasks**
1. Contracts: schemas and error codes for users, matches and participants.
2. Sign-in, organizer profile, account deletion (in the app and on a web page), minimum-version check.
3. Match rules: states, the roster function, waitlist, change rules, repeat, idempotent create.
4. Web join page in Arabic and English: join, waitlist, leave, match changed, match cancelled.
5. Mobile: Create (the demo's steps), match management, My Matches, payment marks, the WhatsApp messages.
6. Push to app users: someone joined, someone left, match changed or cancelled.
7. A pitch list of about 15 places, imported from a file that records who checked each and when.
8. Product events: `match_created`, `link_opened`, `joined` (with source), `left`, `marked_paid`, `repeated`. No names or phone numbers.
9. iOS: a TestFlight build on a real iPhone before the phase ends, and the join page checked in iPhone Safari and inside WhatsApp's browser.

**Rules**

| Situation | Behaviour |
|---|---|
| Time or place changes | Everyone confirmed is told; leaving is free of any late mark |
| Price goes up | Confirmed players must agree again |
| Capacity is lowered | Never below the confirmed count |
| A spot opens more than 3 h before kick-off | The first person waiting is promoted |
| A spot opens inside 3 h | Offered to everyone waiting; the first to accept gets it |
| Joining a second match at an overlapping time | Allowed after a warning |
| Two people with the same first name | The second is asked to add an initial |
| Kick-off after midnight | Shown as "Thursday night, 12:30 AM (Friday)" |

**Acceptance**
- 50 simultaneous joins, mixed web and app, on a 10-player match leave exactly 10 confirmed.
- A friend with no app joins in under 20 seconds after tapping the link in WhatsApp, on Android and iPhone.
- An organizer creates a repeat match and copies its message in under 30 seconds.
- Retrying a create or join on a bad connection never makes a duplicate.
- WhatsApp's preview request never adds a player.
- Cairo clock changes: 00:30 on Friday 30 April 2027 does not exist and is refused with a clear message; 23:30 on Thursday 28 October 2027 happens twice and always means the first.
- Deleting an account removes the phone number and name, and hands over or cancels future matches.

**Testing:** a transition table for every participant status; concurrency tests on real Postgres; role × endpoint checks, including another organizer's match and a wrong join token; a Maestro flow for create → share → join → mark paid.

#### Alpha — 3 weeks, 3–5 organizers

Android organizers install through Play internal testing or a direct APK; friends use the web page on any phone. Join each WhatsApp group (with permission) or call the organizer after every match. Fix what blocks them within two days. Build nothing else new. Back up the database every night: the free Supabase plan has [no backups and pauses after a week without activity](https://supabase.com/pricing).

**Measure:** matches repeated, share of spots filled by self-joining, link opened → joined, how often the organizer still counts by hand. Then decide **G1**.

#### Phase 2 — Open matches

**Objective:** a player can join strangers safely, and the organizer stays in control.

**Tasks**
1. Public matches: area and date list, filters, paging; curated pitch required.
2. Phone-verified joining; full profile with an 18+ birth-date rule in the API; approval, reject and request queue.
3. Report and block, applied in every query. Joining a match with someone you blocked is refused. A word filter on titles, names and notes.
4. Limits per user (5 upcoming matches, 20 joins a day, stricter for new accounts); suspension.
5. Attendance marks (editable for 72 h, visible to that player) and the attendance record.
6. Reminders, area alerts with quiet hours, the T−3 h prompt, inbox, deep links from notifications.
7. Android app links and iOS universal links, so a shared link opens the app when it is installed.
8. Pitch list and details, "report wrong info", about 30 verified pitches.
9. Claim a web spot: someone who joined on the web and later installs the app keeps their place.

**Acceptance**
- A new player finds, requests and is approved for a match in under 3 minutes, including sign-in.
- A birth date under 18 is refused by the API, not only by the app.
- A blocked user cannot see or join the blocker's matches; a suspended user is refused even with a valid token.
- No response contains another user's phone number or birth date.
- Nobody gets more than 2 area alerts a day, or a reminder for a cancelled or moved match.
- A notification opens the right screen from a closed app, on Android and iOS.

**Testing:** block and suspension checks per endpoint; job tests with a fake clock across both clock changes; privacy assertions on every response.

#### Phase L — Launch readiness

- [ ] Legal advice followed; privacy policy and terms in both languages.
- [ ] Production project with daily backups; **restore drill done and timed**.
- [ ] Alerts reach a phone: API down, error rate, failed jobs, daily code spend.
- [ ] Section 2.7 (security) and section 2.6 (platforms) reviewed line by line.
- [ ] Google Play closed test: new personal accounts need [12 testers for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465). **Start it during Phase 2.**
- [ ] Reviewer phone number with a fixed code, plus sample matches in the reviewer's area.
- [ ] A support contact inside the app, and a named person who reviews reports within 24 h.
- [ ] 15 organizers recruited; 2–3 anchor matches a week planned.
- [ ] Kill switches tested: sign-ups, web joining, area alerts.

#### Pilot

Six to eight weeks in one area. Review fill rate, repeat organizers, no-shows and link-to-join conversion every week. Fix problems before adding features. Then decide **G2**.

#### Phase 3 — Retention

Team balancing; co-organizers and handover; automatic series; squads, then teams; pitch map. Order follows pilot data.
**Acceptance:** there is always exactly one captain; only captains and admins manage members; balanced sides differ by at most one level-point on average.

#### Phase 4 — Pitch booking (gated)

**Entry condition (unchanged):** at least 5 venues commit in writing to record **all** bookings, including phone and walk-in ones. Otherwise do not build it. Scope as in the earlier docs: staff roles, computed availability, the no-overlap constraint, hold expiry, manual deposit confirmation, an owner web page. Two simultaneous requests for one slot: one succeeds, the other gets `SLOT_UNAVAILABLE`.

#### Phases 5 and 6

Load test at 10× the observed peak; indexes from slow queries; split the worker; Redis only if measured; PostGIS and "near me" with a second area; an external security test. Chat, deposits, tournaments and padel each need evidence first.

### 2.5 UX rules (every screen must pass)

| Topic | Rule |
|---|---|
| States | Loading, empty (with an action), error (with retry), and offline over saved data |
| Feedback | Actions confirm briefly; errors come from translated codes, never server text |
| Slow networks | Buttons show progress and cannot be double-tapped. Joining is never shown as done before the server confirms |
| Confirmation | Ask before leave, cancel, remove and delete account; never before join. (The demo leaves without asking) |
| Forms | Each step checks its own fields; errors sit next to the field; Arabic digits work; input survives going back and an app restart |
| Navigation | Every screen has a way back, including when opened from a link or notification |
| Layout | Start and end, not left and right; direction icons flip in Arabic; text in the other script follows the screen's side |
| Accessibility | 44 pt (iOS) and 48 dp (Android) touch targets; labels on icon buttons; readable at 130% text size; AA contrast; no meaning by color alone; reduced motion respected |
| Language | Arabic plurals (six forms). Copy written in Egyptian football terms and read by two organizers |
| Permissions | Notifications only, asked after the first match is created or joined, with a reason |
| Design system | Theme tokens and `components/ui`; a pattern used twice becomes a component |

### 2.6 iOS and Android

| Topic | iOS | Android |
|---|---|---|
| Testing | Paid Apple account and a real iPhone through TestFlight; no Mac needed. From the end of Phase 1, then every release | A real low-cost phone (3–4 GB memory), plus an emulator |
| Going back | Header back button and edge swipe on every pushed screen | System back and gesture; Create goes back one step |
| Push | Permission prompt can be shown once, so explain first | Permission on Android 13+; channels for "match changes" and "suggestions"; some brands delay push to save battery, so reminders never carry the only copy of important news |
| Links | Universal links file on the domain | App links file with the Play signing key's fingerprint |
| Layout | Safe areas, Dynamic Island | Edge-to-edge, gesture bar, keyboard resize |
| Store rules | [Content rules (1.2)](https://developer.apple.com/app-store/review/guidelines/): filter, report, block, contact details. Account deletion in the app. Phone sign-in alone does not appear to require Sign in with Apple (4.8) | [Account deletion in the app **and** on a web page](https://support.google.com/googleplay/android-developer/answer/13327111). Data safety form. 12-tester rule |
| Pilot | In the pilot through TestFlight or the App Store. In the alpha, iPhone users join on the web | Alpha and pilot |

### 2.7 Security and privacy checklist

Checked in Phase L and on every release. Expands TECHNICAL_ARCHITECTURE §7.

- **Access:** an ownership or role check in every use case, with a test for 401, 403 and someone else's match. Join tokens and share codes are random, stored hashed where possible, and can be reset.
- **Sessions:** short access tokens, rotating refresh tokens, encrypted on the device. The service key is never in the app or the repository.
- **Codes:** limits per number, per IP and per day; Egyptian numbers only; a daily spend cap that switches sending off.
- **Input:** strict schemas; paging limits; place links only to Google Maps hosts, group links only to `https://chat.whatsapp.com/`; names and notes always escaped on the web page.
- **Data kept:** the minimum. No location, no gender, no photos. Phone numbers never shown to others; age shown at most as a band. Web joiners' names are removed 90 days after the match (confirm with the lawyer).
- **Logs and analytics:** no names, phone numbers or tokens.
- **Supply chain:** lock file enforced in CI; Dependabot alerts on; no automatic `npm audit fix`.
- **Accounts:** two-step sign-in on GitHub, Expo, Supabase, the host, Apple and Google. One stolen account is the likeliest breach for a solo developer.

### 2.8 Reliability and operations

| Topic | Plan |
|---|---|
| Targets | Join and create succeed 99.5% of the time; p95 under 800 ms from Egypt; crash-free sessions at least 99.5% |
| Peak time | Thursday and Friday evenings. **No deploys from Thursday noon to Saturday morning** except fixes |
| Bad network | Saved data shown with its age; creating requests retried with the same key |
| Alerts | Uptime check every minute on a real read; Sentry; job failures; code spend |
| Kill switches | Server settings turn off sign-ups, web joining or alerts without an app release |
| Backups | Nightly export in the alpha; Supabase Pro daily backups from the pilot; restore drill under 4 h |
| Rollback | Redeploy the previous API; republish the previous update. Database changes only add first and remove a release later |
| Old apps | The API stays compatible with every supported version; CI runs the last released contract against the new API |
| If the developer is away | A one-page runbook: where everything runs, how to restart, how to turn features off |

**Costs, in short:** 0B and the alpha can run on free plans plus a small API host, a domain and the message costs. From the pilot, add Supabase Pro ($25 a month), Apple ($99 a year) and Google ($25 once). Details in DECISIONS §3.

### 2.9 Testing, environments and release

| Level | Tool | Covers | When |
|---|---|---|---|
| Unit | Jest (`jest-expo`) in the app, Vitest in the API | Match rules, dates, digits, plurals | Every commit |
| Components | React Native Testing Library, MSW | Forms, states, error messages | Every pull request |
| API | Vitest + Postgres in CI | Endpoints, access, concurrency, jobs | Every pull request |
| Web | The browser walkthrough; extended to the join page | Screens in both languages and themes | Every pull request |
| End to end | Maestro on Android; iOS in EAS Workflows if the plan allows | The critical journeys and links | Before a release |
| By hand | Device checklist (Phase E list, extended) | Low-cost Android, iPhone, Arabic, slow network, push | Every release |

Goal: every match rule and every access path has a test. No blanket percentage.

| | Database | API | App |
|---|---|---|---|
| development | Supabase development project | local | EAS `development` |
| preview | staging project (free plan; pauses when idle) | staging | EAS `preview`: APK and TestFlight |
| production | Supabase Pro | production | EAS `production`: stores |

- `eas update` for JavaScript-only fixes; `eas build` for native changes; staged rollout on Play.
- Merge to main deploys staging. A release tag with manual approval backs up, migrates, deploys the API, then ships the app. The API always goes first.
- Docker is optional: use the cloud development database locally and Postgres in CI, because drive C is nearly full.

### 2.10 Definition of Done

**A task:** meets its acceptance criteria; CI is green; new logic has tests; checked in English and Arabic, light and dark; committed; `CLAUDE.md` updated.

**A phase:** every task done; a preview build tested on a real Android phone, and on an iPhone from Phase 1; docs match the code; known limits written down.

**Production-ready:** every MVP feature passes on both platforms; concurrency, access and privacy tests pass; section 2.7 signed off; restore and rollback rehearsed; alerts reach a person; the forced-update path tested from an old build; legal advice followed; store listings approved.

### 2.11 Risk register

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Not enough local players and organizers | High | High | Slice 1 needs no network; one area; organizers recruited by hand; anchor matches |
| R-02 | WhatsApp is "good enough" | High | High | Work with WhatsApp, not against it (P-09, roster message); paper test; gate G1 |
| R-03 | Solo developer overload | High | High | Slices, a written cut order, gates, a deploy freeze at weekends |
| R-04 | No-shows destroy trust | Medium | High | Reminders, waitlist offers, attendance record |
| R-05 | Data protection rules block or price out the launch | Medium | High | Gate G0; collect almost nothing; decide hosting early |
| R-06 | Name conflict after a store upload | Medium | High | Clearance first; the app ID is permanent |
| R-07 | A recycled phone number opens a stranger's old account | Medium | Medium | Confirm the profile on a new device after long inactivity; recovery method after the pilot |
| R-08 | Message costs or fraud | Medium | Medium | WhatsApp first, web joining without codes, limits, a spend cap |
| R-09 | WhatsApp Business approval is slow or refused | Medium | Medium | Apply in 0A; SMS fallback; local provider through the same adapter |
| R-10 | Pranks or strangers through a leaked link | Medium | Low | Organizer removes people and resets the link; size limits |
| R-11 | Over-filled match under load | Low | High | One roster function, row lock, concurrency tests |
| R-12 | Harassment in public matches | Medium | High | Report, block, approval, hidden phone numbers, 24 h response |
| R-13 | iOS problems found late (Windows only) | Medium | Medium | TestFlight from the end of Phase 1; join page tested on iPhone |
| R-14 | Push delayed by phone makers' battery saving | High | Medium | Trial in 0B; WhatsApp messages carry the important news |
| R-15 | Pilot lands in exams, summer or Ramadan | Medium | High | Choose area and season together in 0A |
| R-16 | Drive C full breaks tools | High | Medium | Caches on drive A; no local Docker needed |
| R-17 | An SDK upgrade breaks libraries | Medium | Medium | Upgrade at the start of a phase; few native libraries |

### 2.12 Open questions for the owner

1. **P-09:** may friends join a private match with only a first name? This is the biggest product decision here.
2. **P-11:** build the organizer loop first, with public matches after the alpha?
3. P-01 and P-02: WhatsApp codes first, and Hono instead of NestJS?
4. P-07: side menu or five tabs?
5. How many hours a week, what monthly budget, and is there a registered company?
6. Which area, and which season for the pilot?
7. Is 3 hours the right waitlist cut-off?
8. Confirm the name LetsKorra and rename the `yala-shoot` folder when convenient.

### 2.13 Docs to bring into line once these are decided

- `TECHNICAL_ARCHITECTURE.md`: Hono (P-02), sign-in (P-01), no uploads (P-03), no PostGIS or maps yet (P-05, P-10), web join page (P-09), no gender rule.
- `DATABASE_DESIGN.md`: the changes listed in section 2.3.
- `API_SPECIFICATION.md`: web join, leave and repeat endpoints; longer share codes; remove `audience`, `gender` and media.
- `PRODUCT_REQUIREMENTS.md`: men only (launch segment, the "Nada" persona); the two slices; journey J3 without an install.
- `MOBILE_APP_STRUCTURE.md`: navigation (P-07), blue and red theme, no "➕", no i18next, no map or location libraries, no audience on cards.
- `DECISIONS_AND_ASSUMPTIONS.md`: D-07, D-08, D-10, D-15, D-16.
- `my-app/AGENTS.md`: the lint instruction, until Phase 0B sets lint up.
