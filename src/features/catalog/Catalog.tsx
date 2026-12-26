import { useState } from "react";
import { products } from "../../data/products";
import type { Product } from "../../data/products";
import { ProductCard } from "../../components/ui/ProductCard";
import { Select } from "../../components/ui/Select";
import { Chip } from "../../components/ui/Chip";
import { Button } from "../../components/ui/Button";
import { QuickView } from "./QuickView";
import { allColors, allSizes, categories, filterProducts } from "./search";
import type { CatalogSearch } from "./search";
export function Catalog({
  search,
  onChange,
}: {
  search: CatalogSearch;
  onChange: (search: Partial<CatalogSearch>) => void;
}) {
  const [quick, setQuick] = useState<Product | null>(null);
  const [filters, setFilters] = useState(false);
  const filtered = filterProducts(products, search);
  const active =
    (search.category !== "All" ? 1 : 0) +
    (search.size !== "Any" ? 1 : 0) +
    (search.color !== "Any" ? 1 : 0) +
    (search.maxPrice < 1000000 ? 1 : 0);
  const reset = () =>
    onChange({
      category: "All",
      size: "Any",
      color: "Any",
      maxPrice: 1000000,
      sort: "featured",
    });
  return (
    <div className="container catalog-page">
      <div className="page-title">
        <p className="eyebrow muted">Catalog / The everyday collection</p>
        <h1>A considered wardrobe.</h1>
        <div className="row catalog-intro">
          <p className="muted">
            Pieces for the in-between. Simple shapes, tactile details,
            <br className="desktop-only" /> and a little space for your own
            interpretation.
          </p>
          <span className="eyebrow muted">
            Index No. 01 / {products.length} pieces
          </span>
        </div>
        <div className="category-chips">
          {categories.map((category) => (
            <Chip
              key={category}
              selected={search.category === category}
              onClick={() => onChange({ category })}
            >
              {category === "All" ? "All pieces" : category}
            </Chip>
          ))}
        </div>
      </div>
      <div className="catalog-toolbar">
        <Button
          secondary
          onClick={() => setFilters(!filters)}
          aria-expanded={filters}
          aria-controls="catalog-filters"
        >
          ☷ Filters {active > 0 && <span>({active})</span>}
        </Button>
        <span className="small muted">{filtered.length} pieces</span>
        <Select
          id="catalog-sort"
          label="Sort by"
          value={search.sort}
          onChange={(e) =>
            onChange({ sort: e.target.value as CatalogSearch["sort"] })
          }
        >
          <option value="featured">Featured selection</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </Select>
      </div>
      {filters && (
        <div id="catalog-filters" className="catalog-filters">
          <Select
            id="size-filter"
            label="Size"
            value={search.size}
            onChange={(e) =>
              onChange({ size: e.target.value as CatalogSearch["size"] })
            }
          >
            {allSizes.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </Select>
          <Select
            id="color-filter"
            label="Color"
            value={search.color}
            onChange={(e) =>
              onChange({ color: e.target.value as CatalogSearch["color"] })
            }
          >
            {allColors.map((color) => (
              <option key={color}>{color}</option>
            ))}
          </Select>
          <Select
            id="price-filter"
            label="Maximum price"
            value={search.maxPrice}
            onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
          >
            <option value="1000000">Any price</option>
            <option value="10000">Up to $100</option>
            <option value="15000">Up to $150</option>
            <option value="20000">Up to $200</option>
            <option value="30000">Up to $300</option>
          </Select>
        </div>
      )}
      {active > 0 && (
        <div className="active-filters">
          <span className="eyebrow muted">Your edit</span>
          <span className="small">
            {[
              search.category !== "All" ? search.category : "",
              search.size !== "Any" ? `Size: ${search.size}` : "",
              search.color !== "Any" ? search.color : "",
              search.maxPrice < 1000000
                ? `Up to $${search.maxPrice / 100}`
                : "",
            ]
              .filter(Boolean)
              .join(" / ")}
          </span>
          <button className="text-link" onClick={reset}>
            Reset filters
          </button>
        </div>
      )}
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={() => setQuick(product)}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="eyebrow">A different combination?</p>
          <h2>No pieces in this edit.</h2>
          <p>Try another size, shade, or price to find a new possibility.</p>
          <Button onClick={reset}>Clear filters</Button>
        </div>
      )}
      <p className="catalog-end muted small">
        {filtered.length} of {products.length} pieces / Illustrative imagery and
        sample details.
      </p>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}
