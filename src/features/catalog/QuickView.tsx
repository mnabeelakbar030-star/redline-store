import { Link } from "@tanstack/react-router";
import type { Product } from "../../data/products";
import { Drawer } from "../../components/ui/Drawer";
import { Image } from "../../components/ui/Image";
import { money } from "../../lib/money";
import { ProductPurchase } from "./ProductPurchase";
export function QuickView({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  return (
    <Drawer
      open={!!product}
      onClose={onClose}
      title="A closer look"
      className="quick-view"
    >
      {product && (
        <>
          <Image image={product.images[0]} />
          <div className="quick-description">
            <p className="eyebrow muted">{product.category}</p>
            <h3>{product.name}</h3>
            <p>
              {money(product.price)}{" "}
              <span className="muted small">USD / Placeholder price</span>
            </p>
            <p className="muted">{product.subtitle}</p>
            <ProductPurchase
              key={product.id}
              product={product}
              compact
              onAdded={onClose}
            />
            <Link
              className="text-link"
              to="/shop/$slug"
              params={{ slug: product.slug }}
              onClick={onClose}
            >
              View the full piece ↗
            </Link>
          </div>
        </>
      )}
    </Drawer>
  );
}
