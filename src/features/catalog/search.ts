import { z } from "zod";
import type { Product } from "../../data/products.ts";
export const categories = [
  "All",
  "Outerwear",
  "Knitwear",
  "Shirting",
  "Trousers",
  "Footwear",
  "Objects",
] as const;
export const allSizes = [
  "Any",
  "S",
  "M",
  "L",
  "XL",
  "One Size",
  "36",
  "37",
  "38",
  "39",
  "40",
] as const;
export const allColors = [
  "Any",
  "Clay",
  "Ink",
  "Indigo",
  "Oat",
  "Espresso",
  "Rose",
  "Chalk",
  "Slate",
  "Blue",
] as const;
export const searchSchema = z.object({
  category: z.enum(categories).catch("All"),
  size: z.enum(allSizes).catch("Any"),
  color: z.enum(allColors).catch("Any"),
  maxPrice: z.coerce.number().int().min(0).max(1000000).catch(1000000),
  sort: z
    .enum(["featured", "price-low", "price-high", "name"])
    .catch("featured"),
});
export type CatalogSearch = z.infer<typeof searchSchema>;
export function filterProducts(
  products: Product[],
  search: CatalogSearch,
): Product[] {
  const result = products.filter(
    (product) =>
      (search.category === "All" || product.category === search.category) &&
      (search.size === "Any" || product.sizes.includes(search.size)) &&
      (search.color === "Any" || product.colors.includes(search.color)) &&
      product.price <= search.maxPrice,
  );
  return result.sort((a, b) =>
    search.sort === "price-low"
      ? a.price - b.price
      : search.sort === "price-high"
        ? b.price - a.price
        : search.sort === "name"
          ? a.name.localeCompare(b.name)
          : 0,
  );
}
