import { z } from "zod";
import { findProduct } from "../../data/products.ts";
export const cartKey = "maison-cart";
export const maxCartLines = 50;
export const lineSchema = z
  .object({
    productId: z.string().max(40),
    size: z.string().max(20),
    color: z.string().max(20),
    qty: z.number().int().min(1).max(99),
  })
  .strict()
  .refine((line) => {
    const product = findProduct(line.productId);
    return (
      !!product &&
      product.sizes.includes(line.size) &&
      product.colors.includes(line.color)
    );
  }, "Unknown product option");
export type CartLine = z.infer<typeof lineSchema>;
export const lineKey = (line: Pick<CartLine, "productId" | "size" | "color">) =>
  `${line.productId}:${line.size}:${line.color}`;
export function restoreCart(raw: string | null): CartLine[] {
  if (!raw || raw.length > 16000) return [];
  try {
    const json: unknown = JSON.parse(raw);
    if (!Array.isArray(json) || json.length > maxCartLines) return [];
    const parsed = z.array(lineSchema).max(maxCartLines).safeParse(json);
    if (!parsed.success) return [];
    const keys = parsed.data.map(lineKey);
    return new Set(keys).size === keys.length ? parsed.data : [];
  } catch {
    return [];
  }
}
export type CartAction =
  | { type: "add"; line: CartLine }
  | { type: "set"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "restore"; lines: CartLine[] }
  | { type: "clear" };
export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "clear":
      return [];
    case "restore":
      return restoreCart(JSON.stringify(action.lines));
    case "remove":
      return state.filter((line) => lineKey(line) !== action.key);
    case "set":
      return Number.isInteger(action.qty) && action.qty >= 1 && action.qty <= 99
        ? state.map((line) =>
            lineKey(line) === action.key ? { ...line, qty: action.qty } : line,
          )
        : state;
    case "add": {
      const result = lineSchema.safeParse(action.line);
      if (!result.success) return state;
      const key = lineKey(result.data);
      if (state.some((line) => lineKey(line) === key))
        return state.map((line) =>
          lineKey(line) === key
            ? { ...line, qty: Math.min(99, line.qty + result.data.qty) }
            : line,
        );
      return state.length < maxCartLines ? [...state, result.data] : state;
    }
  }
}
export const cartSubtotal = (lines: CartLine[]) =>
  lines.reduce(
    (total, line) =>
      total + (findProduct(line.productId)?.price || 0) * line.qty,
    0,
  );
