import { siteName, siteDescription } from "../data/site";
export const pageHead = (title: string, description = siteDescription) => ({
  meta: [
    { title: `${title} | ${siteName}` },
    { name: "description", content: description },
  ],
});
