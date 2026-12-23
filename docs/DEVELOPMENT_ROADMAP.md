# LetsKorra — Roadmap

Revised 2026-12-23. **Goal: an app for me and my friends to organize our football matches.** Not a public product.
Progress is tracked in `CLAUDE.md`. The earlier plan for a public product is kept in [FULL_PRODUCT_PLAN.md](FULL_PRODUCT_PLAN.md); it is not being followed, and neither are the other planning docs in this folder.

## What we have

A finished demo: Home, match details, Create in three steps, My Matches, Pitches, Profile, in English and Arabic, light and dark. The browser checks pass.

**The one big thing missing:** everything is saved on each phone separately. If you create a match, your friends cannot see it. Step 2 fixes that.

## How it will work

- You send your friends a link. They open it, type their name and the group code once, and they are in.
- Android friends can install the APK. iPhone friends use the web link, so no Apple account is needed.
- Everyone sees the same matches. Anyone in the group can create one, and join or leave.
- One button copies the list of players, ready to paste in the WhatsApp group.

**Setup:** the app talks directly to a free Supabase database. There is no server of our own to run. Expected cost: nothing.

## Steps

### Step 1 — Small fixes

| Task | Done when |
|---|---|
| Way back to Home on screens opened from a link or a refresh | Works in both languages |
| Bigger chips (44 px, now about 38); all four web tabs readable on a phone | Checked in the walkthrough |
| Ask before leaving a match | A wrong tap does not drop you |
| Latin names aligned correctly in Arabic | Looks right in the menu and About |

### Step 2 — Share matches between phones

| Task | Done when |
|---|---|
| Supabase project with three tables: players, matches, participants | Created from a script saved in the repository |
| First open asks for a name and the group code; the phone remembers it | A friend gets in within a minute |
| Only people with the code can read or change anything | A check without the code gets nothing |
| Joining goes through one database function that counts the spots | Two people tapping at once cannot both take the last spot |
| Only the person who created a match can edit, cancel or remove someone | Others are refused by the database, not only by the app |
| Replace the sample matches and players with real ones; Cairo time | A match made on one phone shows on another |
| Clear message when there is no internet | Nothing looks joined when it is not |

Before starting, tag the current version `demo` in git, so the sample-data version stays available to show people.

### Step 3 — What makes it useful every week

In this order:
1. **Copy the list for WhatsApp:** numbered names, spots left, time, place, price.
2. **Repeat last match** in one tap.
3. **Who paid:** the creator ticks names and sees what is still owed.
4. **Add a friend by name** when they do not use the app.
5. **Our pitches:** replace the invented ones with the places we play, with real numbers and prices.
6. Kick-off after midnight and at half past; 60, 90 or 120 minutes.

### Step 4 — Give it to friends

| Task | Done when |
|---|---|
| Publish the web link | Opens on an iPhone and an Android phone |
| Build the APK | Installs and works on a real Android phone, in Arabic too |
| Play one real match with it | The list in the app matched who showed up |

After that, only fix or add what the group asks for.

## Maybe later

Split players into two fair teams · waitlist when full · match history and who plays most · notifications (until then, WhatsApp does the job).

## Not doing

App stores, phone-number codes, public matches with strangers, maps, payments, chat, a separate server.

## Good to know

- A free Supabase project [pauses after a week without use and has no backups](https://supabase.com/pricing). Playing weekly may keep it awake; if it pauses, you restart it from the dashboard. Export the data now and then if you care about the history.
- Anyone with the group code can get in. Change the code if it spreads.
- Store first names only: no phone numbers, birth dates or locations.

## Rules that stay

- Flat colors, no gradients or emojis, red used sparingly, real icons. Every screen checked in English and Arabic, light and dark.
- Colors: blue `#1546A0` (main), red `#C8102E` (accent), navy `#0E1A2B`, off-white `#F5F4F0`.
- Features in `src/features/<name>/`, routes only in `src/app/`; packages through `npx expo install`.
- Before calling anything done: `npx tsc --noEmit`, `npx expo-doctor` and the browser walkthrough.
