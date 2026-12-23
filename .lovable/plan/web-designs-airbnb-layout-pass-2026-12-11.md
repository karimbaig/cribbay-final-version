# Web designs: Airbnb layout pass

All flows, screens and information stay the same. Only structure and layout change to match Airbnb, using our own mobile components (fields, buttons, cards, badges, Palette A, 6px/8px corners).

## 1. Sign up follows the mobile flow
- Sign up opens a "How will you use Cribbay?" step with three vertical cards (Tenant, Agent, Service provider), same anatomy as the mobile role cards, with a clear selected state (navy border, filled radio, tinted background).
- Tenant → tenant sign-up form (with referral code field).
- Agent → "Which type of agent are you?" step with vertical Yearly / Shortlet cards and the "permanent choice" note → agent sign-up form.
- Service provider → provider sign-up form.
- Each step is its own artboard in Flow 01, in the mobile order. Layout: centred Airbnb-style modal card on a light page, minimal header.

## 2. Property details: photos left, booking card right
- Two-column Airbnb layout: photo mosaic and listing content on the left, sticky card on the right.
- Yearly homes: enquiry card (price, fees summary, Enquire button).
- Shortlets: Airbnb booking card with check-in / check-out / guests fields and an open month calendar, nightly total and Reserve.
- Applies to both the public and signed-in versions.

## 3. Clear selection states everywhere
- Audit every chip, tab, segmented control, radio, checkbox, card choice, date and filter on desktop and tablet; selected items get one consistent, obvious style taken from mobile (navy fill or navy border + check). Fix any unclear ones.

## 4. Dashboards like Airbnb hosting
- Signed-in header with Airbnb-style "Today / Calendar / Listings / Messages / Menu" tabs per role (Yearly agent: Today, Listings, Leads, Messages, Plan; Shortlet agent: Today, Calendar, Listings, Bookings, Payouts; Provider: Today, Requests, Messages, Plan). No sidebar.
- "Today" page shows reservations / leads to act on as large cards; listings as a clean photo table/grid; calendar as Airbnb's full month grid with prices.
- Role rules kept: tenants and Shortlet agents never see plans, Pro or lead counters.

## 5. Public website: no big photo heroes
- Home opens straight on the header, a large segmented search bar (Where · Move-in/Dates · Guests/Bedrooms · Budget) with Yearly / Shortlets / Services tabs, the category icon row with a Filters button, then listing rows — like Airbnb.
- Other public pages drop the full-width photo hero for a simple title area.

## 6. Header, menu and footer rebuilt
- Header: logo left, centred tabs + search, right side "List your property", globe and a rounded hamburger + avatar button. Uncrowded, one row, generous spacing.
- Hamburger/avatar dropdown: clean white panel, grouped items with dividers, readable size, shown open on its own artboard (signed out and each role).
- Footer: Airbnb-style three columns (Support, Hosting, Cribbay) on a light grey band, bottom bar with legal links, language/currency, socials and official store badges.

## Technical details
- `web/public.tsx`: new sign-up step screens, `PropertyDetails`/`BookCard` two-column layout with calendar, hero removal.
- `web/kit.tsx`: rebuilt `SiteHeader`, `AccountMenu`, `SiteFooter`, `SearchPill`; shared selected-state styles; `App` shell → hosting tab header.
- `web/roles.tsx` + `flows.tsx`: dashboard pages restructured, new Flow 01 artboards registered for desktop and tablet.
- Update web design-system specimens and `web-designs.test.tsx` (sign-up step order, role menus).
- Mobile screens and prototype untouched.
