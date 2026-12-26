import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../lib/meta";
import { Confirmation } from "../features/checkout/Confirmation";
export const Route = createFileRoute("/order-confirmation")({
  head: () => pageHead("Demo order confirmation"),
  component: Confirmation,
});
