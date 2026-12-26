import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageHead } from "../lib/meta";
export const Route = createFileRoute("/$")({
  loader: () => {
    throw notFound();
  },
  head: () => pageHead("Page not found"),
});
