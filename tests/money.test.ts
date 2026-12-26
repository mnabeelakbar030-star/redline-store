import test from "node:test";
import assert from "node:assert/strict";
import { money } from "../src/lib/money.ts";
test("prices use integer cents with optional fractions", () => {
  assert.equal(money(0), "$0");
  assert.equal(money(12500), "$125");
  assert.equal(money(12345), "$123.45");
  assert.equal(money(-199), "-$1.99");
  assert.throws(() => money(NaN));
  assert.throws(() => money(1.2));
});
