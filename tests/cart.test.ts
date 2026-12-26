import test from "node:test";
import assert from "node:assert/strict";
import {
  cartReducer,
  restoreCart,
  lineKey,
  cartSubtotal,
} from "../src/features/cart/model.ts";
const line = { productId: "piece-1", size: "M", color: "Clay", qty: 2 };
test("add merges matching choices but separates variants and clamps quantity", () => {
  const state = cartReducer([], { type: "add", line });
  assert.deepEqual(state, [line]);
  assert.equal(cartSubtotal(state), 38000);
  const merged = cartReducer(state, {
    type: "add",
    line: { ...line, qty: 99 },
  });
  assert.equal(merged[0].qty, 99);
  assert.equal(state[0].qty, 2);
  const variant = cartReducer(state, {
    type: "add",
    line: { ...line, size: "L" },
  });
  assert.equal(variant.length, 2);
  assert.equal(
    cartReducer(state, { type: "add", line: { ...line, size: "nonsense" } }),
    state,
  );
});
test("quantity, remove and clear are immutable and bounded", () => {
  const state = [line];
  assert.equal(
    cartReducer(state, { type: "set", key: lineKey(line), qty: 0 }),
    state,
  );
  assert.equal(
    cartReducer(state, { type: "set", key: lineKey(line), qty: 2.1 }),
    state,
  );
  assert.equal(
    cartReducer(state, { type: "set", key: lineKey(line), qty: 3 })[0].qty,
    3,
  );
  assert.deepEqual(
    cartReducer(state, { type: "remove", key: lineKey(line) }),
    [],
  );
  assert.deepEqual(cartReducer(state, { type: "clear" }), []);
});
test("restore rejects corrupt, oversized, unknown and PII-bearing input", () => {
  assert.deepEqual(restoreCart(JSON.stringify([line])), [line]);
  for (const bad of [
    null,
    "{",
    "{}",
    "x".repeat(16001),
    JSON.stringify(Array(51).fill(line)),
    JSON.stringify([line, line]),
    JSON.stringify([{ ...line, email: "sample@example.com" }]),
    JSON.stringify([{ ...line, productId: "missing" }]),
    JSON.stringify([{ ...line, color: "Red" }]),
    JSON.stringify([{ ...line, qty: 100 }]),
    JSON.stringify([{ ...line, qty: "2" }]),
    JSON.stringify([{ ...line, qty: -1 }]),
  ])
    assert.deepEqual(restoreCart(bad), []);
});
