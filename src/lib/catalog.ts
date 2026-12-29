// Prices and names used by both the browser and the order server function.
// The server always re-prices from this list; it never trusts totals sent by the browser.
export type PlanType = "one-time" | "subscribe";

export const BAG_SIZES = [5, 10, 25, 50] as const;
export type BagSize = typeof BAG_SIZES[number];

const varieties = [
  { variety: "regular-rice", varietyName: "Regular Rice", tagline: "Fine grains for dal, curries and curd rice.", pricePer5kg: 39900 },
  { variety: "dosa-nookalu", varietyName: "Dosa Nookalu", tagline: "Broken rice for soaking and grinding into dosa batter.", pricePer5kg: 32900 },
] as const;

export function bagSlug(variety: string, weight: BagSize) {
  return variety + "-" + weight + "kg";
}

export const CATALOG = varieties.flatMap(({ pricePer5kg, ...rice }) =>
  BAG_SIZES.map((weight) => ({
    ...rice,
    weight,
    slug: bagSlug(rice.variety, weight),
    name: rice.varietyName + " · " + weight + " kg",
    priceCents: pricePer5kg * (weight / 5),
  })),
);

export type CatalogProduct = typeof CATALOG[number];

export function findCatalogProduct(slug: string) {
  return CATALOG.find((product) => product.slug === slug);
}
