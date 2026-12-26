import { z } from "zod";
const text = (label: string, min = 1, max = 100) =>
  z
    .string()
    .trim()
    .min(min, `${label} is required`)
    .max(max, `${label} is too long`);
export const checkoutSchema = z
  .object({
    email: z
      .string()
      .trim()
      .max(254, "Email is too long")
      .email("Enter a valid email address"),
    firstName: text("First name", 1, 80),
    lastName: text("Last name", 1, 80),
    address: text("Street address", 3, 200),
    apartment: z.string().trim().max(100, "Apartment is too long"),
    city: text("City"),
    region: text("Region"),
    postalCode: text("Postal code", 1, 20),
    country: text("Country", 2, 80),
  })
  .strict();
export type CheckoutValues = z.infer<typeof checkoutSchema>;
export const emptyCheckout: CheckoutValues = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  city: "",
  region: "",
  postalCode: "",
  country: "",
};
