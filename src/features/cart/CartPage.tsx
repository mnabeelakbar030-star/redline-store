import { Link } from "@tanstack/react-router";
import { useCart } from "./CartProvider";
import { CartItems } from "./CartItems";
import { money } from "../../lib/money";
import { products } from "../../data/products";
import { ProductCard } from "../../components/ui/ProductCard";
import { Icon } from "../../components/ui/Icon";
export function CartPage() {
  const cart = useCart();
  return (
    <div className="container cart-page">
      <Link className="text-link" to="/shop">
        ← Continue exploring
      </Link>
      <div className="page-title">
        <p className="eyebrow muted">Your personal edit</p>
        <h1>
          Shopping bag<span className="muted serif"> ({cart.count})</span>
        </h1>
      </div>
      {!cart.ready ? (
        <p role="status">Opening your bag…</p>
      ) : cart.lines.length ? (
        <div className="cart-grid">
          <div>
            <CartItems />
            <div className="note-card">
              <label htmlFor="order-note" className="serif">
                A note for your imaginary order
              </label>
              <p className="muted small">
                Optional. Kept only in this page session; please use fictional
                details.
              </p>
              <textarea
                id="order-note"
                rows={3}
                maxLength={500}
                value={cart.note}
                onChange={(e) => cart.setNote(e.target.value)}
                placeholder="Anything you’d like to add?"
              />
            </div>
            <div className="cart-demo-note">
              <span className="eyebrow">Made for exploration</span>
              <p className="muted">
                Your bag saves only product choices in this browser. No real
                order is placed, and nothing is reserved.
              </p>
            </div>
          </div>
          <aside className="order-summary">
            <p className="eyebrow muted">A good beginning</p>
            <h2>Order summary</h2>
            <div className="row">
              <span>Merchandise subtotal</span>
              <span>{money(cart.subtotal)}</span>
            </div>
            <div className="row muted small">
              <span>Shipping & tax</span>
              <span>Not charged in this demo</span>
            </div>
            <div className="summary-total row">
              <span className="serif">Demo total</span>
              <span className="serif">{money(cart.subtotal)}</span>
            </div>
            <Link className="button full-width" to="/checkout">
              Continue to demo checkout <Icon name="arrow" />
            </Link>
            <p className="summary-disclaimer small muted">
              Demo checkout: no payment is taken.
            </p>
          </aside>
        </div>
      ) : (
        <div className="empty">
          <h2>A little room for something good.</h2>
          <p>Your bag is empty. Start with a piece that feels like you.</p>
          <Link className="button" to="/shop">
            Explore the collection
          </Link>
        </div>
      )}
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow muted">One more thought</p>
            <h2>A few possibilities.</h2>
          </div>
        </div>
        <div className="product-grid">
          {products.slice(2, 6).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
