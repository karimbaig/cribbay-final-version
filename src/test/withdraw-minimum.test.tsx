import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Referrals } from "@/components/v2/money";

describe("Withdraw minimum", () => {
  it("disables Withdraw below the ₦5,000 minimum and explains why", () => {
    const { getByText } = render(<Referrals low />);
    expect(getByText("Withdraw").getAttribute("aria-disabled")).toBe("true");
    expect(getByText(/Withdraw unlocks at/)).toBeTruthy();
  });
  it("keeps Withdraw enabled when the available balance is above the minimum", () => {
    const { getByText } = render(<Referrals />);
    expect(getByText("Withdraw").getAttribute("aria-disabled")).toBeNull();
  });
});
