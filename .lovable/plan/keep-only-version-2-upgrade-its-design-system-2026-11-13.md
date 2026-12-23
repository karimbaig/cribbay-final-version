# Keep only Version 2 + upgrade its design system

Version 2 is accepted. Version 1 is removed. The site keeps three pages only.

## Three pages
1. **iOS screens** — all Version 2 screens (150+) shown in iPhone frames, same 15 sections.
2. **Android screens** — the same screens in Android frames with Android patterns.
3. **Design system** — upgraded (below).

Top bar: LANDECH logo + three tabs (iOS screens · Android screens · Design system). The Version 1/Version 2 switch and the iOS/Android toggle are removed; the platform is chosen by the page. The design system page keeps a small iOS/Android preview switch so platform differences are visible.

## Removed
- Version 1 screens page and Version 1 design system page.
- Version 1 screen files and the old Version 1 component kit (keeping only pieces Version 2 still uses: device frames, logo, Naira mark, sample listings).

## Upgraded design system (everything used in the new screens)
Same clean layout as today, Palette A, with new sections:
- **Foundations:** brand tokens, colour (incl. status colours), typography, spacing/radius/elevation, icons, Naira currency.
- **Buttons & actions:** primary, blue, line, ghost, on-photo, round actions.
- **Inputs:** default, focus, error, password, text area, search field, segmented control, switch, checkbox/radio pick cards.
- **Status & feedback:** status pills (success, warning, error, info, muted), notes/alerts, progress steps, "Verified" badge, star ratings.
- **Listing cards:** feed card with photo dots, stack card, row card, shortlet "/night" card.
- **Lists & data:** settings rows, key–value price breakdown, stat tiles, earnings panel, calendar month (shortlet dates).
- **Messaging:** inbox row, chat bubbles, message composer.
- **Templates:** form screen, result/status screen, bottom sheet (locked "Verify to search" etc.) — shown as mini frames.
- **Navigation:** top bar, 5-tab bottom menu (Home, Search, Messages, Saved, Profile) for iOS and Android.
- **Platform differences** table: iOS vs Android (button shape, nav bar, sheets, touch targets).

## Technical details
- Routes: `/` = iOS screens, `/android` = Android screens, `/design-system`. Delete `v2.index.tsx`, `v2.design-system.tsx`, old `index.tsx`/`design-system.tsx` content replaced; links updated.
- Screen list moved into a shared component taking a fixed platform via `PlatformContext`.
- Delete `src/components/screens/*`; trim `kit/ui.tsx` to used exports; `Showcase` simplified to the three tabs; `pal-a` applied globally.
- Update head metadata per page, update AGENTS.md rule, keep routing test passing; Playwright check of all three pages for errors/overflow.
