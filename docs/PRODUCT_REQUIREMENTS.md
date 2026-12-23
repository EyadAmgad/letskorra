# LetsKorra — Product Requirements

Status: draft for confirmation · Date: 2026-12-20 · Companion: [DECISIONS_AND_ASSUMPTIONS.md](DECISIONS_AND_ASSUMPTIONS.md)

> **Name:** LetsKorra (chosen 2026-12-20). Trademark and store clearance is still needed. See decision D-01.

## 1. Vision

**Get a full match on the pitch with less chasing.**

LetsKorra helps an organizer fill and run a football match, and helps a player find a match they can rely on.

## 2. Core problem

Organizing an amateur match is a manual job, usually done by one person in a WhatsApp group:

1. Counting who is in, out, or "maybe".
2. Replacing people who drop out hours before kick-off.
3. Finding and booking a pitch by phone.
4. Collecting each player's share, often after paying a deposit personally.
5. Re-sending the time and location to everyone.

For players: no easy way to find a match outside their own circle, or to know it will happen.

The **organizer** is the primary user. One organizer brings 10–14 players, so the product must be useful to an organizer even when no stranger ever joins.

These pains are assumptions until validated (Phase 0 interviews).

## 3. What we challenge in the original idea

| Idea | Challenge | Decision |
|---|---|---|
| Social network for football | A feed needs constant content and moderation and does not fill matches | No feed or follows in MVP |
| Browse nearby players | Exposes people's whereabouts; invites spam and harassment; an empty list looks dead | MVP sends area-based "match needs players" alerts to opted-in users. Player directory in Phase 3, coarse location only |
| Real-time chat | Everyone already uses WhatsApp; chat needs moderation, offline sync and push tuning | Postponed. A match has an optional WhatsApp group link shown to confirmed players |
| Online pitch availability and booking | Data is only true if owners record **every** booking, including phone and walk-in ones | MVP is a curated directory with "call / WhatsApp to book". Booking is Phase 4, gated on owner commitment |
| In-app payments | Refunds, disputes, and regulation before product fit | MVP tracks who paid; money moves outside the app |
| Player statistics (goals, assists) | Nobody records them reliably | MVP stats = matches played and attendance |
| Ratings of players | Retaliation and bullying risk | Attendance record only; no public star ratings |
| Teams | Useful for retention but not needed to fill a first match | Phase 3 |

## 4. Target users and personas

**Launch segment:** men and women aged 18+ who play amateur football weekly or monthly, in one dense area of Egypt. University students and young professionals first.

| Persona | Profile | Needs | Frustrations |
|---|---|---|---|
| **Karim, the organizer** (24) | Books the same pitch weekly | Know the headcount, replace dropouts, collect money | Chasing replies, paying for no-shows |
| **Omar, the free agent** (21) | New to the area | Join a match near him at his level | No group, unsure if strangers' matches are real |
| **Nada, player and organizer** (22) | Plays in women's sessions | Clear who can join; control over who sees her | Unwanted contact, mixed-group surprises |
| **Hassan, pitch manager** (40, Phase 4) | Runs 2 pitches, notebook and phone | Fewer empty hours, fewer fake bookings | Will not use complex software |

## 5. Competitive landscape (checked 2026-12-20, from store and company self-descriptions)

