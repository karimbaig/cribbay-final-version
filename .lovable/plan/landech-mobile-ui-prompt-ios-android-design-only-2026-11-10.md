# LANDECH Mobile UI Prompt (iOS + Android, design only)

Deliverable: one ready-to-paste prompt, saved as `LANDECH_Mobile_UI_Prompt.md` in Files. Scope is the 20 agreed Milestone 1 screens only. Messaging, shortlets, payments, services, referrals, subscriptions, ads, reviews and admin are left out on purpose.

---

## The prompt

**Role.** You are a world-class mobile product designer, at the level of Airbnb, Revolut, Linear, Apple Design Award winners. Design a static, pixel-perfect UI showcase for **LANDECH**, a trust-first Nigerian property rental marketplace (36 states + FCT) connecting tenants, landlords and agents. This is a **native mobile app**, not a website. Build **UI only**: no backend, no auth, no real data. Use realistic Nigerian content (Lekki, Ikeja, Wuse II, Gwarinpa; prices in Naira like "₦3,500,000 / year"; Nigerian names).

**Presentation.**
- The canvas is a calm gallery page. Every screen sits inside a realistic device frame: **iPhone 15 Pro (393x852)** and **Pixel 8 (412x915)**.
- A top toggle switches between iOS and Android. Each platform renders its own way:
  - **iOS:** SF-style large titles, bottom tab bar, swipe-back chevrons, sheet modals, Dynamic Island safe area.
  - **Android:** Material 3 top app bar, navigation bar with pill indicator, FAB where it fits, Android status bar.
- Screens are grouped by flow with small section labels: Onboarding & Auth, Renter, Landlord, Account.
- A separate **Design System** page documents everything.

**Brand.**
- Logo mark: a soft, rounded house glyph in deep royal blue (uploaded Vector_40.png). Use it on the splash and app icon only.
- Palette, strictly limited:
  - Primary: Royal Blue #0A2E8A, with tints #1E4FD8 and #E8EEFC
  - Ink: #0B1220
  - Slate greys: #475467, #98A2B3, #E4E7EC
  - Surface: #FFFFFF / #F7F8FA
  - Success: #12B76A. Warning: #F79009. Error: #D92D20.
- No gradients except one subtle blue on the splash. No glow, glassmorphism or neon.

**Typography.** One family only, **Plus Jakarta Sans**, in weights 400/500/600/700.
- Type scale: Display 32/40, Title 24/32, Headline 20/28, Body 16/24, Callout 14/20, Caption 12/16.
- Tight tracking on headings. Numbers in tabular figures.

**Icons.** One premium line set only (Phosphor Regular / Duotone-free, or Lucide), 1.5px stroke, 24px grid, consistent everywhere.
- Never use emoji, sparkle or "AI" stars, magic wands, shiny badges, or mixed icon styles.

**Hard bans.**
- No AI badges, "smart" or "AI-powered" labels, or sparkle glyphs.
- No stock-template hero layouts, rainbow gradients, drop-shadow overload, or more than one font.
- No lorem ipsum, overflowing or clipped text, or misaligned grids.
- No elements under the status bar or home indicator.

**Layout rules.**
- 8pt grid, 20px side margins, 44pt (iOS) / 48dp (Android) minimum touch targets.
- Radius scale 8/12/16/24.
- Shadows: one soft elevation token only. Hairline 1px borders.
- Generous whitespace, real photography of modern Nigerian homes, consistent 4:3 / 16:10 image crops.
- Every text block is tested for long values (truncate with ellipsis, wrap max 2 lines). WCAG AA contrast.

**Trust language.**
- Verification badges are restrained, small pills: "Verified Landlord" (blue check), "Direct from Landlord" (green), "Verified Agent".
- They must feel official, never decorative.

**Screens (20).** Each one is fully composed with real content. Also show key states where noted.
1. Splash / Welcome: logo mark, wordmark, tagline "Renting, made honest."
2. Onboarding: 3 slides with editorial photography, progress dots, Skip.
3. Account Type Selection: Tenant, Landlord, Agent, Service Provider. Selectable cards with clear selected state.
4. Sign-up: name, email, phone (+234), password with strength meter, terms.
5. Email Verification: 6-digit OTP boxes, resend timer.
6. NIN Verification: 11-digit NIN input, privacy note. Success, failed and duplicate-account states.
7. Login: email/phone + password, biometric option, forgot link.
8. Forgot / Reset Password: request step + new password step.
9. Renter Home / Property Search: greeting, location chip, search bar, category chips (Apartment, Duplex, Self-contain, Shortlet), featured and nearby listings.
10. Search Results: list cards with image, price/year, beds/baths, area, verification pill, save heart. Sort control.
11. Search Filters: bottom sheet with state/LGA, price range slider, bedrooms stepper, property type, furnishing, verified-only toggle.
12. Map View: custom muted map, price pins, selected-listing card peek.
13. Property Details: image header, price, location, key facts row, amenities grid, description, landlord/agent card with verification, sticky "Enquire" bar.
14. Image Gallery: full-screen viewer, counter, thumbnail strip.
15. Enquiry Form: message, preferred move-in date, contact preference. Sent-confirmation state.
16. Saved Properties: grid/list of favourites, empty state.
17. Landlord Dashboard: verification status banner, stats (active listings, views, enquiries), recent enquiries, quick "Add property".
18. My Listings: tabs Active / Pending / Rented / Draft, status pills, edit overflow.
19. Add / Upload Property: multi-step (details, location, pricing, photos upload grid, review) with stepper.
20. Profile & Settings: avatar, role, verification, account, notifications, security, help, log out, delete account.

**Design System page.**
- Colour tokens with hex values.
- Type scale.
- Spacing and radius scales, plus the elevation token.
- Icon set sample.
- Components with all states (default, pressed, disabled, focus, error):
  - Buttons: primary, secondary, ghost, destructive
  - Inputs, OTP, search bar, chips, segmented control, toggle, checkbox/radio, slider, stepper
  - Listing card (list/grid/compact), verification pills, status pills, tab bar (iOS) and nav bar (Android), top bars, bottom sheet, dialog, toast, empty state, skeleton loader, avatar
- Each component shown side by side for iOS and Android where they differ.

**Quality bar.** It should look like a shipped, award-winning app reviewed by a senior design team. Everything aligned to grid, nothing overflowing, no visual noise. Calm, confident, premium, clearly Nigerian and trustworthy.

---

## Technical notes
- Saved as a Markdown file in Files. No app code is changed.
