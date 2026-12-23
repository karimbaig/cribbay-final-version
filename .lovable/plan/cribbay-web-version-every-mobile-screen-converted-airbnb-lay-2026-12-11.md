# Cribbay web version: every mobile screen converted, Airbnb layout

## What I checked
- All 15 mobile flows (iOS and Android are the same): **177 screens**.
- The current web pages: only about 85 role screens exist, so more than half of the mobile screens have no web version yet, and several web screens show options that are not in the app.
- The error: the code check passes and Desktop, Tablet and iOS pages all load. The only warning in the logs is that the very long design pages render slowly. Step 1 of the work is to reproduce the error you see in the preview and fix it before any design work.

## Rules for the whole job
- **Layout and journey = Airbnb.** Content, fields, options, prices, names, icons, badges and components = our mobile app. Nothing is copied from Airbnb and nothing is invented.
- Every mobile screen gets one web screen, same name, same order. A phone page becomes a web page, a bottom sheet becomes a centred popup or dropdown, a toast becomes a small corner message, the bottom tab bar becomes the header and the avatar menu.
- Only the splash is left out (a website has no app launch). The welcome slides become the signed-out home page.
- Signed out: header shows "List your property", a plain user icon and the menu button. Signed in: the profile photo replaces the icon and the menu shows that role's pages.
- Admin dashboard (sections F and G) is not touched.
- Every screen is drawn for Desktop (1440) and Tablet (768).

## Section A — Public website (19 pages)
Home, About, How it works, Browse yearly rentals, Browse shortlets, Property details, Service providers, Provider profile, Pricing, Referral program, Advertise, Safety & verification, Download the app, Contact, FAQ, Terms, Privacy, Cancellation & refund, 404.
- **Header (Airbnb):** logo left; Rent · Shortlet · Home services tabs centred; "List your property", user icon and menu button right; search bar below with clear space above it and the tagline "Coordinated homes. No surprise fees."
- **Search bar:** Rent = "City, area or estate" + Filters; Shortlet = Where · Dates · Guests; Home services = "Search a service". Filters only hold the mobile options (Rent/Shortlet, Region, Area, Price per year, Bedrooms, Property type, Verified only).
- **Home:** rows of listing cards with arrows like Airbnb ("New and verified", "Stays for your dates"), the Home services row, app download band, footer. No photo hero.
- **Footer (Airbnb):** three link columns, then a legal bar with language, currency, social icons and the real App Store / Google Play badges.
- **No placeholders anywhere:** I will write realistic sample text for About, Contact details, Terms, Privacy, Refund policy, FAQ and advertising. You can replace it later.

## Flows 01–15 — web screens to build (181)
Format: mobile screen → how it appears on web.

**01 Onboarding & password (15)** — centred Airbnb sign-up card.
Welcome (signed-out home) · How will you use Cribbay (3 vertical cards) · Agent type Yearly/Shortlet · Agent type Shortlet selected · Sign up Tenant · Sign up Yearly agent · Sign up Shortlet agent · Sign up Service provider (all with referral code) · Verify email code (Confirm) · Profile setup · Sign in · Forgot password · Reset link sent · New password · Password changed.

**02 Identity & role verification (16)** — card pages; locks as popups.
National ID · ID verified · ID check failed · Duplicate ID · Search locked · Posting locked · Agent type · Host authorisation · Provider setup · Services dropdown open · Two-service limit · Provider ID · Submitted · Pending · Approved · Rejected.

**03 Discover homes (19)** — signed-in website.
Home (Rent) · Home (Shortlet) · Search with suggestions and recent (dropdown under the search bar) · Results (grid) · Sponsored result · No results · Filters (popup) · Map (list left, map right) · Map pin preview · Property details (photos left, enquiry card right) · Shortlet details (booking card right) · Fee breakdown (popup) · Photo gallery · Saved message (corner) · Saved homes · Saved empty · Enquiry · Agent's free leads used · Enquiry sent.

**04 Shortlet booking & payments (14)** — same steps as mobile.
Dates (calendar, check-in and check-out) · Guests (who is staying) · Summary (review and price breakdown) · Checkout, Airbnb "Confirm and pay" two columns with Card / Bank transfer / USSD · Processing · Payment success · Payment failed · Awaiting host · Confirmed · Rejected · Refund · My bookings · Booking detail · Check-in details.

**05 Home services (11)** — signed-in website.
Services home · Categories · Provider results · Provider filters · Provider profile · Portfolio · Provider enquiry · Service request · Request sent · My requests · Request detail.

