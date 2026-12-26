import { Link } from "@tanstack/react-router";
import { findProduct } from "../../data/products";
import { money } from "../../lib/money";
import { QuantityStepper } from "../../components/ui/QuantityStepper";
import { Image } from "../../components/ui/Image";
import { useCart } from "./CartProvider";
import { lineKey } from "./model";
export function CartItems({ onNavigate }: { onNavigate?: () => void }) {
  const { lines, dispatch } = useCart();
  return (
    <div className="cart-items">
      {lines.map((line) => {
        const product = findProduct(line.productId)!;
        const key = lineKey(line);
        return (
          <article className="cart-item" key={key}>
            <Link
              to="/shop/$slug"
              params={{ slug: product.slug }}
              onClick={onNavigate}
            >
              <Image image={product.images[0]} />
            </Link>
            <div className="cart-item-info">
              <p className="eyebrow muted">{product.category}</p>
              <div className="row">
                <h3>
                  <Link
                    to="/shop/$slug"
                    params={{ slug: product.slug }}
                    onClick={onNavigate}
                  >
                    {product.name}
                  </Link>
                </h3>
                <span>{money(product.price * line.qty)}</span>
              </div>
              <p className="small muted">
                Color: {line.color} <span aria-hidden="true">/</span> Size:{" "}
                {line.size}
              </p>
              <div className="row">
                <QuantityStepper
                  quantity={line.qty}
                  label={`Quantity for ${product.name}`}
                  onChange={(qty) => dispatch({ type: "set", key, qty })}
                />
                <button
                  className="remove-button"
                  aria-label={`Remove ${product.name}`}
                  onClick={() => dispatch({ type: "remove", key })}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
