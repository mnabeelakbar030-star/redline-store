import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Button } from "../../components/ui/Button";
import { useCart } from "../cart/CartProvider";
import { checkoutSchema, emptyCheckout } from "./schema";
import type { CheckoutValues } from "./schema";
import { submitOrder } from "./submitOrder";
import { useOrder } from "./OrderProvider";
import { CheckoutSummary } from "./CheckoutSummary";
import { CheckoutFields } from "./CheckoutFields";
import { PaymentPlaceholder } from "./PaymentPlaceholder";
import { formErrors, focusFirstError } from "../../lib/formErrors";
export function Checkout() {
  const router = useRouter();
  const [confirmationReady, setConfirmationReady] = useState(false);
  useEffect(() => {
    let active = true;
    void router
      .preloadRoute({ to: "/order-confirmation" })
      .then(() => {
        if (active) setConfirmationReady(true);
      })
      .catch(() => {
        if (active)
          setErrors({
            submit:
              "This demo could not open the next page. Refresh to try again.",
          });
      });
    return () => {
      active = false;
    };
  }, [router]);
  const cart = useCart();
  const order = useOrder();
  const navigate = useNavigate();
  const [values, setValues] = useState<CheckoutValues>({ ...emptyCheckout });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const inFlight = useRef(false);
  const change = (field: keyof CheckoutValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  };
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !confirmationReady) return;
    const result = checkoutSchema.safeParse(values);
    if (!result.success) {
      const next = formErrors(result.error);
      setErrors(next);
      focusFirstError(next, "checkout");
      return;
    }
    inFlight.current = true;
    setSubmitting(true);
    try {
      const receipt = await submitOrder(result.data, cart.lines, cart.note);
      order.setReceipt(receipt);
      setValues({ ...emptyCheckout });
      setErrors({});
      cart.clear();
      await navigate({ to: "/order-confirmation" });
    } catch (error) {
      setErrors({
        submit:
          error instanceof Error
            ? error.message
            : "Unable to complete the demo. Please try again.",
      });
      inFlight.current = false;
      setSubmitting(false);
    }
  }
  return (
    <div className="container checkout-page">
      <nav aria-label="Checkout progress" className="checkout-progress">
        <Link to="/cart">01 / Bag</Link>
        <span aria-current="step">02 / Details</span>
        <span className="muted">03 / Confirmation</span>
      </nav>
      <div className="page-title">
        <p className="eyebrow muted">One final consideration</p>
        <h1>Make it your edit.</h1>
        <p className="muted">
          Demo checkout: no payment is taken. Please use fictional details.
        </p>
      </div>
      {!cart.ready ? (
        <p role="status">Opening your bag…</p>
      ) : !cart.lines.length ? (
        <div className="empty">
          <h2>Begin with a piece.</h2>
          <p>Add something to your bag before exploring checkout.</p>
          <Link to="/shop" className="button">
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <form noValidate autoComplete="off" onSubmit={submit}>
            <CheckoutFields values={values} errors={errors} onChange={change} />
            <PaymentPlaceholder />
            {errors.submit && (
              <p role="alert" className="error-text">
                {errors.submit}
              </p>
            )}
            <Button
              type="submit"
              className="full-width"
              disabled={submitting || !cart.ready || !confirmationReady}
            >
              {submitting ? "Completing your demo…" : "Place demo order →"}
            </Button>
            <p className="small muted checkout-footer-note">
              Nothing is sent anywhere. This demo does not place real orders.
            </p>
          </form>
          <CheckoutSummary />
        </div>
      )}
    </div>
  );
}
