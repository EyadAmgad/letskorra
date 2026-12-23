# LetsKorra — Decisions and Assumptions

Status values: **Proposed** (recommended, awaiting your confirmation) · **Open** (needs information).

## 1. Decisions

| ID | Decision | Why | Trade-off | Status |
|---|---|---|---|---|
| D-01 | Name the product **LetsKorra** (identifiers: `letskorra`) | Owner's choice (2026-12-20). Earlier candidates: "Yala Shoot" (collides with a pirate streaming brand, [TorrentFreak](https://torrentfreak.com/egypt-continues-sports-piracy-crackdown-but-the-main-target-remains-220826/)) and "Yala-Koora-Goal" (close to Yallakora) | "Korra" is also the title character of Nickelodeon's *The Legend of Korra*, which can crowd search results; written as one word so the display name matches the domain and app ID | Decided; **clearance open**, settle before first store upload |
| D-02 | Organizer-first product | One organizer brings a full roster | Less "social" at launch | Proposed |
| D-03 | No booking in MVP; curated directory | Availability is false without owner discipline | Less impressive | Proposed |
| D-04 | No in-app chat in MVP; WhatsApp link | Cost and moderation | Conversation happens off-app | Proposed |
| D-05 | No money handling in MVP | Regulation, refunds, trust | Organizer still collects | Proposed |
| D-06 | No browsable player list in MVP; area alerts instead | Privacy, spam, empty-list effect | "Find players" is indirect | Proposed |
| D-07 | NestJS modular monolith + Supabase Postgres/Auth/Storage | One language, clear business layer, little ops | Slower start than Supabase-only | Proposed |
| D-08 | PostGIS; no Redis, no websockets at start | Enough for pilot scale | Revisit later | Proposed |
| D-09 | 18+ only | Children's data and safety obligations | Excludes many young players | Proposed, confirm with lawyer |
| D-10 | Phone verification required to create or join | Accountability | OTP cost and friction | Proposed |
| D-11 | Arabic and English with RTL from the first screen | Retrofitting RTL is expensive | Slightly slower UI work | Proposed |
| D-12 | Men only: no women's or mixed matches, and no audience label | Owner's choice of target (2026-12-23). Replaces the men / women / mixed labels | Leaves out women players | Decided |
| D-13 | Attendance record instead of star ratings | Objective, less abuse | Organizer marks can be unfair; allow dispute via report | Proposed |
| D-14 | Guests without accounts occupy spots | Essential for cold start | Guests are unaccountable | Proposed |
| D-15 | `react-native-maps`; no Places or geocoding APIs | Cost and terms | Manual venue data | Proposed |
| D-16 | pnpm monorepo with shared contracts | No type drift | Some tooling setup | Proposed |

## 2. Assumptions (validate in Phase 0)

| ID | Assumption | How to test | If false |
|---|---|---|---|
| A-01 | Organizers find WhatsApp coordination painful enough to switch | Interviews, prototype | Rethink the core |
| A-02 | Most pitches are booked by phone or WhatsApp, often with a deposit by InstaPay or mobile wallet, balance in cash | Manager interviews | Redesign Phase 4 |
| A-03 | Managers will not reliably maintain an online calendar without clear benefit | Manager interviews | Booking can move earlier |
| A-04 | Android is most of the audience | Pilot survey | Change device priority |
| A-05 | A campus or neighbourhood gives enough density | Waitlist sign-ups | Pick another |
| A-06 | Players will verify a phone number | Funnel data | Offer verification later in the flow |
| A-07 | Some strangers will accept strangers into matches | Interviews | Product becomes a group-management tool |
| A-08 | 1–2 developers, small budget | You confirm | Re-plan |

## 3. Running cost outline (indicative, verify)

| Item | Note |
|---|---|
| Supabase Pro | About $25/month once live; free tier for development |
| API hosting | Roughly $10–50/month at pilot scale (estimate) |
| OTP messages | Per message, likely the largest variable cost; get an Egypt quote for SMS and WhatsApp |
| Apple / Google accounts | $99/year and $25 once |
| EAS, Sentry, PostHog | Free tiers likely sufficient at first |
| Domain | Small yearly fee |
| Legal and data protection compliance | Unknown; get a quote early |

## 4. External integrations to evaluate before relying on them

| Integration | Question |
|---|---|
| OTP provider (WhatsApp or SMS, possibly local via Supabase's send-SMS hook) | Delivery rate, sender registration, price in Egypt |
| Payment gateway | Onboarding requirements for a startup, fees (Paymob is widely quoted at 2.75% + 3 EGP, unconfirmed), refunds |
| InstaPay | Whether any permitted way exists to confirm a transfer automatically |
| Install attribution / deferred deep linking | Worth the cost? |

## 5. Questions for you

**Blocking (answer before development)**
1. Will you get a trademark and store-name check of LetsKorra before the first store upload? (The app ID cannot be changed after publishing.)
2. Where is the pilot area, and do you know organizers and pitch managers there?
3. Who builds it, how many hours a week, and is the team stronger in TypeScript or Python?
4. What monthly budget, and can you fund legal advice and data-protection licensing?
5. Is there a registered company? (Needed for licensing, payments and possibly store accounts.)

**Needed before Phase 2**

6. Is 18+ acceptable for launch?
7. ~~Should women-only matches be visible only to women?~~ Answered 2026-12-23: the app is for men only (D-12).
8. Is Android-only acceptable for the first pilot?
9. Phone verification by WhatsApp, SMS, or both?

**Needed before Phase 4**

10. Which venues will commit to recording every booking?
11. Who bears deposit, cancellation and no-show risk?
12. Is revenue needed within the first year?

## 6. Facts checked on 2026-12-20

Based on web search summaries, several from secondary or vendor sources. Re-check before acting.

- Piracy brand: [TorrentFreak](https://torrentfreak.com/ace-shuts-down-major-live-streaming-sports-sites-and-settles-with-operator-221122/), [beIN/ACE actions](https://www.sportcal.com/media/bein-and-ace-claim-major-piracy-scalps-in-egypt/)
- Expo SDK: [SDK 58](https://expo.dev/changelog/sdk-58), [SDK 59 beta](https://expo.dev/changelog/sdk-59-beta)
- PDPL deadline: [Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/2026/10/egypt-personal-data-protection-law-update)
- Maps pricing: [Google pricing list](https://developers.google.com/maps/billing-and-pricing/pricing)
- Payments: [comparison](https://www.kerolosxgad.com/writing/payment-gateways-egypt-comparison)

Not checked online (from general knowledge): app-store policy details, Google Play tester requirement, library behaviour.
