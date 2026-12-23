import { render, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AccountRoleContext, canSubscribe, type Role } from "@/lib/account-role";
import { routeFor } from "@/components/prototype/links";
import { applyListingChoices, wire } from "@/components/prototype/wire";
import { Role as RoleScreen, SignUp } from "@/components/v2/onboarding";
import { LettingChoice } from "@/components/v2/revisions";
import { Leads } from "@/components/v2/host";
import { ProBadge } from "@/components/v2/kit";

afterEach(cleanup);

describe("8 December account rules", () => {
  it.each(["renter", "shortlet"] as const)(
    "excludes %s from plans, Pro profiles and subscription credits",
    (role) => {
      expect(canSubscribe(role)).toBe(false);
      for (const screen of [
        "plans",
        "plansYearly",
        "plansAll",
        "planDetail",
        "paywall",
        "proPaywall",
        "subCheckout",
        "subSuccess",
        "subActive",
        "subHistory",
        "subCredit",
        "proProfile",
        "proListing",
        "proChat",
        "refPayAgent",
      ]) {
        expect(routeFor("me", screen, role).to).toBe(role === "shortlet" ? "overview" : "discover");
      }
    },
  );
  it.each(["agent", "pro"] as const)("allows paid plans only for %s", (role) => {
    expect(canSubscribe(role)).toBe(true);
    expect(routeFor("me", "plans", role).to).toBe("plans");
  });
  it("routes the three registration roles and both agent types independently", () => {
    expect(routeFor("role", "signup", "renter")).toEqual({ to: "signup", role: "renter" });
    expect(routeFor("role", "signupProvider", "renter")).toEqual({
      to: "signupProvider",
      role: "pro",
    });
    expect(routeFor("lettingChoice", "signupAgent", "renter")).toEqual({
      to: "signupAgent",
      role: "agent",
    });
    expect(routeFor("lettingChoice", "signupShortlet", "renter")).toEqual({
      to: "signupShortlet",
      role: "shortlet",
    });
    expect(routeFor("otp", "discover", "shortlet").to).toBe("hostAuth");
    expect(routeFor("otp", "discover", "agent").to).toBe("agentType");
    expect(routeFor("otp", "discover", "pro").to).toBe("providerSetup");
  });
  it("preserves the registered agent type for listings", () => {
    expect(routeFor("overview", "listingType", "shortlet").to).toBe("listingTypeShortlet");
    expect(routeFor("agentOverview", "listingTypeShortlet", "agent").to).toBe("listingType");
    expect(routeFor("newBasics", "pricing", "shortlet").to).toBe("shortletPrice");
    expect(routeFor("me", "switchRole", "shortlet").to).toBe("shortletRole");
  });
  it.each(["renter", "shortlet"] as const)(
    "hides Pro badges and lead counters for %s",
    (role: Role) => {
      const { queryByText } = render(
        <AccountRoleContext.Provider value={role}>
          <ProBadge />
          <Leads />
        </AccountRoleContext.Provider>,
      );
      expect(queryByText("Pro")).toBeNull();
      expect(queryByText("1 free lead left")).toBeNull();
      expect(queryByText("Upgrade")).toBeNull();
    },
  );
  it.each(["Tenant", "Yearly agent", "Shortlet agent", "Service provider"] as const)(
    "includes an optional referral input during %s registration",
    (kind) => {
      const { getByText } = render(<SignUp kind={kind} />);
      expect(getByText("Referral code (optional)")).toBeTruthy();
    },
  );
  it("keeps role and type selection in place until Continue", () => {
    const account = render(<RoleScreen />);
    wire(account.container, "role");
    applyListingChoices(account.container, { account: "Service provider" });
    expect(account.getByText("Continue").getAttribute("data-to")).toBe("signupProvider");
    cleanup();
    const agent = render(<LettingChoice />);
    wire(agent.container, "lettingChoice");
    applyListingChoices(agent.container, { agent: "Shortlet agent" });
    expect(agent.getByText("Continue").getAttribute("data-to")).toBe("signupShortlet");
  });
});
