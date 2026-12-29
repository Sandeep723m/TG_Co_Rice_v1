import { describe, expect, it } from "vitest";
import { priceOrder } from "@/lib/pricing";

describe("order pricing", () => {
  it("charges the list price for a one-time purchase", () => {
    expect(priceOrder([{ slug: "regular-rice-5kg", qty: 2, plan: "one-time" }]).totalCents).toBe(79800);
  });

  it("takes 20% off when subscribing", () => {
    const order = priceOrder([{ slug: "regular-rice-5kg", qty: 1, plan: "subscribe" }]);
    expect(order.totalCents).toBe(31920);
    expect(order.subscribeSavingsCents).toBe(7980);
  });

  it("applies the OneThing code for 10% off, case-insensitive", () => {
    const order = priceOrder([{ slug: "dosa-nookalu-10kg", qty: 1, plan: "one-time" }], " onething ");
    expect(order.discountCents).toBe(6580);
    expect(order.totalCents).toBe(59220);
  });

  it("rejects unknown promo codes without discount", () => {
    const order = priceOrder([{ slug: "regular-rice-25kg", qty: 1, plan: "one-time" }], "FREE50");
    expect(order.discountCents).toBe(0);
    expect(order.promoError).not.toBeNull();
  });

  it.each([5, 10, 25, 50])("prices both varieties at %i kg", (kg) => {
    const order = priceOrder([
      { slug: "regular-rice-" + kg + "kg", qty: 1, plan: "one-time" },
      { slug: "dosa-nookalu-" + kg + "kg", qty: 1, plan: "subscribe" },
    ]);
    expect(order.lines.map((line) => line.name)).toEqual(["Regular Rice · " + kg + " kg", "Dosa Nookalu · " + kg + " kg"]);
    expect(order.totalCents).toBe((39900 + 32900 * 0.8) * (kg / 5));
  });

  it("ships free", () => {
    expect(priceOrder([{ slug: "dosa-nookalu-50kg", qty: 1, plan: "one-time" }]).shippingCents).toBe(0);
  });

  it("caps quantity at 10 per line", () => {
    expect(priceOrder([{ slug: "dosa-nookalu-50kg", qty: 50, plan: "one-time" }]).lines[0]?.qty).toBe(10);
  });

  it("refuses products that are not in the catalog", () => {
    expect(() => priceOrder([{ slug: "fake", qty: 1, plan: "one-time" }])).toThrow();
  });
});