| Product | Apparent focus |
|---|---|
| [Yalla Hagz](https://play.google.com/store/apps/details?id=com.yallahagz.yallahagz) | Football and padel booking, open matches |
| [Ehgezly](https://www.ehgezly.com/) | Football field booking with partner app |
| [Mal3abak](https://play.google.com/store/apps/details?id=com.mal3abak.app) | Pitch map, cash at pitch, owner management |
| [ملعبي / My Field](https://play.google.com/store/apps/details?id=com.onclick.mal3by) | Multi-sport booking and academies |
| [GOALARZ](https://www.goalarz.com/), [Courty](https://www.courty.io/), [Matchena](https://matchena.com/en) | Court booking |

Traction of these products is unverified. **Booking and "find players" are not unique.** Install and try at least three in Phase 0.

**Candidate advantages (hypotheses to test):**
- Best tool for the organizer: roster, waitlist, guests without accounts, payment tracking, one-tap WhatsApp share.
- Trust: attendance history, approval, women-only and mixed labels, block and report.
- Density in one area instead of thin national coverage.
- Arabic-first, fast on mid-range Android.

## 6. Cold-start plan

1. **Single-player value first.** The organizer uses it to manage their existing group. No network needed.
2. **Guests.** Organizer reserves spots for friends who do not have the app, so the count is right from day one.
3. **Share links** with a web preview that works in WhatsApp. Each match shared is acquisition.
4. **One beachhead:** one campus or 1–2 neighbourhoods the founder knows. Do not open a second until targets are met.
5. **Recruit 15–20 weekly organizers by hand.** Onboard them in person and fix their problems quickly.
6. **Pre-seed 20–30 pitches** in that area, verified by visit or call. Never launch an empty map.
7. **Anchor matches:** founder or ambassadors host 2–3 public matches a week at fixed times so free agents always find one.
8. **Area alerts** to opted-in players when a match needs people.
9. **Honest empty states:** "No matches yet in your area — create one" and "Notify me". No fake matches or fake players.
10. **Waitlist page** to measure demand per area before expanding.

## 7. User journeys

**J1 Organizer fills a match (primary):** sign in → create match (pitch, time, format, price) → add guests → share to WhatsApp → players join or request → approve → open spots trigger alerts → reminders → play → mark attendance and payments → "Repeat next week".

**J2 Free agent finds a match:** open app → browse without account → filter by area, date, level → open match → sign in → verify phone → join or request → notification → see location and group link → play.

**J3 Shared link:** tap link → web preview → open app or install → match screen → join.

**J4 Find a pitch:** map or list → filter → pitch details → call or WhatsApp → navigate → "Create match here".

**J5 Team (Phase 3):** create team → invite → schedule team match → members RSVP.

**J6 Booking (Phase 4):** choose slot → request → owner confirms → deposit paid offline → booking linked to match.

## 8. Scope

| Feature | MVP | Later |
|---|---|---|
| Google, Apple, email code sign-in; phone verification | ✅ | |
| Profile: name, photo, birth date, gender, positions, self-rated level, area | ✅ | |
| Guest browsing of matches and pitches | ✅ | |
| Create, edit, cancel, repeat match | ✅ | |
| Join, leave, approve, reject, waitlist, guests, remove | ✅ | |
| Share link and invite code | ✅ | |
| Match list with filters, and map | ✅ | |
| Curated pitch directory, call/WhatsApp, navigate | ✅ | |
| Push and in-app notifications, area alerts | ✅ | |
| Payment tracking (no money movement) | ✅ | |
| Attendance and match history | ✅ | |
| Report, block, account deletion | ✅ | |
| Arabic and English with RTL | ✅ | |
| Minimal admin (pitches, reports, suspensions) | ✅ | |
| Weekly availability preferences | | Phase 3 |
| Player directory and invitations | | Phase 3 |
| Teams and team matches | | Phase 3 |
| Pitch hours, live availability, booking, owner web dashboard | | Phase 4 |
| Reviews of pitches | | Phase 4 (only after a completed booking) |
| Chat, online payments, tournaments, leagues | | Phase 6 |

The MVP directory **may** show opening hours and price range as information, with a "last verified" date. It must not show slot availability.

## 9. User stories and acceptance (MVP)

| ID | Story | Key acceptance |
|---|---|---|
| US-01 | As a visitor I browse matches and pitches without an account | Joining or creating prompts sign-in and returns to the same screen |
| US-02 | As a user I sign in with Google, Apple or an email code | Account is created once per identity |
| US-03 | As a user I verify my phone before joining a public match or creating one | One number per account; number never shown to others |
| US-04 | As a player I set positions, level and area | Needed before first join; editable |
| US-05 | As an organizer I create a match in under 1 minute | Validated time, format, capacity, price; pitch or custom place |
| US-06 | As an organizer I choose auto-join, approval, or link-only | Behaviour matches the setting |
| US-07 | As a player I join or request to join | Confirmed spots never exceed capacity, even under simultaneous requests |
| US-08 | As a player I join a waitlist when full | First in line is promoted and notified when a spot opens |
| US-09 | As an organizer I add guest players by name | Guests consume capacity |
| US-10 | As a player I leave a match | Late leave (inside cut-off) is recorded and warned about first |
| US-11 | As an organizer I cancel a match | Reason required; all participants notified |
| US-12 | As an organizer I share a match | Link shows preview in WhatsApp and opens the app |
| US-13 | As an organizer I mark who paid and who attended | Visible to that player; editable for 72 h |
| US-14 | As a player I get reminders and changes | Push plus in-app; time or place change is highlighted |
| US-15 | As a user I report or block someone | Blocked users cannot see or join each other's matches or contact each other |
| US-16 | As a user I delete my account | In-app; personal data removed or anonymized |
| US-17 | As an admin I add and verify pitches and act on reports | Changes are audit-logged |

## 10. Non-functional requirements

| Area | Target |
|---|---|
| Platforms | Android first (assumed dominant in Egypt), iOS from the same code |
| Performance | p95 API under 500 ms from Egypt for lists; cold start under 3 s on a mid-range Android |
| Network | Usable on slow mobile data: cached lists, retry, compressed images |
| Availability | 99.5% monthly for MVP |
| Recovery | Daily backups; RPO 24 h, RTO 4 h for MVP |
| Localization | Arabic (Egypt) and English; RTL; Africa/Cairo including daylight saving; EGP |
| Internationalization | Currency codes, E.164 phones, per-location time zone, translatable reference data |
| Accessibility | Font scaling, screen-reader labels, AA contrast, 44 pt targets |
| Privacy | See security section of [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) |
| Store compliance | Account deletion, report/block for user content, Sign in with Apple alongside Google on iOS |

## 11. Success measures (pilot targets, to revisit)

- **North star:** matches played with a full roster per week.
- Fill rate (matches reaching required players): ≥ 70%.
- Organizers creating a second match within 14 days: ≥ 40%.
- No-show rate among confirmed players: < 10%.
- Free agents' join requests answered within 6 hours: ≥ 80%.

**Stop or rethink** if after 8 weeks of active pilot fewer than 8 organizers are using it weekly.

## 12. Monetization (none in MVP)

| Option | When | Note |
|---|---|---|
| Pitch owner subscription (calendar and bookings) | Phase 4+ | Most promising; owners get direct value |
| Booking commission or deposit fee | After online payments | Owners may bypass the app; keep low |
| Promoted pitches, sponsorships | With traffic | Label clearly |
| Tournament and league fees | Phase 6 | Operationally heavy |
| Organizer premium | Unlikely early | Do not tax the people who bring the players |
| Banner ads | Not recommended | Low revenue, worse experience |

Bookings of physical pitches are real-world services, so app-store rules permit (and expect) non-store payment methods. Digital-only upgrades would have to use in-app purchase.

## 13. Challenges

- Cold start and area density.
- No-shows destroying trust.
- Owners unwilling to keep a calendar.
- WhatsApp is "good enough": the app must save the organizer real time.
- Seasonality: summer heat, Ramadan night peaks, exam periods.
- Safety of meeting strangers.
- Legal duties under Egypt's data protection law.
