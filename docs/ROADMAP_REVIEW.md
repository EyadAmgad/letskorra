# LetsKorra — Roadmap Review

> Both reviews are about the public-product plan, now in [FULL_PRODUCT_PLAN.md](FULL_PRODUCT_PLAN.md). The app is now for friends only (2026-12-23).

Date: 2026-12-23 · Reviewed: [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) as of 2026-12-21, the other planning docs in `docs/`, and the app in `my-app/`.
The improved plan is in the new [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md). This file explains why it changed.

> Sections A and B are the first review. Their section numbers refer to the roadmap as it was then. The [second review](#second-review--2026-12-23) at the end is the current one.

## A. Executive review

**Overall:** the product thinking is above average. The engineering plan is sound but sized for a team, not for one developer. The demo work is real, but nothing protects it or carries it into the product.

**What is good and was kept**
- Organizer-first strategy, honest cold-start plan, and "no fake matches".
- Saying no to things that look impressive but fail early: booking without owner commitment, chat, payments, star ratings, and a browsable player list.
- Data integrity in the database: one capacity function, row locks, a booking exclusion constraint, idempotency keys.
- Push notifications, safety tools and analytics before the pilot, not in a late "hardening" phase.
- Taking the data protection law (PDPL), Arabic right-to-left layout, and Cairo time zone and daylight saving seriously from the start.

**Main weaknesses**
1. Nothing is safely in version control (Critical).
2. The MVP is about 2× too large for one developer, and the durations assume 1–2 developers (Critical).
3. The demo has no exit plan: its data model, state handling and time logic differ from the product design, and nothing says what carries over (High).
4. No automated tests, no lint and no CI, which contradicts `my-app/AGENTS.md` (High).
5. The sign-in design has four paths plus a separate phone check, where one would do (High).
6. iOS is claimed but has no test path: no Mac, no bundle ID, and every check so far was on the web build (High).
7. Product gaps that pilot users will hit in week one: kick-offs after midnight, match length, price changes after people join, and waitlist promotion just before kick-off (High).

**Most important improvements made**
- One plan in two parts (finish the demo, then the product), with acceptance criteria you can measure and a clear list of what carries over.
- MVP cut down for one developer: phone-number sign-in only, no photo uploads, curated pitches only, and no map for matches.
- Phase 0 split into calendar-time work that can start now (legal, name, accounts, interviews) and technical foundation work.
- Testing, lint and CI start in Phase 0 and grow with each phase, instead of arriving at the end.
- A risk register and a production Definition of Done.

## B. Brutal roast

Each issue has the problem, why it matters, the likely consequence, the fix, and a priority.

### Process and engineering hygiene

**B1. The work is not under version control.** Critical.
- *Problem:* `my-app/.git` has a single "Initial commit" and 63 uncommitted changes, so all of Phases A–D are uncommitted. `docs/`, `CLAUDE.md` and `README.md` are outside any repository.
- *Why it matters:* one bad command or a full disk (drive C is nearly full) can lose days of work. There is no record of why anything changed.
- *Consequence:* lost work, and no way to undo a regression.
- *Fix:* one git repository at `a:\yala-shoot` that holds the docs and the app. Commit the current state before Phase E. Push to a private remote.

**B2. No tests, no lint, no CI.** High.
- *Problem:* the only checks are `tsc` and a browser walkthrough script. `AGENTS.md` says "Run lint and typecheck before declaring any task done", while `CLAUDE.md` says ESLint is not set up.
- *Why it matters:* the logic most likely to carry into the product has no tests: spots left, the draft rules (`stepErrors`, `firstInvalidStep`), and the saved-state merge (`persistence.ts`).
- *Consequence:* regressions are found only by hand, and the conflicting instructions confuse every contributor, AI assistants included.
- *Fix:* Phase 0 adds `npx expo lint`, `jest-expo` with unit tests for `model/`, and GitHub Actions. Until then, mark the lint rule as "not yet set up" in AGENTS.md (a doc decision for the owner).

**B3. Three plans in one file, and progress is tracked in two places.** Medium.
- *Problem:* "Day 1/Day 2", "Phases A–E" and "Phases 0–6" overlap. The roadmap and `CLAUDE.md` both carry status.
- *Consequence:* the two drift apart, and readers cannot tell what is current.
- *Fix:* the roadmap holds the plan and `CLAUDE.md` holds the progress. Finished demo work is compressed into a summary.

**B4. Acceptance criteria that cannot fail.** Medium.
- *Problem:* "Looks consistent in both languages", "No layout problems", "Polished demo".
- *Consequence:* "done" becomes a mood.
- *Fix:* every criterion names a check: a screen list, a device, a font scale, a pass or fail result.

### Scope and estimates

**B5. The MVP is too big for one developer.** Critical.
- *Problem:* the MVP holds three social sign-ins plus email plus phone OTP, a photo upload and re-encoding pipeline, PostGIS search, a map for matches and one for pitches, custom locations with privacy rules, a full participant state machine, guests, waitlists, approvals, push with receipts, reminders, area alerts, a server-rendered share page with universal links, moderation, admin, payment and attendance marks, account deletion, and full Arabic support. The plan gives this 10–13 weeks for "1–2 developers".
- *Why it matters:* realistically that is 6–8 months for one person. A plan that is late from week 3 stops guiding decisions.
- *Consequence:* the pilot slips, or quality is cut silently (tests first).
- *Fix:* cut scope rather than quality. See section 2.1 of the roadmap: phone sign-in only, initials instead of photos, curated pitches only, a list instead of a map for matches. Estimates are now for one full-time developer: about 4–5 months to the pilot.

**B6. Phase 0 is overloaded, and its slow items are mostly waiting time.** High.
- *Problem:* 38 interviews, a legal consultation, trademark clearance, store accounts, five technical trials, the monorepo and CI, all in 2–3 weeks.
- *Why it matters:* legal advice, trademark searches and Apple organization enrollment (it needs a D-U-N-S number) take weeks of waiting, not of work.
- *Consequence:* Phase 0 runs to 6+ weeks, or blocking items get skipped.
- *Fix:* start the waiting-time items now, alongside Phase E. Use the existing demo as the interview prototype instead of building a separate clickable mock-up. Reduce interviews to 10 organizers, 10 players and 5 managers, which is enough for direction.

**B7. The demo has no exit plan.** High.
- *Problem:* the demo stores server data in Zustand (`useMatchesStore`), which `MOBILE_APP_STRUCTURE.md` explicitly forbids for the product. Participants are a `participantIds` string array with no status. Price is whole EGP, not minor units. Times use the device's local time zone, not the venue's. Every match is 60 minutes long.
- *Why it matters:* without a written carry-over list, either everything is rewritten (waste) or the demo model leaks into the product (debt).
- *Fix:* section 1.4 of the roadmap lists what is kept, adapted and thrown away.

### Architecture

**B8. Sign-in has four paths plus a separate phone verification.** High.
- *Problem:* Google, Apple and email-code sign-in, and then phone OTP before the user can join or create anything.
- *Why it matters:* there are four integrations to build, test and support. Offering Google sign-in on iOS forces Sign in with Apple. The join funnel has two identity steps.
- *Consequence:* weeks of auth work and more drop-off on the very first join.
- *Fix:* **phone OTP as the only MVP sign-in.** Phone verification is required anyway (D-10). Phone sign-in is not a third-party login, so Sign in with Apple is not required. Trade-offs: OTP cost on each new device (sessions are long-lived) and recycled phone numbers (see the risk register). Add Google or Apple later as recovery options.

**B9. NestJS is heavy for one developer.** Medium.
- *Problem:* `TECHNICAL_ARCHITECTURE.md` itself lists "needs a Zod–Nest adapter" and "more boilerplate". NestJS's dependency injection and decorators mostly help teams agree on conventions.
- *Fix:* keep the modular monolith and its four layers, but use **Hono with `@hono/zod-openapi`**. The Zod schemas in `packages/contracts` then become the request validation, the TypeScript types and the OpenAPI document directly. Decide after a short backend spike in Phase 0. NestJS remains acceptable if a second backend developer joins.
- *Rejected:* Expo Router API routes on EAS Hosting. They run on Cloudflare Workers, which do not suit long Postgres transactions with row locks or a pg-boss worker.

**B10. The photo upload pipeline is in the MVP.** Medium.
- *Problem:* signed URLs, content checks, re-encoding and removing location data from photos is a full subsystem with its own security risks, built for avatars.
- *Fix:* initials avatars in the MVP. Admins upload venue photos straight to Storage. User photos come after the pilot.

**B11. Expo Go is the test environment, but the product needs development builds.** High.
- *Problem:* the README admits that Expo Go ignores forced right-to-left layout. Push notifications also need a development build. The "real phone" checks in Phase E would run in Expo Go.
- *Consequence:* Arabic layout bugs show up only in the published APK.
- *Fix:* Phase E tests the preview APK, not Expo Go. From Phase 0, all work uses a development build.

**B12. iOS is a claim, not a plan.** High.
- *Problem:* development is on Windows. `app.json` has no `ios.bundleIdentifier`. Every check so far ran on the web build.
- *Fix:* add the bundle ID in Phase 0. Test iOS through TestFlight on a real iPhone (borrowed if needed), and optionally on EAS's cloud iOS simulator. Phase 0 includes push working end to end on iOS.

**B13. Docker on a nearly full drive C.** Medium.
- *Problem:* the plan uses local Docker Postgres and Testcontainers. On Windows, Docker Desktop stores its WSL data on drive C by default.
- *Fix:* move Docker's data location to drive A before installing, or use a cloud Supabase development project locally and run Testcontainers only in CI.

**B14. Arabic plurals are not planned.** Medium.
- *Problem:* the demo's `tr()` only substitutes values. Arabic has six plural forms, so "{n} spots left" cannot read correctly in Arabic for most counts.
- *Fix:* add plural keys based on `Intl.PluralRules`. Check in Phase 0 that Hermes supports them for `ar`, or add a polyfill. Keep the small `tr()` rather than adding i18next.

**B15. Small database gaps.** Low.
- `notifications.dedupe_key` is unique across the whole table. It should be unique per user, `(user_id, dedupe_key)`.
- There is no `series_id` linking repeated weekly matches, which "repeat with the same roster" and history both need.
- There is no organizer handover, and an organizer who deletes their account cancels every future match.
- The design notes call staging "a separate Supabase project", which can mean a second Pro plan. A free-tier staging project pauses when idle. Accept that, or budget for it.

**B16. Analytics are named, not designed.** Medium.
- *Problem:* the pilot is judged on fill rate, repeat organizers and no-shows, but no event list exists.
- *Fix:* Phase 1 defines the event list (names, properties, no personal data), and Phase 2 checks it against the pilot dashboard.

### Product

**B17. Kick-off times and match length do not fit Egyptian football.** High.
- *Problem:* the Create flow offers 08:00–23:00 and fixes every match at 60 minutes. Late-night matches (00:00–02:00) are common, especially in Ramadan, and 90 minutes is common too.
- *Fix:* product Create supports kick-offs from 00:00 to 23:30 in 30-minute steps (after midnight shows as "the night of …") and lengths of 60, 90 or 120 minutes. The demo notes this as a known limit.

**B18. Missing match rules.** High.
Each of these will cause a dispute in the pilot:
- **Price or time change after people joined:** confirmed players must be told, and a price rise needs them to confirm again or lets them leave without a late-cancel mark.
- **Waitlist promotion just before kick-off:** promoting someone 30 minutes before start who never sees the push leaves a hole. Inside the cut-off, offer the spot to the whole waitlist, and the first to accept gets it.
- **Under-filled match:** prompt the organizer at T−3 h with "cancel or keep".
- **Organizer handover:** needed before account deletion and for co-organizers.
- **Blocked users in the same public match:** decide whether the roster hides them or the join is refused. Refusing is simpler and safer.

**B19. "Teams" in the brief versus the plan.** Medium.
- *Problem:* the brief lists teams as a core need, but the plan correctly defers them. What organizers really have is a *regular squad*: the same 10–14 people every week.
- *Fix:* the MVP gets "repeat with the same roster" (invites last week's players). This covers most of what "team" means for pickup football. Formal teams, captains and challenges stay after the pilot. Team balancing (split by self-rated level) is the first item after the pilot: it is cheap and valuable at the pitch.

**B20. Arabic digits rejected.** Medium. This is the known open item.
- *Fix:* every number and phone input converts Arabic-Indic digits (٠–٩) and Persian digits (۰–۹) to 0–9 before checking the value. The demo fix belongs in Phase E.

### UX/UI

**B21. The docs disagree about navigation and visual style.** Low.
- *Problem:* `MOBILE_APP_STRUCTURE.md` says five stable tabs including Profile, a "pitch-green accent", and "➕ Create". The built app has a side menu with four tabs, blue and red colors, and the no-emoji rule in `CLAUDE.md`.
- *Fix:* the roadmap records the built design as current. For the product, it recommends dropping the side menu: Profile becomes a tab, and its settings (language, dark mode, about) move to Profile > Settings. On iOS a side menu is less discoverable, and the menu's items are settings anyway. This is an open decision for the owner.

**B22. No UX standards a reviewer can check against.** Medium.
- *Problem:* empty, loading, error and offline states, confirmations, form behavior, accessibility and motion are mentioned, not specified.
- *Fix:* section 2.4 of the roadmap gives UX rules that every screen must pass.

### Release

**B23. The web output setting contradicts the plan.** Low.
- *Problem:* Day-2 task 10 says to set `web.output` to `static`. `app.json` is still `single`, and the README deploys with `eas deploy`.
- *Fix:* Phase E keeps `single` unless the deploy needs `static`. Check this against the SDK 58 EAS Hosting docs before publishing.

**B24. The product name is still open, and the brief uses the rejected one.** High, because it blocks store uploads.
- *Problem:* the brief says "Yala-Shoot", which D-01 rejected because it collides with a sports-piracy brand. The folder is still `yala-shoot`. The app ID `com.letskorra.app` cannot change after the first store upload, and clearance is still open.
- *Fix:* name clearance is the first item in Phase 0A and a gate before any store upload. Rename the folder when convenient.

---

# Second review — 2026-12-23

A second pass over the revised roadmap, checked against the code after Phase E tasks E1 to E4. The first review fixed hygiene and scope. This one questions the **order of work and the core bet**. The new plan is in [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md).

**Verdict:** the plan was well engineered and aimed at the wrong moment. It would have delivered a solid app in month 5 and only then asked whether anyone prefers it to WhatsApp.

## Roast

**C1. The riskiest assumption was tested last.** Critical.
- *Problem:* the risk register rates "WhatsApp is good enough" High/High, yet real organizers first touched the product at the pilot, after about 20 weeks of work.
- *Consequence:* months spent on discovery, alerts and moderation for a loop nobody may repeat.
- *Fix:* organizer loop first, a 3-week alpha after about 9 weeks of work, and gates that can stop the project (P-11).

**C2. Joining was harder than the thing it replaces.** Critical.
- *Problem:* a friend had to install an app, wait for a code, and enter a birth date, to say "I'm in". On WhatsApp that is one message. The docs also admit that a match is lost when someone installs from a link.
- *Consequence:* the organizer ends up typing guests in by hand, which is the job the app promised to remove.
- *Fix:* join from the web page with a first name (P-09). It also gives iPhone users a way in from day one.

**C3. Sign-in cost was never calculated.** High.
- *Problem:* "OTP cost" appeared as a risk with no number. Twilio lists $0.3959 per SMS to Egypt. Thirteen friends joining one match would cost about $5, and 1,000 codes about $400.
- *Fix:* WhatsApp codes first, SMS as fallback, no code for private matches (P-01, P-09).

**C4. Curated pitches only would lose the first organizers.** High.
- *Problem:* if an organizer's regular pitch is not among the 30 listed, they cannot create their match.
- *Fix:* a typed place for private matches; curated pitches for public ones (P-04).

**C5. Who-has-paid came last.** High.
- *Problem:* collecting money is one of the five pains in the product brief, and payment marks were in Phase 2C, just before launch.
- *Fix:* moved to Phase 1. It costs little and organizers feel it every week.

**C6. Location technology for one neighbourhood.** Medium.
- *Problem:* PostGIS, a map library, a Google key and a location permission, to sort about 30 pitches in one area.
- *Fix:* an area list and a Directions button (P-05, P-10). This also removes the most sensitive data from the legal question.

**C7. Clock changes were mentioned, not specified.** Medium.
- *Problem:* Egypt's clocks change at midnight between Thursday and Friday, which is peak football time. In 2027, 00:00–00:59 on Friday 30 April does not exist, and 23:00–23:59 on Thursday 28 October happens twice (checked with the time-zone database).
- *Fix:* exact acceptance tests in Phase 1.

**C8. The calendar was ignored.** Medium.
- *Problem:* "4–5 months" from January lands in June: exams and an empty campus, if the pilot area is a campus.
- *Fix:* choose area and season together (R-15).

**C9. No plan for running it alone.** Medium.
- *Problem:* backups and alerts were listed, but not who is awake on Thursday at 22:00.
- *Fix:* section 2.8: reliability targets, a deploy freeze at peak time, kill switches, a runbook.

**C10. Store rules were incomplete.** Medium.
- *Problem:* Google Play also requires a **web page** for account deletion; the plan had only the in-app path. Apple requires a content filter and contact details beside report and block. Automatic build numbers were missing.
- *Fix:* section 2.6, a side-by-side iOS and Android plan.

**C11. The finished demo breaks its own UX rules.** Low, and cheap to fix.
- Screens opened from a link have no back button, which matters once the web link is public.
- Filter and choice chips are about 38 px high; the rule is 44.
- On the web at phone width, the fourth tab is cut off ("My Matche").
- Leaving a match asks for no confirmation.
- *Fix:* Phase E tasks E10 and E11.

**C12. A tool change with no problem behind it.** Low. pnpm was planned although npm works. Fix: npm workspaces (P-12).

## What was right and stays

One API with the rules on the server; the roster lock; Postgres constraints; Hono; no chat, payments, ratings or photos in the MVP; the booking gate; Arabic first; testing from the foundation phase; the store and force-update discipline.

## What this review could not confirm

- **Data protection law:** two law-firm pages refused automated reading; the points in Phase 0A come from search summaries. A lawyer must answer them.
- **WhatsApp code prices:** third-party lists disagree (about $0.004 to $0.065). Get a quote.
- **Estimates** are judgement, not measurement.
- **Demand:** nothing here shows that organizers want this. Only the interviews and the alpha can.
