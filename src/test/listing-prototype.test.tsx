import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import {
  BACK,
  anywhere,
  listingRoute,
  local,
  nextOf,
  type ListingKind,
} from "@/components/prototype/links";
import { applyListingChoices, wire } from "@/components/prototype/wire";
import { NewBasics } from "@/components/v2/host";

describe("Listing prototype", () => {
  it("opens the listing wizard from the landlord dashboard", () => {
    expect(anywhere["list a new property"]).toBe("listingType");
  });

  it("completes every yearly listing step without entering shortlet setup", () => {
    const path = walk("newBasics", "yearly");
    expect(path).toEqual([
      "newBasics",
      "pricing",
      "propFees",
      "addProperty",
      "address",
      "pinDrop",
      "ownership",
      "preview",
      "published",
    ]);
  });

  it("includes step 2 before shortlet pricing and completes publication", () => {
    expect(walk("shortletSetup", "shortlet")).toEqual([
      "shortletSetup",
      "newBasics",
      "shortletPrice",
      "houseRules",
      "cancelPolicy",
      "addProperty",
      "address",
      "pinDrop",
      "ownership",
      "preview",
      "published",
    ]);
  });

  it("returns to the previous step rather than advancing when Back is tapped", () => {
    for (const id of [
      "newBasics",
      "pricing",
      "propFees",
      "shortletPrice",
      "houseRules",
      "cancelPolicy",
      "addProperty",
      "address",
      "ownership",
    ]) {
      expect(local[id]?.["back"]).toBe(BACK);
    }
  });

  it("selects property and furnishing in step 2 without leaving the screen", () => {
    const { container } = render(<NewBasics />);
    wire(container, "newBasics");
    applyListingChoices(container, { property: "Apartment", furnishing: "Furnished" });
    const apartment = container.querySelector('[data-select="property"][aria-checked="true"]');
    const furnishing = container.querySelector('[data-select="furnishing"][aria-checked="true"]');
    expect(apartment?.textContent).toBe("Apartment");
    expect(furnishing?.textContent).toBe("Furnished");
    expect(apartment?.hasAttribute("data-to")).toBe(false);
  });
});

function walk(start: string, kind: ListingKind) {
  const path = [start];
  let current = start;
  for (let i = 0; i < 12 && current !== "published"; i++) {
    current = listingRoute(current, nextOf(current), kind);
    path.push(current);
  }
  return path;
}
