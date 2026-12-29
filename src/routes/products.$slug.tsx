import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductDetail } from "../components/storefront";
import { getProduct } from "../lib/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    if (!getProduct(params.slug)) throw notFound();
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  return <ProductDetail key={slug} slug={slug} />;
}
