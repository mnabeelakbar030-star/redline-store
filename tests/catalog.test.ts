import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/products.ts";
import {
  filterProducts,
  searchSchema,
} from "../src/features/catalog/search.ts";
test("filters intersect category, size, color and integer price", () => {
  const search = searchSchema.parse({
    category: "Shirting",
    size: "M",
    color: "Chalk",
    maxPrice: "10000",
  });
  const result = filterProducts(products, search);
  assert.ok(result.length > 0);
  for (const p of result) {
    assert.equal(p.category, "Shirting");
    assert.ok(p.sizes.includes("M"));
    assert.ok(p.colors.includes("Chalk"));
    assert.ok(p.price <= 10000);
  }
  assert.equal(
    filterProducts(
      products,
      searchSchema.parse({ category: "Objects", size: "XL" }),
    ).length,
    0,
  );
});
test("sort preserves input and invalid URL parameters recover safely", () => {
  const original = products.map((p) => p.id);
  const low = filterProducts(
    products,
    searchSchema.parse({ sort: "price-low" }),
  );
  assert.ok(low.every((p, i) => !i || low[i - 1].price <= p.price));
  const high = filterProducts(
    products,
    searchSchema.parse({ sort: "price-high" }),
  );
  assert.equal(high[0].price, low.at(-1)!.price);
  assert.deepEqual(
    products.map((p) => p.id),
    original,
  );
  const defaults = searchSchema.parse({
    category: "bad",
    sort: "bad",
    maxPrice: "NaN",
  });
  assert.equal(defaults.category, "All");
  assert.equal(defaults.sort, "featured");
  assert.equal(defaults.maxPrice, 1000000);
});
