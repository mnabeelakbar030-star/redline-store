import { useState, useRef } from "react";
import type { Product } from "../../data/products";
import { Button } from "../../components/ui/Button";
import { Chip } from "../../components/ui/Chip";
import { Swatch } from "../../components/ui/Swatch";
import { QuantityStepper } from "../../components/ui/QuantityStepper";
import { money } from "../../lib/money";
import { useCart } from "../cart/CartProvider";
export function ProductPurchase({
  product,
  compact = false,
  onAdded,
}: {
  product: Product;
  compact?: boolean;
  onAdded?: () => void;
}) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const sizes = useRef<HTMLFieldSetElement>(null);
  const cart = useCart();
  function add() {
    if (!size) {
      setError("Select a size");
      sizes.current?.querySelector("button")?.focus();
      return;
    }
    if (
      cart.lines.length >= 50 &&
      !cart.lines.some(
        (line) =>
          line.productId === product.id &&
          line.size === size &&
          line.color === color,
      )
    ) {
      setError(
        "Your bag has reached 50 different selections. Remove a piece to add another.",
      );
      return;
    }
    cart.add({ productId: product.id, color, size, qty });
    setError("");
    onAdded?.();
  }
  return (
    <div className="purchase-form">
      <fieldset>
        <legend>
          Color <span className="muted">/ {color}</span>
        </legend>
        <div className="option-list">
          {product.colors.map((c) => (
            <Swatch
              key={c}
              color={c}
              selected={color === c}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
      </fieldset>
      <fieldset
        ref={sizes}
        aria-describedby={error ? `size-error-${product.id}` : undefined}
      >
        <legend>Select size</legend>
        <div className="option-list">
          {product.sizes.map((s) => (
            <Chip
              selected={size === s}
              key={s}
              onClick={() => {
                setSize(s);
                setError("");
              }}
            >
              {s}
            </Chip>
          ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" id={`size-error-${product.id}`} className="error-text">
          {error}
        </p>
      )}
      <div className="purchase-actions">
        <QuantityStepper quantity={qty} onChange={setQty} />
        <Button onClick={add} disabled={!cart.ready}>
          Add to bag <span aria-hidden="true">—</span>{" "}
          {money(product.price * qty)}
        </Button>
      </div>
      <p className="small muted">Demo piece. No real order or payment.</p>
      {!compact && (
        <div className="mobile-add-bar">
          <div>
            <strong>{product.name}</strong>
            <span className="muted small">
              {size ? `${color} / ${size}` : "Choose your size"}
            </span>
          </div>
          <Button onClick={add} disabled={!cart.ready}>
            Add · {money(product.price * qty)}
          </Button>
        </div>
      )}
    </div>
  );
}
