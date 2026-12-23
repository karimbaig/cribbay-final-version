# Web designs: mobile flows rebuilt screen by screen, Airbnb layout

The admin dashboard (sections F and G) stays exactly as it is. Everything else on the Desktop and Tablet pages is redone so that each web flow mirrors its mobile flow screen by screen, with the same content, fields, icons and options, in an Airbnb layout built from our mobile components.

## What is wrong today
- The web flows have about 85 screens. The mobile flows have 177. Most mobile screens have no web version. For example, Flow 01 has 7 of 16, Flow 08 has 12 of 22 and Flow 13 has 3 of 19.
- The home page shows options that are not in the app: a search bar with "Property type / Bedrooms / Budget per year", and a category row with Apartments, Duplexes, Serviced, Furnished, Pool, Gated estates, Garden and Near me.
- The search box sits right against the header, and there is no tagline above it.

## 1. Home page (fixed first)
- The header stays on top. Below it there is generous space, then the app tagline "Coordinated homes. No surprise fees." as the page title, then the search box. The search box no longer touches the header.
- The search box has the mobile modes as Airbnb-style tabs: **Rent · Shortlet · Home services**.
  - Rent: one field, "City, area or estate", plus a Filters button with a count, plus Search. This matches mobile screen 10.
  - Shortlet: "Where are you staying?", Dates, Guests. This matches mobile screen 10b.
  - Home services: "Search a service", near your current location. This matches mobile screen 29.
- The invented category row is removed. The Filters panel shows only the mobile filter options: Rent/Shortlet, Region, Area, Price per year, Bedrooms (Any, 1, 2, 3, 4+), Property type (Apartment, Duplex, Self-contain, Terrace) and Verified listings only.
- Below the search come the mobile home sections: the Home services row (Plumbing, Cleaning, Electrical, Painting), "New and verified" homes and "Stays for your dates". Signed-in tenants also see the "Verify your identity" banner. The page ends with the app download band and the footer. The invented area tiles and marketing sections are removed.

## 2. Every mobile screen gets a web screen, in mobile order
Each web flow lists the same screens as its mobile flow, in the same order and with the same names. Each one is a desktop or tablet layout, not a pasted phone screen:
- A phone screen becomes a full web page.
- A bottom sheet becomes a centred modal or a dropdown on top of the page.
- A toast becomes a small corner message on the page.
- A bottom tab bar becomes the website header, the avatar menu or the dashboard tabs.

Only the splash screen is left out, because a website has no app launch. The welcome slides become the signed-out home.

| Flow | Mobile → web screens |
|---|---|
| 01 Onboarding & password | Welcome (signed-out home), How will you use Cribbay (3 vertical cards), Agent type Yearly/Shortlet (permanent), Sign up for tenant, Shortlet agent, Yearly agent and Service provider (with referral code), Shortlet agent type confirm, Verify email code (Confirm), Sign in, Forgot password, Reset link sent, New password, Password changed, Profile setup — 15 |
| 02 Identity & role verification | National ID, ID verified, ID check failed, Duplicate ID, Search locked, Posting locked, Agent type, Host authorisation, Provider setup, Services dropdown open, Two-service limit, Provider ID, Submitted, Pending, Approved, Rejected — 16 |
| 03 Discover homes | Home rent, Home shortlet, Search with suggestions and recent, Results, Sponsored result, No results, Filters, Map, Map pin preview, Details, Shortlet details, Fee breakdown, Gallery, Saved message, Saved homes, Saved empty, Enquiry, Agent's free leads used, Enquiry sent — 19 |
| 04 Shortlet booking & payments | Dates, Guests, Summary, Checkout (Paystack), Processing, Payment success, Payment failed, Awaiting host, Confirmed, Rejected, Refund, My bookings, Booking detail, Check-in — 14 |
| 05 Home services | Services, Categories, Provider results, Provider filters, Provider profile, Portfolio, Provider enquiry, Service request, Request sent, My requests, Request detail — 11 |
| 06 Messages, notifications & profile | Inbox, Chat, Notifications, Notification preferences, Tenant profile, Settings, Switch role, Shortlet role, Shortlet agent profile, plus the avatar menu per role (signed out, tenant, Yearly agent, Shortlet agent, provider) — 9 + 5 |
| 07 Account deletion & reporting | Delete info, Delete confirm with ID re-check, Deleted, Report, Report details, Report sent — 6 |
| 08 Yearly & Shortlet agents · listings | Shortlet overview, Yearly overview, Listings, Listing type, Listing type shortlet, Shortlet setup, Basics, Pricing, Shortlet price, House rules, Fees, Photos, Address, Pin drop, Ownership proof, Preview, Published, Edit listing, Performance, Status change, Mark closed, Delete listing — 22 |
| 09 Yearly leads & Shortlet bookings | Leads, Lead detail, Paywall (Yearly), Host booking requests, Booking request, Booking status — 6 |
| 10 Shortlet payouts | Bank setup, Account name confirmed, Payouts, Payout detail — 4 |
| 11 Service provider | Dashboard, Categories, Service area, Bio, Portfolio, Profile preview, Request inbox, Request, Quote, Paywall, Reviews — 11 |
| 12 Subscriptions | Plans monthly, Plans yearly, All Pro benefits, Plan detail, Checkout, Success, Failed, Active plan, Payment history, Free-month credit, Pro profile, Pro on listing, Pro in chat — 13 |
| 13 Referrals & earnings | Referrals, Shortlet referrals, Shortlet reward info, Low balance, Referral history, How rewards work, the 3 reward dropdowns, Monthly cap, Bank accounts, Withdraw, Withdraw error, Withdrawn, Withdrawal history, 4 payment-history variants — 19 |
| 14 Reviews & ratings | Write review (tenant), Write review (agent), Review sent, Reviews received, Moderation — 5 |
| 15 Sponsored listings & promotions | Select, Duration 7/14/30 days, Summary, Result, Failed, Campaign — 6 |

