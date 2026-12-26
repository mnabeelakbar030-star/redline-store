export function PaymentPlaceholder() {
  return (
    <section className="checkout-section">
      <p className="eyebrow muted">03 / A design preview</p>
      <h2>Payment placeholder</h2>
      <div className="demo-notice">
        <span className="notice-symbol" aria-hidden="true">
          ◈
        </span>
        <div>
          <strong>Demo checkout: no payment is taken.</strong>
          <p className="muted">
            This is a non-functional payment placeholder. Card details are never
            requested. Your fictional contact and shipping details stay in
            memory and are cleared on completion.
          </p>
        </div>
      </div>
      <div
        className="mock-payment"
        aria-label="Mock payment display, no card information accepted"
      >
        <span className="eyebrow muted">Demo payment</span>
        <span className="serif">A preview. Nothing to pay.</span>
        <span className="small muted">
          No card fields / No payment processor
        </span>
      </div>
    </section>
  );
}
