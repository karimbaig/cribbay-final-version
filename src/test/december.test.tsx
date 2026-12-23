import { cleanup, fireEvent, render, act } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { allScreens, revisions, screenById } from "@/components/v2/screens";
import { webFlows } from "@/components/web/flows";
import { wire } from "@/components/prototype/wire";
import { next, local, routeFor } from "@/components/prototype/links";
import { hostEarnings, platformSettings, setPreviewFee } from "@/lib/platform-settings";
import { legalDocs } from "@/lib/legal";
import { requiredDocs } from "@/lib/verification";
import { PlatformContext } from "@/lib/platform";
import { PriceEditor } from "@/components/v2/trust";
import { Content, Verification } from "@/components/web/admin";
afterEach(() => {
  cleanup();
  setPreviewFee(platformSettings.shortletServiceFeePercent);
});
describe("15 December revisions", () => {
  it("keeps a single screen per ID and registers every revision and forward route", () => {
    expect(new Set(allScreens.map((s) => s.id)).size).toBe(allScreens.length);
    for (const id of [
      ...revisions.flatMap((r) => r.ids),
      ...Object.keys(next),
      ...Object.values(next),
      ...Object.values(local).flatMap((m) => Object.values(m)),
    ]) {
      if (!id.startsWith("__")) expect(screenById[id], id).toBeDefined();
    }
    expect(screenById["lockedSearch"]).toBeUndefined();
    expect(screenById["leadEmpty"]).toBeUndefined();
  });
  it.each(["ios", "android"] as const)(
    "links settings and all legal documents on %s",
    (platform) => {
      for (const [id, targets] of [
        [
          "settings",
          [
            ["Legal", "legal"],
            ["Cookie preferences", "cookiePrefs"],
          ],
        ],
        ["legal", legalDocs.map((d) => [d.title, d.id])],
      ] as const) {
        const view = render(
          <PlatformContext.Provider value={platform}>
            {screenById[id]!.el}
          </PlatformContext.Provider>,
        );
        wire(view.container, id);
        for (const [text, to] of targets)
          expect(view.getByText(text!).closest("[data-to]")?.getAttribute("data-to")).toBe(to);
        view.unmount();
      }
    },
  );
  it("keeps every legal document in both registries", () => {
    expect(legalDocs).toHaveLength(15);
    for (const d of legalDocs) {
      for (const el of [
        screenById[d.id]?.el,
        webFlows.find((g) => g.k === "16")?.screens.find((s) => s.id === d.id)?.el,
      ]) {
        const view = render(<>{el}</>);
        expect(view.container.querySelector("a[download]")?.getAttribute("href")).toBe(
          `/legal/${d.id}.pdf`,
        );
        expect(view.container.textContent).toContain("Download PDF");
        expect(view.container.textContent).toContain("Last updated");
        expect(view.container.textContent).toContain(d.title);
        view.unmount();
      }
    }
  });
  it("uses the account type for document requirements", () => {
    expect(requiredDocs("renter", "business")).toEqual(["nin"]);
    for (const role of ["agent", "shortlet", "pro"] as const) {
      expect(requiredDocs(role, "individual")).toEqual(["nin"]);
      expect(requiredDocs(role, "business")).toEqual(["cac", "nin"]);
    }
  });
  it("separates provider plans from other accounts", () => {
    for (const id of [
      "providerPlans",
      "providerSubSuccess",
      "providerSubCheckout",
      "providerSubFailed",
      "providerSubHistory",
      "providerSubActive",
      "providerSubCredit",
      "providerBadge",
    ]) {
      expect(routeFor("providerAccount", id, "pro").to).toBe(id);
      for (const role of ["renter", "agent", "shortlet"] as const)
        expect(routeFor("me", id, role).to).not.toBe(id);
    }
  });
  it("updates earnings with the edited price and settings", () => {
    expect(hostEarnings(85000)).toEqual({ guestPrice: 85000, fee: 8500, percent: 10, earn: 76500 });
    const view = render(<PriceEditor />);
    fireEvent.click(view.getByLabelText("Edit nightly price"));
    fireEvent.change(view.getByLabelText("Guest price per night"), { target: { value: "100000" } });
    act(() => setPreviewFee(12));
    expect(view.container.textContent).toContain("88,000");
    fireEvent.click(view.getByText("Show less"));
    expect(view.container.textContent).not.toContain("Cribbay service fee");
  });
  it("reviews NIN and CAC independently", () => {
    const view = render(<Verification />);
    fireEvent.click(view.getAllByText("Approve")[1]!);
    fireEvent.click(view.getAllByText("Reject")[2]!);
    expect(view.getByText("Approved")).toBeTruthy();
    expect(view.getByText("Rejected")).toBeTruthy();
  });
  it("keeps local legal versions per document", () => {
    const view = render(<Content />);
    fireEvent.click(view.getAllByText("Edit")[0]!);
    fireEvent.change(view.getByLabelText("Legal text"), { target: { value: "Test revision" } });
    fireEvent.click(view.getByText("Save version"));
    expect(view.container.textContent).toContain("Version 2");
    expect(view.container.textContent).toContain("Initial draft");
    fireEvent.click(view.getByText("All documents"));
    fireEvent.click(view.getAllByText("Version history")[1]!);
    expect(view.container.textContent).not.toContain("Test revision");
  });

  it("keeps web board identifiers unique and preserves provider details", () => {
    const ids = webFlows.flatMap((g) => g.screens.map((s) => s.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const board of webFlows
      .flatMap((g) => g.screens)
      .filter((s) => s.id.startsWith("providerSub"))) {
      const view = render(<>{board.el}</>);
      expect(view.container.textContent).not.toMatch(
        /keystone|from agent referrals|Adaeze Kalu|Olumide/i,
      );
      view.unmount();
    }
  });
  it("opens the right document and supports returning to the agent inbox after upgrade", () => {
    for (const [id, text, expected] of [
      ["agreeAgent", "Read the full terms", "legalAgentHost"],
      ["agreeShortlet", "Read the full terms", "legalAgentHost"],
      ["agreeProvider", "Read the full terms", "legalProvider"],
      ["subSuccess", "See my leads", "leads"],
      ["providerSubSuccess", "See my requests", "proInbox"],
      ["providerSubActive", "Pro profile page", "providerBadge"],
      ["leadLocked", "Wait until next month", "leadsLocked"],
      ["providerSubFailed", "Try again", "providerSubCheckout"],
    ] as const) {
      const view = render(<>{screenById[id]!.el}</>);
      wire(view.container, id);
      expect(view.getByText(text).closest("[data-to]")?.getAttribute("data-to"), id).toBe(expected);
      view.unmount();
    }
  });
  it("adds and removes both types of blacklist entries", () => {
    const view = render(<Verification />);
    for (const kind of ["NIN", "CAC/RC"]) {
      fireEvent.change(view.getByLabelText("Identifier type"), { target: { value: kind } });
      fireEvent.change(view.getByLabelText("Blacklist identifier"), { target: { value: "1234" } });
      fireEvent.click(view.getByText("Block"));
      expect(view.container.textContent).toContain(kind + " · 1234");
      fireEvent.click(view.getByRole("button", { name: "Unblock" }));
      expect(view.container.textContent).not.toContain(kind + " · 1234");
    }
  });
});
