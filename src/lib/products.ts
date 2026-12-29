import regular from "@/assets/packaging/regular.png";
import dosa from "@/assets/packaging/dosa-nookalu.png";
import { CATALOG, type CatalogProduct } from "./catalog";

export type Product = CatalogProduct & {
  image: string;
  imageBackground: string;
  flavor: string;
  description: string;
  benefits: string[];
  ingredients: { name: string; amount: string }[];
  howToUse: string;
}

const DETAILS = {
  "regular-rice": {
    image: regular,
    imageBackground: "rgba(31, 89, 55, .31)",
    flavor: "Everyday cooking",
    description: "A fine-grained Telangana rice for the everyday lunch plate. Serve it hot with pappu or let it cool for lemon rice.",
    benefits: ["Short, fine grains", "Pairs with dal and curries"],
    ingredients: [{ name: "Rice", amount: "100%" }],
    howToUse: "Rinse the grains, cook until tender and rest the rice covered for a few minutes before serving.",
  },
  "dosa-nookalu": {
    image: dosa,
    imageBackground: "rgba(190, 221, 158, .48)",
    flavor: "Dosa batter",
    description: "Small pieces of rice that soften as they soak and grind easily into a smooth batter for homemade dosas.",
    benefits: ["Broken rice grains", "Ideal for wet grinding"],
    ingredients: [{ name: "Broken rice", amount: "100%" }],
    howToUse: "Rinse and soak the rice separately from the urad dal. Grind, combine and ferment the batter before spreading it on a hot tawa.",
  },
};

export const PRODUCTS: Product[] = CATALOG.map((p) => ({ ...p, ...DETAILS[p.variety] }));

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
