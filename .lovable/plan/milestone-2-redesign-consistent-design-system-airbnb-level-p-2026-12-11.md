# Milestone 2 redesign: consistent design system, Airbnb-level public site, modern admin

## 1. Match the mobile design system and flows
- Check first: compare all 15 mobile flows (the iOS/Android gallery order) with the web groups. List every mobile flow and screen that is missing on web. Fill each gap with a web version. Phone-only screens such as the splash, permission prompts and toasts stay out.
- Reorganise the logged-in web groups (Tenant, Agent, Service provider) so they follow the same 15-flow order and names as the mobile app. Each flow becomes a labelled row. The page layout fits the web, but the order and naming match mobile.
- Use the real mobile parts everywhere instead of web-only copies: input fields, selects, buttons (6px), pills/badges (4px), cards (8px), the property card, ID verified mark, Pro badge, avatars, ₦ prices (Outfit + Inter ₦), icons and Palette A colours. Delete the separate web field and button styles.
- Add a repeatable check (a test) that each mobile flow has a matching web section, and that web screens use the shared field and button parts.

## 2. Public website, Airbnb-quality
- **Header:** a prominent sticky header with the Cribbay logo and Yearly rentals / Shortlets / Services tabs, plus "List your property", sign in and an avatar menu. A large Airbnb-style pill search bar sits below it: Where · Move-in or Dates · Guests or Bedrooms · Budget, with a round search button.
- **Filters:** a horizontal row of category icons (Duplex, Apartment, Self-contain, Serviced, Shortlet…), plus a full filter panel built from the mobile filter options: price range with a histogram, beds/baths, property type, furnishing, amenities, verified only and Pro agents.
- **Home:** a large photo-led hero, featured listing grids with real-looking photos and carousel dots, a "Browse by area" image tile grid, a how-it-works strip with premium icons, a verified trust section, a provider showcase, an app download band and a referral band.
- **Browse pages:** a listing grid with a split map view (price pins), sorting, and saved hearts.
- **Property details:** an Airbnb-style 5-photo mosaic, a sticky price and enquiry card (or a booking card for shortlets with dates and guests), amenities, an agent card with badges, reviews and a map.
- **Other pages** (About, Pricing, Referral, Advertise, Safety, Download, Contact, FAQ, legal, 404): editorial layouts with imagery, a premium icon set (lucide, one consistent stroke weight, shown in soft tinted tiles), and no wireframe-style boxes.
- **Footer:** a detailed footer with 4–5 link columns (Explore, Agents, Providers, Company, Support), app store buttons, social icons, legal links and a currency/region line.
- New photography: realistic, non-AI-looking interiors and exteriors, plus area photos for the area tiles.
- Tablet (768 px) gets its own adapted layouts of the same pages, not shrunk desktop pages.

## 3. Admin dashboard, modern
- A new shell: a slim dark-navy sidebar with grouped navigation and icons, a top bar with search (⌘K), notifications and an admin avatar, and a page header with breadcrumbs and actions.
- **Overview:** KPI cards with deltas and sparklines, a revenue/bookings chart, a verification queue, recent activity and the payout queue summary.
- **All 10 pages:** clean data tables (filters, status pills, row avatars, bulk actions, pagination), tabs for sub-sections and detail drawers (ID review, case detail). Settings use the shared form fields. Same sections as agreed, with placeholders kept as placeholders.
- The four admin access screens are restyled to match.

## 4. Quality pass
- Check every artboard by eye at 1440 and 768. Look for overflow, alignment, spacing rhythm and contrast.
- Add design-system entries for the new web parts (header, search bar, filter bar, footer, admin shell, table, KPI card).
- Tests: artboard widths, matching desktop/tablet inventories, and the mobile-to-web flow coverage.

## Technical details
- `src/components/web/kit.tsx`: remove the custom F/B/S primitives and re-export the v2/kit parts (fields, Btn, Pill, Price, ProBadge, Avatar). Add WebHeader, SearchPill, CategoryBar, FilterPanel, Footer, AdminShell, DataTable, Kpi.
- `src/components/web/flows.tsx`: group the role screens by mobile flow, keyed to the `gallery-order.ts` flow ids. A test asserts every mobile flow id has a web section.
- Images are generated and stored as assets under `src/assets/web/`.
- The rules for the Shortlet agent, tenant and Landlord-free roles stay unchanged.
