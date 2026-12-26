import { createFileRoute } from "@tanstack/react-router";
import { Home } from "../features/Home";
import { pageHead } from "../lib/meta";
export const Route = createFileRoute("/")({
  head: () => pageHead("The everyday, considered"),
  component: Home,
});
