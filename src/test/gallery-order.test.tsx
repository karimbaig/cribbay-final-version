import { describe, expect, it } from "vitest";
import { flows } from "@/components/v2/screens";
import { galleryOrder, orderedGalleryScreens } from "@/components/v2/gallery-order";

describe("Flow-wise gallery arrangement", () => {
  it("keeps all 17 flows and every screen exactly once without changing the registry", () => {
    expect(flows).toHaveLength(17);
    for (const flow of flows) {
      const original = flow.screens.map((screen) => screen.id);
      const arranged = orderedGalleryScreens(flow);
      expect(arranged.map((screen) => screen.id)).toEqual(galleryOrder[flow.n]);
      expect(new Set(arranged.map((screen) => screen.id)).size).toBe(original.length);
      expect(arranged.map((screen) => screen.id).sort()).toEqual([...original].sort());
      expect(flow.screens.map((screen) => screen.id)).toEqual(original);
      for (const screen of arranged) {
        expect(screen.el).toBe(flow.screens.find((source) => source.id === screen.id)?.el);
      }
    }
  });

  it("keeps the full yearly listing wizard consecutive before shortlet alternatives", () => {
    const flow = flows.find((item) => item.n === "08");
    if (!flow) throw new Error("Listing flow missing");
    const ids = orderedGalleryScreens(flow).map((screen) => screen.id);
    expect(ids.slice(2, 12)).toEqual([
      "listingType",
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
    expect(ids.indexOf("shortletSetup")).toBeGreaterThan(ids.indexOf("published"));
  });

  it("puts payment and subscription variants after their successful journeys", () => {
    const booking = flows.find((flow) => flow.n === "04");
    const subscription = flows.find((flow) => flow.n === "12");
    if (!booking || !subscription) throw new Error("Payment flows missing");
    const bookingIds = orderedGalleryScreens(booking).map((screen) => screen.id);
    expect(bookingIds.slice(0, 8)).toEqual([
      "dates",
      "guests",
      "summary",
      "checkout",
      "processing",
      "paySuccess",
      "awaitingHost",
      "confirmed",
    ]);
    expect(bookingIds.indexOf("payFailed")).toBeGreaterThan(bookingIds.indexOf("confirmed"));
    const subscriptionIds = orderedGalleryScreens(subscription).map((screen) => screen.id);
    expect(subscriptionIds.slice(0, 4)).toEqual([
      "plans",
      "subCheckout",
      "subSuccess",
      "subActive",
    ]);
    expect(subscriptionIds.indexOf("plansYearly")).toBeGreaterThan(
      subscriptionIds.indexOf("subActive"),
    );
  });
});
