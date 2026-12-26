import test from "node:test";
import assert from "node:assert/strict";
import {
  checkoutSchema,
  emptyCheckout,
} from "../src/features/checkout/schema.ts";
import { contactSchema } from "../src/features/contact/schema.ts";
import { submitOrder } from "../src/features/checkout/submitOrder.ts";
const values = {
  email: "demo@example.com",
  firstName: "Demo",
  lastName: "Visitor",
  address: "Fictional demo address",
  apartment: "",
  city: "Demo city",
  region: "Demo region",
  postalCode: "00000",
  country: "Pakistan",
};
test("checkout validates required fields, email, bounds, and excludes card fields", () => {
  assert.equal(checkoutSchema.safeParse(emptyCheckout).success, false);
  assert.equal(checkoutSchema.safeParse(values).success, true);
  for (const value of [
    { ...values, email: "invalid" },
    { ...values, city: "  " },
    { ...values, firstName: "a".repeat(81) },
    { ...values, cardNumber: "test" },
    { ...values, cvv: "123" },
  ])
    assert.equal(checkoutSchema.safeParse(value).success, false);
  assert.equal(
    checkoutSchema.parse({ ...values, firstName: " Demo " }).firstName,
    "Demo",
  );
});
test("contact validates trimmed text, email, subject and message boundaries", () => {
  const contact = {
    name: "Demo",
    email: "demo@example.com",
    subject: "A note about the demo",
    message: "This is a fictional demonstration message.",
  };
  assert.equal(contactSchema.safeParse(contact).success, true);
  for (const value of [
    { ...contact, name: " " },
    { ...contact, email: "invalid" },
    { ...contact, subject: "" },
    { ...contact, message: "short" },
    { ...contact, message: "a".repeat(2001) },
    { ...contact, extra: "reject" },
  ])
    assert.equal(contactSchema.safeParse(value).success, false);
});
test("order seam returns only product choices and totals without network or PII", async () => {
  const original = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    throw Error("Network is forbidden");
  };
  try {
    const line = { productId: "piece-1", color: "Clay", size: "M", qty: 2 };
    const result = await submitOrder(values, [line]);
    assert.equal(result.total, 38000);
    assert.deepEqual(result.lines, [line]);
    assert.match(result.reference, /^DEMO-/);
    for (const key of Object.keys(values))
      assert.equal(Object.hasOwn(result, key), false);
    assert.equal(JSON.stringify(result).includes(values.email), false);
    assert.equal(calls, 0);
    await assert.rejects(() => submitOrder(values, []));
    await assert.rejects(() => submitOrder(values, [{ ...line, qty: 100 }]));
  } finally {
    globalThis.fetch = original;
  }
});