All text, prices, names, fields, options, badges and states come from the mobile screen. Nothing is taken from Airbnb or made up. The role rules stay: no Landlord, three roles, a permanent agent type, and plans, Pro, upgrade and lead counters only for Yearly agents and Service providers.

## 3. Airbnb structure for each surface
- **Website pages** (flows 03, 04 and 05, and the public side of 12 and 15): Airbnb header, search, results with a map, details with photos on the left and the booking or enquiry card on the right, and checkout in Airbnb's two-column "Confirm and pay" layout.
- **Account pages** (tenant flows 06, 07, 13 and 14): an Airbnb-style account page with a title, a left section list and content cards.
- **Hosting dashboards** (flows 08–11 and the agent and provider sides of 12, 13 and 15): Airbnb hosting top tabs per role, and a "Today" page.
- **Wizards** (listing and provider setup): the full-screen Airbnb host wizard, one question per step, with Save & exit and a progress bar.
- **Sign-up and sign-in** (flows 01 and 02): an Airbnb centred modal card on a light page.

## 4. Public website quality pass (section A)
The 18 other public pages get the new header and footer, no photo heroes, clean title areas, premium icons and consistent spacing. Their content stays the same, and the placeholders stay clearly marked.

## 5. Quality checks before handing over
- Every artboard is checked on both Desktop (1440) and Tablet (768): no overflow, no text touching edges, clear selected states and the same parts as mobile.
- A screenshot review is done flow by flow.

## Build order
1. Home page fix and shared web layouts (page, modal, dropdown, corner message, account page, hosting page).
2. Flows 01–02.
3. Flows 03–05.
4. Flows 06–07.
5. Flows 08–11.
6. Flows 12–15.
7. Section A polish.
8. Tests and a full visual check on both pages.

## Technical details
- `web/flows.tsx`: each numbered flow is built from the mobile `flows` registry order. Each entry maps a mobile screen id to its web screen, and the only exclusion (`splash`) is listed explicitly.
- The web screens are split into per-flow files under `src/components/web/` (onboarding, verify, discover, booking, services, account, listings, hosting, provider, money). `roles.tsx` is retired. The mobile data (listings, services, `serviceOptions`, rewards and prices) is imported, not copied.
- `kit.tsx`: `SearchPill` gets Rent / Shortlet / Services modes that match mobile, `CategoryBar` is replaced by a mobile-option filter row, home spacing and tagline come from `brand.tagline`, and new `WebModal`, `WebToast`, `AccountShell` and `HostingShell` frames are added.
- Tests: for every mobile flow, the web ids equal the mobile ids in order (excluding `splash`). The home search shows only mobile options. Width tests stay. The admin files are untouched.
- Mobile screens and the prototype are untouched. The web design-system specimens are updated for the new frames.
