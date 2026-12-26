import { createFileRoute, notFound } from "@tanstack/react-router";
import { products } from "../data/products";
import { ProductDetail } from "../features/catalog/ProductDetail";
import { pageHead } from "../lib/meta";
export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => pageHead(loaderData?.name || "Piece not found"),
  component: () => {
    const product = Route.useLoaderData();
    return <ProductDetail key={product.id} product={product} />;
  },
});