**06 Messages, notifications & profile (14)** — Airbnb account pages: section list left, content right.
Avatar menu: signed out, Tenant, Yearly agent, Shortlet agent, Provider (5) · Inbox · Chat (list left, conversation right) · Notifications · Notification preferences · Tenant profile · Settings · Switch role · Shortlet role · Shortlet agent profile.

**07 Account deletion & reporting (6)**
Delete info · Delete confirm with ID re-check · Deleted · Report · Report details · Report sent.

**08 Yearly & Shortlet agents · listings (22)** — hosting area with top tabs (Today, Listings, Leads/Bookings, Messages), and the full-screen Airbnb host wizard with Save & exit and a progress bar.
Yearly agent Today · Shortlet agent Today · Listings · then the 7 steps exactly as mobile: 1 Listing type (Yearly) · 1 Listing type (Shortlet) · Shortlet first-time payout setup · 2 Tell us about the place · 3 Rent per year · 3 Price per night (Shortlet) · 4 Other fees · 4 House rules (Shortlet) · 5 Add photos · 6 Where is it · 6 Drop the pin · 7 Proof of ownership · Review & publish · Published · Edit listing · Performance · Change status (popup) · Mark closed · Delete listing.

**09 Yearly leads & Shortlet bookings (6)**
Leads · Lead detail · Free leads used (Yearly only) · Booking requests · Booking request · Booking status.

**10 Shortlet payouts (4)**
Bank setup · Account name confirmed · Payouts · Payout detail.

**11 Service provider (11)**
Dashboard · Categories · Service area · Bio · Portfolio · Profile preview · Request inbox · Request · Send quote · Free leads used · Reviews.

**12 Subscriptions (13)** — Yearly agents and providers only.
Plans monthly · Plans yearly · All Pro benefits · Plan detail · Checkout · Success · Failed · Active plan · Payment history · Free-month credit · Pro profile page · Pro on a listing · Pro in chat.

**13 Referrals & earnings (19)**
Referrals · Referrals (Shortlet agent) · Shortlet reward info · Low balance · Referral history · How rewards work · 3 reward rows open · Monthly cap · Bank accounts · Withdraw · Withdraw error · Withdrawn · Withdrawal history · Payment history × 4 reward types.

**14 Reviews & ratings (5)**
Write review (tenant) · Write review (agent) · Review sent · Reviews received · Moderation.

**15 Sponsored listings & promotions (6)**
Select listing · Duration 7/14/30 days · Summary · Result · Failed · Campaign results.

**Totals:** 19 public + 181 flow screens = 200 web screens, each on Desktop and Tablet. Admin: 14 screens unchanged.

## Design quality
- One web version of each mobile part (field, button, pill, property card, provider card, ID verified mark, Pro badge, ₦ price), same sizes and corners as mobile.
- One clear selected style for every tab, chip, option card, date and radio.
- Airbnb spacing: wide margins, large titles, thin dividers, soft shadows only on cards and popups. No decorative gradients, no generic "feature grid" sections.
- Real payment logos: Visa, Mastercard, Verve and Paystack next to the Card option, plus real store badges.

## Choices you can change before I start
1. **Google Pay:** the mobile app only has Card, Bank transfer and USSD, so I will not add Google Pay or Apple Pay. Tell me if you want them added.
2. **Host reward amount** stays "Per booking" as on mobile, since the client has not given a number.
3. **Tablet** = 768 px portrait page. Tell me if "mobile version" meant something else.
4. **Sample text** on About, legal and Contact is written by me and marked nowhere as placeholder.

## Build order
1. Reproduce and fix the preview error.
2. Shared web frames: header (signed out / signed in), search, footer, popup, corner message, account page, hosting page, wizard, payment logos.
3. Home and Section A with sample text.
4. Flows 01–02 · 5. Flows 03–05 · 6. Flows 06–07 · 7. Flows 08–11 · 8. Flows 12–15.
9. Screenshot review of every flow on Desktop and Tablet; fix overflow, spacing and selection states.

## Technical details
- `web/flows.tsx`: each numbered flow maps mobile screen ids (from `v2/screens.tsx`, in `gallery-order.ts` order) to a web element; `splash` is the only listed exclusion.
- Web screens split into per-flow files under `src/components/web/`; `roles.tsx` retired; mobile data and copy imported from `v2`, not retyped.
- `kit.tsx`/`frames.tsx`: `SiteHeader`, `SearchPill` modes, `WebModal`, `WebToast`, `AccountShell`, `HostingShell`, `HostWizard`, `PayLogos` (brand SVGs stored as assets).
- Tests: per flow, web ids equal mobile ids in order minus `splash`; no "placeholder" text in public pages; search and filters contain only mobile options; width and Desktop/Tablet inventory tests stay. Admin files, mobile screens and prototype untouched.
