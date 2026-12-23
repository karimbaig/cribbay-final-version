# Cribbay Milestone 2 — Desktop & Tablet static designs

Two new design pages, added to the existing top header next to iOS, Android, Prototype, Revisions and Design System:
- **Desktop Design** — every artboard 1440 px wide
- **Tablet Design** — every artboard 768 px wide, portrait

Both pages follow the Android viewer's pattern: flow sections laid out with labels outside the artboards, artboards in a horizontal row per flow, equal spacing, sequence numbers and screen names. Heights grow with content (no fixed viewport). Same names and order on both pages. Nothing is clickable: no forms, routing, hotspots or animation.

Visual language is the approved app: Cribbay logo, Palette A (deep navy + porcelain), current fonts (Outfit prices, Inter ₦), 6px buttons / 8px cards, existing icons, pills, ID verified mark and Pro badge. Listing layouts take cues from Realtor.com and Airbnb only.

## Groups and artboards (same on both pages)

```text
A. Public Website (19)       Home, About, How it works (tenants, agents, shortlet hosts,
                             providers as sections), Browse yearly rentals, Browse shortlets,
                             Property details, Service providers directory, Provider profile,
                             Pricing / Plans, Referral program, Advertise with us,
                             Safety & verification, Download the app, Contact, FAQ / Help,
                             Terms, Privacy, Cancellation & refund, 404
B. User Authentication (3)   Sign up (3 roles, permanent Yearly/Shortlet agent type,
                             referral code field), Login, Forgot password
C. Tenant Web Flow           web-appropriate tenant screens from the mobile flows
D. Agent Web Flow            Yearly agent + Shortlet agent screens (hosting stays inside
                             the Shortlet agent role, no separate host portal)
E. Service Provider Web Flow provider screens
F. Admin Access & Profile(4) Admin login, Two-factor, Admin forgot password, Admin profile
G. Admin Dashboard (10)      the 10 agreed pages with additions as sections inside them
```

### C–E: mobile screens adapted
Taken from the existing screen list, in flow order. Excluded as mobile-only: splash, welcome slides, device permission/biometric prompts, toasts, picker/limit sheet states and other native-only views. Kept: verification, search/results/filters/map, details, gallery, enquiry, saved, booking dates→checkout→status, bookings, services search→request, inbox/chat, notifications, profile/settings, account deletion, reporting, listings wizard, leads/paywall (Yearly only), host requests and payouts (Shortlet only), provider dashboard/profile/requests/reviews, plans and subscriptions (Yearly agents + providers only), referrals and withdrawals, reviews, promotions. No new states beyond what the mobile flows already have.

### G: admin pages and what each contains
1. Dashboard overview — summaries of the agreed areas (sample figures, labeled).
2. User management — users table; Admin roles & permissions (Super admin, Support, Finance, Verification officer, staff list, permission matrix marked "placeholder — awaiting client rules"); Activity / audit log.
3. Property management — listings; Shortlet bookings (status, commission, host payout status, payment records); Property types, Amenities, Locations.
4. Service provider management — providers; Service categories.
5. Verification & trust — ID review with Approve / Reject / Request more documents; agent and host authorisation documents; Blacklist & fraud: blocked IDs, suspicious, duplicate, flagged referrals, flagged withdrawals.
6. Subscriptions & payments — agent and provider subscriptions, payment records; Platform settings fields: commission rate, subscription prices (₦3,700 / yearly ₦35,520), referral rewards (₦700, 1 free Pro month, ₦1,000, host per booking = placeholder), monthly cap ₦35,000, hold period 14 days, minimum withdrawal ₦5,000; commission rate = placeholder.
7. Refunds & booking disputes — cases list and case info within the page; no invented policies.
8. Referrals, earnings & withdrawals — weekly manual payout queue with Pending / Held / Approved, approval shown separately from "Paid".
9. Advertising management — campaigns + banner content management, matching Advertise with us.
10. Reviews, messages & notifications — those three areas plus Reports & moderation (listings, users, reviews; Warn / Suspend / Remove), Support tickets with reply area, FAQs and Legal pages content.

Rules kept everywhere: location-neutral copy, no Landlord role, no buying/selling, wallet or forum, no tenant or host plans, no Pro/upgrade/lead counters for tenants and Shortlet agents.

## Content placeholders (clearly marked, not invented)
About copy, company contact details, Terms / Privacy / Refund legal text, advertising prices, platform commission rate, host booking reward amount, admin permission rules, refund/dispute rules. No statistics or testimonials.

## Build order
1. Shared web frame + web header/footer/sidebar parts and the two pages in the header.
2. A + B public and auth pages (desktop then tablet variants of the same components).
3. F + G admin.
4. C–E role adaptations.
5. Design-system entries for the new web components; browser check of widths (1440 / 768) on both pages; tests for artboard width and matching inventories.

## Technical details
- New routes `/desktop` and `/tablet`; AGENTS.md "only five pages" rule updated to seven.
- `src/components/web/` holds web screens; a `webFlows` registry (id, name, group, element) is the single source for both pages, so inventories match by construction. Each screen reads a `ViewportContext` ("desktop" | "tablet") to pick its layout.
- `WebArtboard` renders a fixed-width (1440 / 768), auto-height frame with label above; groups are horizontal unclipped rows like `gallery-order`.
- Mobile adaptations reuse data/copy from `src/components/v2` and kit parts but are new layouts; mobile screens stay untouched; prototype is not changed.
- Test: every artboard on each page has the right width and both pages list identical ids in identical order.
