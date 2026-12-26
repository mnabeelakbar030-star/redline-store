import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { products } from "../../data/products";
import type { Product } from "../../data/products";
import { Image } from "../../components/ui/Image";
import { ProductCard } from "../../components/ui/ProductCard";
import { Accordion } from "../../components/ui/Accordion";
import { Badge } from "../../components/ui/Badge";
import { money } from "../../lib/money";
import { ProductPurchase } from "./ProductPurchase";
export function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  return (
    <div className="product-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Collection</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>
        <div className="pdp-grid">
          <div className="gallery">
            <div className="gallery-main">
              <Image image={product.images[active]} eager />
              <Badge>
                Plate 0{active + 1} / {active ? "Editorial mood" : "The piece"}
              </Badge>
            </div>
            <div
              className="gallery-thumbnails"
              role="group"
              aria-label="Product images"
            >
              {product.images.map((image, index) => (
                <button
                  key={image.src}
                  aria-label={`Show ${index ? "editorial mood" : "product"} image`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  <Image image={image} />
                </button>
              ))}
            </div>
            <p className="muted small">
              Imagery is illustrative. Editorial images show the mood of the
              collection.
            </p>
          </div>
          <div className="pdp-info">
            <div className="pdp-purchase">
              <p className="eyebrow muted">{product.category} / Studio study</p>
              <h1>{product.name}</h1>
              <p className="pdp-price serif">
                {money(product.price)}{" "}
                <span className="small muted">USD / Placeholder price</span>
              </p>
              <p className="muted">{product.subtitle}</p>
              <ProductPurchase key={product.id} product={product} />
            </div>
            <Accordion title="Design & silhouette" open>
              <p>{product.details}</p>
            </Accordion>
            <Accordion title="Size & styling notes">
              <p>
                Choose a size to explore the demo. Size labels are illustrative
                and do not represent a measured garment. Pair this piece with
                another from the everyday collection.
              </p>
            </Accordion>
            <Accordion title="About this demo piece">
              <p>
                All merchandise, options, and prices are fictional. Images are
                licensed editorial references. No inventory is reserved and no
                real orders are placed.
              </p>
            </Accordion>
          </div>
        </div>
      </div>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow muted">In good company</p>
            <h2>Continue the conversation.</h2>
          </div>
          <Link className="text-link" to="/shop">
            Explore all pieces ↗
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </div>
  );
}
