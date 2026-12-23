<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Account eligibility comes from the browser-safe AccountRoleContext and shared canSubscribe rule; prototype role guards cover paid screens and permanent agent listing branches, while galleries retain explicit role variants for Figma export.
- This is a static UI showcase: screens live in src/components/v2 (listed once in screens.tsx), drawn inside the `Device` frame, and read iOS/Android from `PlatformContext` — keeps one design per screen with native platform adaptations.
- Version 2 flow screens are built from the shared templates in src/components/v2/parts.tsx (Form, Status, Sheet, Rows, KV) — keeps spacing and safe areas consistent across 150+ frames.
- Only seven pages exist: `/` iOS, `/android` Android, `/prototype`, `/revisions`, `/design-system`, plus Milestone 2 `/desktop` (1440 px) and `/tablet` (768 px) static web designs; every new app component also gets a design-system entry.
- Milestone 2 web screens live in src/components/web and are registered once in `webFlows` (flows.tsx); both pages render it under `VpContext`, so inventories match — static artboards only, no links or behaviour.
- Every screen is registered once in src/components/v2/screens.tsx; the prototype wires taps at runtime from src/components/prototype/links.ts (per-screen next, tab maps, label map) — screens stay static and untouched.
- Listing prototype navigation uses explicit step destinations and remembers listing type and step 2 selections in the prototype only — prevents gallery ordering from skipping steps or crossing rent and shortlet paths.
- The shared design-system catalog imports current screen components under labeled PlatformContext providers, uses DEVICE widths and each screen's content inset without scaling, and preserves full-width chrome/footer contexts — prevents visual and dimensional drift.
- Gallery ordering is presentation-only in `v2/gallery-order.ts`; retain registry order and render each flow in an unclipped horizontal row — supports full HTML-to-Figma imports without changing prototype fallback navigation or screen dimensions.
- Price numbers use Outfit (`font-price`); the ₦ glyph uses Inter, loaded as a ₦-only subset and listed first in every font stack so any ₦ in the app gets the double-bar glyph, because Outfit's ₦ has one bar and the client wants the real double-bar sign. Typed ₦ in screen copy goes through `NairaText`.
- Web flows 01–15 in `webFlows` are generated from the mobile registry (`v2/screens.tsx` + `gallery-order.ts`): one web screen per mobile screen id, same order, defined in `web/f01|f03|f06|f08|f12.tsx` with the frames in `web/frames.tsx`; only ids in `mobileOnly` are skipped (tested) — keeps web and mobile inventories identical.
- Web screen copy, options and prices come from the mobile screens; public pages use written sample text, never placeholder blocks (tested); layout follows Airbnb (site pages, account pages, hosting tabs, full-screen wizard, popups for sheets).
- Web journeys follow Airbnb/Fresha: search, details, enquiry, booking checkout and provider profiles live on the signed-in website (`Site user=`), the avatar menu (`accountMenus`) leads to account pages, dashboards (`App`) only manage existing items, and listing/provider setup uses the full-screen `HostWizard` — keeps browsing out of dashboards (tested).
- Web sign-up mirrors mobile as separate steps (role → agent type → details) using vertical `Choice` cards; public pages have no photo hero banners — matches the mobile flow and Airbnb layout.
