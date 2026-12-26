import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../lib/meta";
import { CartPage } from "../features/cart/CartPage";
export const Route = createFileRoute("/cart")({
  head: () => pageHead("Your bag"),
  component: CartPage,
});
