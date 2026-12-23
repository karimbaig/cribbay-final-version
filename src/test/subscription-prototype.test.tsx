import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { canSubscribe, local, nextOf, routeFor } from "@/components/prototype/links";
import { wire } from "@/components/prototype/wire";
import {
  Plans,
  PlansYearly,
  Referrals,
  ReferralHistory,
  RewardInfo,
  Withdraw,
  WithdrawDone,
} from "@/components/v2/money";
import { Listings } from "@/components/v2/app";

describe("Pro subscription prototype", () => {
  it("opens all seven benefits from the comparison and returns to the first three", () => {
    expect(local["plans"]?.["see all pro benefits"]).toBe("plansAll");
    expect(local["plansAll"]?.["show fewer"]).toBe("plans");
  });

  it("continues from either plan screen and plan details to checkout", () => {
    expect(nextOf("plans")).toBe("subCheckout");
    expect(nextOf("plansAll")).toBe("subCheckout");
    expect(nextOf("planDetail")).toBe("subCheckout");
  });

  it("opens the Pro profile page from the active subscription", () => {
    expect(local["subActive"]?.["pro profile page"]).toBe("proProfile");
  });

  it.each([
    ["renter", "discover"],
    ["shortlet", "overview"],
  ] as const)("keeps %s accounts out of every paid-plan screen", (role, dashboard) => {
    for (const screen of [
      "paywall",
      "plans",
      "plansAll",
      "planDetail",
      "subCheckout",
      "subSuccess",
      "subFailed",
      "subActive",
      "subHistory",
      "subCredit",
    ]) {
      expect(routeFor("me", screen, role).to).toBe(dashboard);
    }
  });

  it.each(["agent", "pro"] as const)("allows %s accounts to open paid plans", (role) => {
    expect(canSubscribe(role)).toBe(true);
    expect(routeFor("paywall", "plans", role).to).toBe("plans");
    expect(routeFor("plans", "subCheckout", role).to).toBe("subCheckout");
  });

  it("wires the visible comparison control to all Pro benefits", () => {
    const { container, getByText } = render(<Plans />);
    wire(container, "plans");
    expect(getByText("See all Pro benefits").closest("[data-to]")?.getAttribute("data-to")).toBe(
      "plansAll",
    );
    expect(getByText("Continue with Pro").closest("[data-to]")?.getAttribute("data-to")).toBe(
      "subCheckout",
    );
  });
});

describe("25 Nov client corrections", () => {
  it("prices Pro at ₦3,700 a month and labels it Recommended", () => {
    const { container, getByText, queryByText } = render(<Plans />);
    const text = container.textContent ?? "";
    expect(text).toContain("3,700");
    expect(text).toContain("Recommended");
    expect(text).not.toContain("5,000");
    expect(queryByText("Most chosen")).toBeNull();
  });

  it("explains what a lead is and says you can cancel anytime", () => {
    const { container } = render(<Plans />);
    const text = container.textContent ?? "";
    expect(text).toContain(
      "A lead is each new enquiry you view or reply to. Your 3 free leads reset every month.",
    );
    expect(text).toContain("Cancel anytime");
  });

  it("shows the yearly maths ₦44,400 less ₦8,880 = ₦35,520 on the Yearly tab", () => {
    const { container } = render(<PlansYearly />);
    const text = container.textContent ?? "";
    expect(text).toContain("44,400");
    expect(text).toContain("8,880");
    expect(text).toContain("35,520");
    expect(text).toContain("35,520/yr");
    expect(text).toContain("2,960");
  });

  it("reaches the yearly tab from Monthly and stays agent/provider only", () => {
    expect(local["plans"]?.["yearly · save 20%"]).toBe("plansYearly");
    expect(local["plansYearly"]?.["monthly"]).toBe("plans");
    expect(nextOf("plansYearly")).toBe("subCheckout");
    expect(routeFor("me", "plansYearly", "renter").to).toBe("discover");
    expect(routeFor("me", "plansYearly", "shortlet").to).toBe("overview");
    expect(routeFor("me", "plansYearly", "agent").to).toBe("plansYearly");
  });

  it("caps rewards at ₦35,000 with a ₦5,000 minimum withdrawal", () => {
    const { container } = render(<RewardInfo />);
    const text = container.textContent ?? "";
    expect(text).toContain("35,000");
    expect(text).toContain("5,000");
    expect(text).toContain("Earned");
    expect(text).toContain("Day 7");
    expect(text).toContain("Day 14: Available");
    expect(text).toContain("Payouts are processed weekly");
    expect(text).not.toContain("50,000");
  });

  it("lists only the final reward items", () => {
    const { getByText, queryByText } = render(<RewardInfo />);
    for (const t of [
      "Agent or service provider subscribes",
      "Agent refers another agent",
      "Tenant books a shortlet",
      "Host gets bookings",
    ]) {
      expect(getByText(t)).toBeTruthy();
    }
    expect(queryByText("Renter verifies")).toBeNull();
    expect(queryByText("Landlord lists a home")).toBeNull();
  });

  it("shows three balances, free Pro credits and weekly payouts on the referral dashboard", () => {
    const { container } = render(<Referrals />);
    const text = container.textContent ?? "";
    expect(text).toContain("Pending");
    expect(text).toContain("Available");
    expect(text).toContain("Total earned");
    expect(text).toContain("Free Pro credits");
    expect(text).toContain("1 free month");
    expect(text).toContain("Payouts are processed weekly");
  });

  it("shows booking details, dates and days remaining in referral history, and weekly payouts on withdrawal", () => {
    const hist = render(<ReferralHistory />).container.textContent ?? "";
    expect(hist).toContain("#BK-7720");
    expect(hist).toContain("Pending · 9d left");
    expect(hist).toContain("12 Nov");
    expect(hist).toContain("Paid");
    const wd = render(<WithdrawDone />).container.textContent ?? "";
    expect(wd).toContain("Payouts are processed weekly");
    expect(wd).not.toContain("within minutes");
    const wdErr = render(<Withdraw error />).container.textContent ?? "";
    expect(wdErr).toContain("Minimum withdrawal is");
  });

  it("renders large Zillow-style property preview images on My listings", () => {
    const { container } = render(<Listings />);
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThanOrEqual(2);
    expect(imgs[0]?.parentElement?.className).toContain("h-[152px]");
  });

  it("sends tenant enquiries and locks excess leads only for agents", () => {
    expect(nextOf("enquiry")).toBe("sent");
    expect(nextOf("leadsLocked")).toBe("leadLocked");
  });
});
