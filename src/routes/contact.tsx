import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../lib/meta";
import { Contact } from "../features/contact/Contact";
export const Route = createFileRoute("/contact")({
  head: () => pageHead("A note to the studio"),
  component: Contact,
});
