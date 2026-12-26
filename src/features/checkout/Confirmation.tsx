import { Link } from "@tanstack/react-router";
import { useOrder } from "./OrderProvider";
import { findProduct } from "../../data/products";
import { Image } from "../../components/ui/Image";
import { money } from "../../lib/money";
import { lineKey } from "../cart/model";
export function Confirmation() {
  const { receipt } = useOrder();
  return (
    <div className="container confirmation-page">
      <div className="confirmation-heading">
        <p className="eyebrow muted">
          01 / Bag <span>—</span> 02 / Details <span>—</span> 03 / Confirmation
        </p>
        <div className="confirmation-check" aria-hidden="true">
          ✓
        </div>
        <p className="eyebrow muted">A small exercise in everyday style</p>
        <h1>
          {receipt ? "Demo order placed." : "A preview of a good ending."}
        </h1>
        <p className="muted">
          {receipt
            ? "Your imaginary edit is complete. Thanks for exploring with us."
            : "Complete a demo checkout to see your selected pieces here."}
        </p>
      </div>
      <div className="demo-notice">
        <span className="notice-symbol" aria-hidden="true">
          i
        </span>
        <div>
          <strong>Demo store: no real orders.</strong>
          <p className="muted">
            Nothing was sent and no payment was taken. No email or shipment will
            follow. Contact and shipping details are cleared on completion.
          </p>
        </div>
      </div>
      {receipt && (
        <>
          <div className="receipt-meta">
            <div>
              <span className="eyebrow muted">Reference</span>
              <p>{receipt.reference}</p>
            </div>
            <div>
              <span className="eyebrow muted">Payment</span>
              <p>None taken</p>
            </div>
            <div>
              <span className="eyebrow muted">Status</span>
              <p className="success-text">Demo complete</p>
            </div>
          </div>
          <section className="receipt-summary">
            <div className="row">
              <h2>Your edit</h2>
              <span className="eyebrow muted">
                {receipt.lines.reduce((n, l) => n + l.qty, 0)} pieces
              </span>
            </div>
            {receipt.lines.map((line) => {
              const p = findProduct(line.productId)!;
              return (
                <div className="receipt-item" key={lineKey(line)}>
                  <Image image={p.images[0]} />
                  <div>
                    <p className="eyebrow muted">{p.category}</p>
                    <h3>{p.name}</h3>
                    <p className="small muted">
                      {line.color} / {line.size} / Qty {line.qty}
                    </p>
                  </div>
                  <span>{money(p.price * line.qty)}</span>
                </div>
              );
            })}
            <div className="summary-total row">
              <span className="serif">Simulated total</span>
              <span className="serif">{money(receipt.total)}</span>
            </div>
            <p className="small muted">
              This summary exists only in this session. Refreshing clears it.
            </p>
          </section>
        </>
      )}
      <div className="confirmation-actions">
        <Link className="button" to="/shop">
          Continue exploring →
        </Link>
        <Link className="button secondary" to="/about">
          A note from the studio
        </Link>
      </div>
    </div>
  );
}
