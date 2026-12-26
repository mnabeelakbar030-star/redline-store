import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../lib/meta";
import { Checkout } from "../features/checkout/Checkout";
export const Route = createFileRoute("/checkout")({
  head: () => pageHead("Demo checkout"),
  component: Checkout,
});
