# Web designs: Airbnb-style signed-in journeys

## The problem today
Tenants search, open homes, enquire, book and pay from inside a dashboard. Real products (Airbnb for homes, Fresha for booking services) never work like that: people browse and pay on the public website, signed in, and the dashboard (or "account") only holds what they already have — bookings, listings, messages, money.

## New structure

```text
Public website (signed out)  ──Sign in──►  Public website (signed in)
  home · search · details                    same pages, header shows avatar
                                             avatar ▾ menu → dashboard pages
                                                    │
         search → details → enquire / book & pay ───┘ (all on the website)
         "List your property" → full-screen wizard (no dashboard sidebar)
         dashboard = manage only: bookings, listings, leads, payouts, plan, earnings
```

### 1. Signed-in website header and avatar menu
- Header gains a signed-in state: messages and notifications icons, avatar with role mark.
- Clicking the avatar opens a dropdown, designed for each role:
  - Tenant: Messages, Bookings, Saved homes, Service requests, Refer & earn, Profile, Settings, Sign out.
  - Yearly agent: Dashboard, Listings, Leads, Plan (Pro), Messages, Earnings, Profile, Sign out.
  - Shortlet agent: Dashboard, Listings, Booking requests, Payouts, Messages, Earnings, Profile, Sign out (no plans, Pro or lead counters).
  - Service provider: Dashboard, Requests & quotes, Plan (Pro), Messages, Earnings, Profile, Sign out.
- "List your property" (agents) and "Offer a service" (providers) sit in the header like Airbnb's "Become a host".

### 2. Search and booking move to the website (Airbnb pattern)
- Tenant flows 03, 04, 05 are rebuilt as signed-in website pages: home with search bar → results with filters and map → property details → enquiry, or for shortlets: dates & guests on the details page booking card → "Confirm and pay" page (Airbnb checkout layout, using the mobile fee rows) → payment states → trip confirmed.
- Home services follow the Fresha pattern: services search → provider results → provider profile page (photos, services with prices, reviews) → request form → request sent.
- The dashboard keeps only after-the-fact pages: My bookings, booking detail, service requests, saved homes, messages.

### 3. Listing a property (Airbnb host pattern)
- Full-screen wizard with a minimal header ("Save & exit", "Questions?") and a bottom progress bar with Back / Next, one big question per step, reusing the mobile steps: Basics, Rental type (Yearly / Shortlet), Price & fees, Photos, Address & pin, Ownership proof, Review & publish.
- After publishing, the agent lands in Listings in the dashboard. Editing, status changes, closing and deleting stay in the dashboard.
- Same approach for provider setup ("Offer a service").

### 4. Dashboards trimmed to "manage"
- Agent, Shortlet and Provider dashboards keep overview, listings, leads/requests, calendar, payouts, plan, promotions, earnings, messages — no search or browse pages.
- The sidebar is replaced by a slimmer Airbnb-style top tab bar inside the signed-in header, so the site and dashboard feel like one product.

### 5. Match mobile parts more closely
- Property cards, buttons, input fields, badges, chips, pills and price lines on the web use the same anatomy as the mobile ones (sizes scaled only where a wider screen needs it); side-by-side check in the design system.

### 6. Service provider cards redesigned
- Larger cards with a work photo cover, avatar overlapping the cover, name with ID verified and Pro marks, trade, rating and reviews, area, "from" price and response time, plus a save heart. Same card on home, results and design system.

### 7. Better public home page
- Stronger hero with the large segmented search, tabs for Yearly rent / Shortlets / Home services, curated rows ("Popular in Lekki", "Shortlets this weekend"), area tiles, trust band, provider row with the new cards, host/agent call-to-action band, app band.
- Official Apple App Store and Google Play badges (downloaded from Apple's and Google's official badge pages, unchanged as their guidelines require) in the app band and footer.

### 8. Research first
- Study Airbnb (search, listing page, checkout, account menu, host onboarding, hosting dashboard) and Fresha (service search, business profile, booking steps) and note which patterns we adopt; keep everything within our mobile design system and Palette A.

## Flow inventory (both Desktop and Tablet)
Flows stay numbered 01–15 like mobile, each now marked "Website" or "Dashboard" per screen. Added: signed-in header + 4 avatar menus, Confirm and pay, Trip confirmed, provider profile page, full-screen listing wizard, provider setup wizard. Removed: dashboard Discover, Results, Map, Details and Enquiry pages.

## Technical details
- `kit.tsx`: `SiteHeader` gets `user` prop (role) and `AccountMenu` per role; `HostWizard` frame; new `ProviderCard`; dashboard `App` shell switches from sidebar to top tabs.
- `roles.tsx`/`public.tsx`: move tenant discovery, booking and service screens to `Site` with signed-in header; listing wizard screens use `HostWizard`.
- `flows.tsx`: update the `webFlows` registry; each flow tagged by surface.
- Store badges as Lovable assets from official sources.
- Update web design-system specimens and `web-designs.test.tsx` (flow parity, no browse pages inside dashboards, role menus never show Pro for tenants/shortlet agents).
- Mobile screens and prototype untouched.

## Open items kept as placeholders
Host per-booking reward, ad prices, commission rate, legal/contact copy.
