import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WebDesigns, webFlows, mobileOnly } from "@/components/web/flows";
import { accountMenus, VpContext } from "@/components/web/kit";
import {
  FilterPanel,
  HomePage,
  About,
  Contact,
  Faq,
  Safety,
  Advertise,
  Download,
} from "@/components/web/public";
import { flows } from "@/components/v2/screens";
import { galleryOrder } from "@/components/v2/gallery-order";

describe("Desktop and tablet designs", () => {
  it.each([
    ["desktop", "1440px"],
    ["tablet", "768px"],
  ] as const)("every %s artboard has the agreed width", { timeout: 30000 }, (vp, px) => {
    const { container } = render(<WebDesigns vp={vp} />);
    const boards = container.querySelectorAll(`[data-artboard="${vp}"] > div`);
    expect(boards.length).toBe(webFlows.flatMap((g) => g.screens).length);
    boards.forEach((b) => expect((b as HTMLElement).style.width).toBe(px));
  });
  it("keeps 17 public pages, 4 admin access and 14 admin pages", () => {
    const n = (k: string) => webFlows.find((g) => g.k === k)?.screens.length;
    expect([n("A"), n("F"), n("G")]).toEqual([17, 4, 14]);
  });
  it("has a web section for every mobile flow, with the same number and title, in mobile order", () => {
    const web = webFlows.filter((g) => /^\d/.test(g.k)).map((g) => [g.k, g.title]);
    expect(web).toEqual(flows.map((f) => [f.n, f.title]));
  });
  it("every mobile screen has a web screen, in the mobile order; only the splash is left out", () => {
    expect(mobileOnly).toEqual(["splash"]);
    for (const f of flows) {
      const web = webFlows.find((g) => g.k === f.n)?.screens ?? [];
      const ids = web.map((s) => s.id).filter((id) => !id.startsWith("menu"));
      expect(ids).toEqual((galleryOrder[f.n] ?? []).filter((id) => id !== "splash"));
      expect([...ids].sort()).toEqual(
        f.screens
          .map((s) => s.id)
          .filter((id) => id !== "splash")
          .sort(),
      );
      web.forEach((s) => expect(s.el, `${f.n} ${s.id}`).toBeTruthy());
    }
    expect(webFlows.filter((g) => /^\d/.test(g.k)).flatMap((g) => g.screens).length).toBe(
      flows.flatMap((f) => f.screens).length - mobileOnly.length + 5,
    );
  });
  it("public pages hold no placeholders", () => {
    for (const Page of [HomePage, About, Contact, Faq, Safety, Advertise, Download]) {
      const { container, unmount } = render(<Page />);
      expect(container.textContent).not.toMatch(/placeholder|awaiting|sample/i);
      unmount();
    }
  });
  it("home search and filters show only the mobile options", () => {
    const home = render(<HomePage />).container;
    expect(home.textContent).toContain("Coordinated homes. No surprise fees.");
    expect(home.textContent).not.toMatch(/Budget per year|Gated estates|Near me|Garden/);
    const f =
      render(
        <VpContext.Provider value="desktop">
          <FilterPanel />
        </VpContext.Provider>,
      ).container.textContent ?? "";
    for (const x of [
      "Rent",
      "Shortlet",
      "Region",
      "Area",
      "Price per year",
      "Bedrooms",
      "4+",
      "Apartment",
      "Duplex",
      "Self-contain",
      "Terrace",
      "Verified listings only",
    ])
      expect(f).toContain(x);
    expect(f).not.toMatch(/Amenities|Furnish|Pool|Pro agents/);
  });
  it("web fields use the mobile 60px field anatomy", () => {
    const { container } = render(<WebDesigns vp="desktop" />);
    expect(container.querySelectorAll(".h-\\[60px\\]").length).toBeGreaterThan(20);
  });
  it("tenants and Shortlet agents never see plans or Pro in their avatar menu; Yearly agents and providers do", () => {
    const labels = (r: keyof typeof accountMenus) =>
      accountMenus[r]
        .flat()
        .map((x) => x[0])
        .join(" ");
    expect(labels("tenant")).not.toMatch(/Plan|Pro\b|Leads/);
    expect(labels("shortlet")).not.toMatch(/Plan|Pro\b|Leads/);
    expect(labels("yearly")).toMatch(/Plan · Pro/);
    expect(labels("provider")).toMatch(/Plan · Pro/);
  });
  it("Shortlet agent screens show no Pro badge, plan or lead counter", () => {
    const g = webFlows.flatMap((x) => x.screens);
    for (const id of [
      "overview",
      "hostRequests",
      "hostRequest",
      "hostBookingStatus",
      "payouts",
      "referralsShortlet",
      "rewardShortletAccount",
      "shortletProfile",
      "menuShortlet",
    ]) {
      const s = g.find((x) => x.id === id);
      const { container, unmount } = render(
        <VpContext.Provider value="desktop">{s?.el}</VpContext.Provider>,
      );
      expect(container.textContent, id).not.toMatch(
        /Upgrade|free lead|Plan · Pro|Free Pro credits|Agent refers another agent/,
      );
      unmount();
    }
  });
});
