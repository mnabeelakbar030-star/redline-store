import { Link } from "@tanstack/react-router";
import { Drawer } from "../../components/ui/Drawer";
import { Icon } from "../../components/ui/Icon";
import { money } from "../../lib/money";
import { CartItems } from "./CartItems";
import { useCart } from "./CartProvider";
export function CartDrawer() {
  const { open, setOpen, lines, subtotal, count } = useCart();
  const close = () => setOpen(false);
  return (
    <Drawer open={open} onClose={close} title={`Your bag (${count})`}>
      <p className="muted small">A personal edit, one piece at a time.</p>
      {lines.length ? (
        <>
          <CartItems onNavigate={close} />
          <div className="drawer-summary">
            <div className="row">
              <span>Subtotal</span>
              <span className="serif">{money(subtotal)}</span>
            </div>
            <p className="muted small">Placeholder prices / No real orders</p>
            <Link className="button full-width" to="/cart" onClick={close}>
              Review your bag <Icon name="arrow" />
            </Link>
            <button className="text-link" onClick={close}>
              Continue exploring
            </button>
          </div>
        </>
      ) : (
        <div className="empty">
          <Icon name="bag" />
          <h3>A little room for something good.</h3>
          <p>Your bag is waiting for your first piece.</p>
          <Link to="/shop" className="button" onClick={close}>
            Explore the collection
          </Link>
        </div>
      )}
    </Drawer>
  );
}
