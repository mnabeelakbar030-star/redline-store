import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../lib/meta";
import { About } from "../features/About";
export const Route = createFileRoute("/about")({
  head: () => pageHead("A note from the studio"),
  component: About,
});
