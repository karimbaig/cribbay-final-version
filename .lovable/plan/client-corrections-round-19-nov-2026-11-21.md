# Client corrections round (19 Nov)

All seven corrections are applied to the real screens, so iOS screens, Android screens and the prototype all update together. A new **Revisions** page shows each edited screen (iOS and Android side by side) with a short note on what changed.

## Changes

1. **Provider setup: "What do you offer?"**
   - Replace the 4 tiles with a clean dropdown field. Tapping it opens a searchable sheet with about 20 services (Plumbing, Electrical, Cleaning, Painting, Carpentry, AC repair, Generator repair, Tiling, Pest control, Moving, Interior design and more).
   - The user picks 1 or 2 services. The picked ones show as removable chips with a "2 of 2 selected" counter.
   - An extra "limit reached" screen shows the other options greyed out, with a short note: "You can offer up to 2 services."

2. **Remove host earnings**
   - Delete the Earnings overview and the Earnings-by-booking screens, plus "Earnings" in the provider bottom bar (it becomes Overview, Requests, Messages, Profile).
   - Shortlet payouts (bank account and payout history) stay in the host flow, because shortlet payments are online.
   - Referral earnings stay as they are. You reach them from Profile → "Refer & earn" on every account type.

3. **Naira spacing**
   - Fix "Minimum withdrawal is ₦5,000" and fix the shared price mark so it always has a normal space before it in sentences.
   - Then check every screen for the same problem.

4. **How rewards work**
   - Each reward (Renter verifies, Landlord lists a home, Agent subscribes) becomes an expandable row. One row is shown open, explaining what the user must do and when the reward is credited (after the 14-day hold).
   - Add ₦ to 50,000 and 5,000 in the blue info box.

5. **Account type at sign-up (Step 1 of 3)**
   - Only three options: Renting, Letting, Home service provider.
   - Tapping Letting opens a sheet: "Are you the landlord of the property or an agent?" Landlord goes to the landlord sign-up, Agent goes to the agent sign-up.
   - No yearly rent or shortlet question at sign-up.

6. **Listing creation wizard**
   - Step 1 asks "Yearly rent or Shortlet?". Then one question per screen with a progress bar and a "Draft saved" note.
   - The steps change with the type: shortlet adds nightly price, house rules and check-in.
   - The first time someone creates a shortlet listing, one short "Shortlet setup" step asks for payout bank details and the required documents.
   - Switch account type becomes "Switch role" (Renting ↔ Letting) on one account.

7. **Sign in ("Welcome back")**
   - A gentle carousel of home photos with dots, and a larger logo.
   - A warm tagline under "Welcome back", e.g. "Good to see you. Your next home is waiting."
   - Balanced spacing, with "Create account" as a clear second button.
   - The brand name still comes from one place, so it's easy to change.

**General:** where it fits, the edited screens get livelier touches like expandable rows, chips, sheets and progress, while staying clean.

## Prototype

Update the links:
- Letting → landlord/agent question → the right sign-up.
- Provider dropdown → limit state.
- Rewards rows open their detail.
- Listing wizard branches for Yearly rent and Shortlet, including the first-time shortlet setup.
- Earnings links removed, and "Refer & earn" reachable from Profile.

## Revisions page

- A new page in the top bar, "Client revisions", listing the 7 corrections. Each one shows the edited iOS and Android screens with a one-line note.

## Technical details
- Screens edited in onboarding.tsx (Role, SignIn), more.tsx (ProviderSetup), money.tsx (RewardInfo, Withdraw), host.tsx (listing wizard, remove Earnings/EarningBreakdown), parts.tsx (proTabs).
- New screens: LettingChoice sheet, ProviderLimit, ListingType, ShortletSetup, plus wizard step screens. All are registered in screens.tsx, so they appear in the galleries and the prototype automatically.
- New route src/routes/revisions.tsx and a revisions list in screens.tsx. Update the AGENTS.md page rule (five pages).
- Design-system entries for the new dropdown/multi-select, expandable row and carousel.
- The photos are still the current sample images. Real photos are needed before launch.
