import { z } from "zod";
import { checkoutSchema } from "./schema.ts";
import type { CheckoutValues } from "./schema.ts";
import { cartSubtotal, restoreCart } from "../cart/model.ts";
import type { CartLine } from "../cart/model.ts";
export type DemoReceipt = {
  reference: string;
  lines: CartLine[];
  total: number;
};
// Future integration seam. This demo intentionally has no transport or personal-data persistence.
export async function submitOrder(
  values: CheckoutValues,
  lines: CartLine[],
  note = "",
): Promise<DemoReceipt> {
  checkoutSchema.parse(values);
  z.string().max(500).parse(note);
  const validated = restoreCart(JSON.stringify(lines));
  if (!validated.length || validated.length !== lines.length)
    throw new Error("Add a valid piece to your bag first.");
  return {
    reference: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    lines: validated,
    total: cartSubtotal(validated),
  };
}
