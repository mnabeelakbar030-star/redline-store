import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(
  new URL("../src/styles/theme.css", import.meta.url),
  "utf8",
);
const luminance = (hex: string) => {
  const rgb = hex
    .replace("#", "")
    .match(/../g)!
    .map((x) => parseInt(x, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
};
const ratio = (a: string, b: string) => {
  const [high, low] = [luminance(a), luminance(b)].sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
};
test("all four themes meet AA text and control-focus contrast on their used surfaces", () => {
  for (const id of ["light-studio", "midnight", "warm-clay", "ocean"]) {
    const block = css.match(
      new RegExp(`\\[data-theme=["']${id}["']\\][^{]*\\{([^}]+)`),
    )![1];
    const tokens = Object.fromEntries(
      [...block.matchAll(/--([a-z0-9-]+):\s*(#[a-f\d]{6});/gi)].map((m) => [
        m[1],
        m[2],
      ]),
    );
    for (const surface of ["bg", "surface", "card"]) {
      for (const ink of ["ink", "ink-2", "sale", "success"])
        assert.ok(
          ratio(tokens[ink], tokens[surface]) >= 4.5,
          `${id}: ${ink} on ${surface}`,
        );
      assert.ok(
        ratio(tokens.focus, tokens[surface]) >= 3,
        `${id}: focus on ${surface}`,
      );
    }
    assert.ok(
      ratio(tokens["on-primary"], tokens.primary) >= 4.5,
      `${id}: primary button text`,
    );
  }
});
