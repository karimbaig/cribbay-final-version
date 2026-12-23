# Version 2 — client feedback round (iOS + Android)

Version 2 (navy + porcelain, Palette A) is the approved base. Version 1 stays as it is. All changes go into Version 2 screens and its design system, on both iPhone and Android.

## Splash and onboarding
1. Splash: logo, name and tagline centred (like Version 1). Tagline becomes "Coordinated homes. No surprise fees."
2. Remove "Lagos · Abuja · Port Harcourt" and every fixed "Lekki, Lagos"-style copy line. Locations come from one market setting (shown as "Your area" / current city chip), so it reads location-neutral.

## Sign-up flow (new order: Role -> Create account -> Verify email -> straight into app)
3. Account type: five options — Renting, Letting (landlord), Agent, Shortlet host, Home service provider. Compact list cards so it fits without scrolling.
4. Create account: Version 1 layout restyled in Version 2 navy.
5. NIN removed from sign-up. Progress shows "Step 1 of 3" to "Step 3 of 3".
6. No ownership-document step in registration.

## Identity verification (moved into the app)
7. "Verify your identity" row in Profile/Settings with status.
8. Home banner "Verify your identity to start searching" until done.
9. Verify screen uses the Version 1 "Confirm your identity" design in navy; result screens kept.
10. Locked states (new screens):
   - Renter taps search while unverified -> sheet "Verify to search homes" -> Verify button.
   - Landlord/agent taps "Post listing" while unverified -> sheet "Verify to post a listing".
11. Badge text everywhere is just "Verified" — no "NIN verified", no NIN number shown publicly.

## Home and search
12. Home filter: Version 1 filter design brought into Version 2.
13. Rent / Shortlet switch on home. Shortlet shows Dates and Guests filters; prices show "/night".
14. Home services section on home (Plumbing, Cleaning, Electrical, Painting...) plus two new screens: providers list and provider profile with "Message" and "Call".
15. Listings feed scrolls vertically (Zillow-style): large photo with dot indicator showing more photos to swipe, heart on photo, small tag chips only; price, title, address, bed/bath chips and button sit below the photo on a clean white card — no description text on the photo.

## Messaging
16. Messages tab added to the bottom menu (Home, Search, Messages, Saved, Profile) on both platforms.
17. New screens: Inbox list and a chat conversation with a landlord/agent/provider.

## Listing flow (landlord/agent)
18. Add property gets an "Ownership document" step (upload title/C of O, status) before publish.

## New user-type flows (short versions)
19. Agent: choose Agency or Private individual, upload authorization documents.
20. Service provider: choose services, coverage area, business details.
21. Shortlet host: appears in account type and reuses listing flow with nightly pricing.

## Branding
22. App name and brand colours defined in one place, so renaming or recolouring updates every screen and the design system. Design system page gets a "Brand tokens" block showing name + colour tokens. Navy stays.

## Not in this round (to confirm with client — item 15 of their message)
Subscription plans (3 free leads/month), reviews and ratings, referrals with earnings, ads, admin side, clickable Figma prototype. I'll list these as "Next stage" on the screens page.

## Technical details
- Brand config module (name, tagline, market/currency city list) consumed by v2 screens and Logo/wordmark; colour tokens already in styles.css, exposed as named brand tokens.
- Edit src/components/v2/onboarding.tsx, app.tsx, kit.tsx, routes/v2.index.tsx, routes/v2.design-system.tsx; add v2 screens for services, inbox/chat, locked sheets, agent/provider/shortlet steps, ownership doc step.
- Feed card component with photo carousel dots in v2 kit; Dock gets 5 tabs including Messages.
- Verify with Playwright screenshots on iOS and Android for overflow.
