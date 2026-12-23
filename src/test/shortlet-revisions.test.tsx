import { cleanup, render, fireEvent } from "@testing-library/react";
import { afterEach, describe, it, expect } from "vitest";
import {
  Deposit,
  DepositSetup,
  PayGuard,
  ReportDeposit,
  ReportQueue,
  ProviderThread,
  ProviderChat,
  Arrival,
  NetPayout,
  stayCost,
} from "@/components/revision";
import { webFlows } from "@/components/web/flows";
import { screenById } from "@/components/v2/screens";
import { routeFor } from "@/components/prototype/links";
import { wire } from "@/components/prototype/wire";
import { renderToStaticMarkup } from "react-dom/server";
const boards = webFlows.flatMap((g) => g.screens);
const web = (id: string) => boards.find((b) => b.id === id)!.el;
afterEach(() => {
  cleanup();
  localStorage.clear();
});
describe("21 December client revisions", () => {
  it("shows consistent nightly totals and host payout", () => {
    expect(stayCost(85000, 3)).toBe(255000);
    expect(stayCost(72500, 4)).toBe(290000);
    const view = render(<NetPayout />);
    expect(view.container.textContent).toContain("229,500");
    expect(view.container.textContent).not.toMatch(/commission/i);
  });
  it("keeps guest flows free of extra charges", () => {
    for (const id of [
      "guests",
      "summary",
      "checkout",
      "paySuccess",
      "confirmed",
      "bookingDetail",
      "hostRequest",
      "hostBookingStatus",
      "payoutDetail",
      "editPrice",
    ]) {
      for (const el of [web(id), screenById[id]!.el]) {
        const html = renderToStaticMarkup(el);
        expect(html).not.toMatch(/cleaning fee|service fee|291,500|commission/i);
        if (id === "summary") expect(html).toContain("255,000");
      }
    }
  });
  it("requires deposit acknowledgement only for the current amount", () => {
    const v = render(
      <>
        <DepositSetup />
        <Deposit />
        <PayGuard web>Pay securely</PayGuard>
        <Arrival />
      </>,
    );
    expect(v.queryByRole("checkbox")).toBeNull();
    expect(v.getByText("Pay securely").closest("a")).toBeTruthy();
    fireEvent.click(v.getByRole("switch"));
    const input = v.getByRole("textbox");
    fireEvent.change(input, { target: { value: "50000" } });
    expect(v.getAllByText(/Refundable caution deposit · ₦50,000/)).toHaveLength(2);
    expect(v.getByText("Pay securely").closest("a")).toBeNull();
    fireEvent.click(v.getByRole("checkbox"));
    expect(v.getByText("Pay securely").closest("a")).toBeTruthy();
    fireEvent.change(input, { target: { value: "70000" } });
    expect(v.getByRole("checkbox")).not.toBeChecked();
    fireEvent.click(v.getByRole("switch"));
    expect(v.queryByRole("checkbox")).toBeNull();
  });
  it("sends even an unlisted charge to local moderation", () => {
    const v = render(
      <>
        <ReportDeposit />
        <ReportQueue />
      </>,
    );
    fireEvent.click(v.getByText("Submit report"));
    expect(v.getByText(/Caution deposit reports · 1/)).toBeTruthy();
    fireEvent.change(v.getByLabelText("Report status"), { target: { value: "Resolved" } });
    expect(v.getByLabelText("Report status")).toHaveValue("Resolved");
  });
  it("starts a conversation only on send and restores it", () => {
    const v = render(
      <>
        <ProviderThread />
        <ProviderChat />
      </>,
    );
    fireEvent.click(v.getByText("Do you cover Ajah?"));
    expect(v.container.querySelector("a")).toBeNull();
    fireEvent.click(v.getByLabelText("Send message"));
    expect(v.container.querySelector("a")!.textContent).toContain("Do you cover Ajah?");
    v.unmount();
    expect(render(<ProviderChat />).getAllByText("Do you cover Ajah?")).toHaveLength(2);
  });
  it("opens the correct provider from the profile", () => {
    const v = render(screenById["provider"]!.el);
    wire(v.container, "provider");
    expect(v.getByText("Message").closest("[data-to]")).toHaveAttribute(
      "data-to",
      "providerEnquiry",
    );
  });
  it("distinguishes selected and unset dates", () => {
    expect(renderToStaticMarkup(web("discoverShortlet"))).toContain("Shortlets for your dates");
    expect(renderToStaticMarkup(web("undated"))).toContain("Popular shortlets");
  });
  it("routes approved agents to the right dashboard and hides self-booking", () => {
    expect(routeFor("signin", "discover", "shortlet").to).toBe("overview");
    expect(routeFor("signin", "discover", "agent").to).toBe("agentOverview");
    for (const id of ["ownerListing", "ownerYearly"]) {
      for (const el of [web(id), screenById[id]!.el]) {
        const v = render(el);
        expect(v.getByText("Edit listing")).toBeTruthy();
        expect(v.queryByText(/^(Save|Reserve|Book|Enquire)$/)).toBeNull();
        v.unmount();
      }
    }
  });
});
