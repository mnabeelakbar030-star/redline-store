import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import type { CheckoutValues } from "./schema";
export function CheckoutFields({
  values,
  errors,
  onChange,
}: {
  values: CheckoutValues;
  errors: Record<string, string>;
  onChange: (key: keyof CheckoutValues, value: string) => void;
}) {
  const field = (
    id: keyof CheckoutValues,
    label: string,
    type = "text",
    required = true,
  ) => (
    <Input
      id={`checkout-${id}`}
      label={label}
      type={type}
      required={required}
      maxLength={id === "email" ? 254 : id === "address" ? 200 : 100}
      autoComplete="off"
      value={values[id]}
      error={errors[id]}
      onChange={(event) => onChange(id, event.target.value)}
    />
  );
  return (
    <>
      <section className="checkout-section">
        <p className="eyebrow muted">01 / Stay in the conversation</p>
        <h2>Contact information</h2>
        {field("email", "Email address", "email")}
        <p className="small muted">
          For this demo only. Nothing will be emailed or saved.
        </p>
      </section>
      <section className="checkout-section">
        <p className="eyebrow muted">02 / An imaginary destination</p>
        <h2>Shipping details</h2>
        <div className="form-grid">
          {field("firstName", "First name")}
          {field("lastName", "Last name")}
          <div className="span-two">{field("address", "Street address")}</div>
          <div className="span-two">
            {field(
              "apartment",
              "Apartment, suite, unit (optional)",
              "text",
              false,
            )}
          </div>
          {field("city", "City")}
          {field("region", "Region / State")}
          {field("postalCode", "Postal code")}
          <div>
            <Select
              id="checkout-country"
              label="Country"
              required
              value={values.country}
              aria-invalid={!!errors.country}
              aria-describedby={
                errors.country ? "checkout-country-error" : undefined
              }
              onChange={(e) => onChange("country", e.target.value)}
            >
              <option value="">Select a country</option>
              {[
                "Pakistan",
                "United States",
                "United Kingdom",
                "Canada",
                "France",
                "Germany",
                "Australia",
                "Other demo destination",
              ].map((country) => (
                <option key={country}>{country}</option>
              ))}
            </Select>
            {errors.country && (
              <p id="checkout-country-error" className="error-text">
                {errors.country}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
