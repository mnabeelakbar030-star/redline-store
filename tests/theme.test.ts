import test from "node:test";
import assert from "node:assert/strict";
import {
  themes,
  isTheme,
  defaultTheme,
  themeScript,
} from "../src/features/theme/themes.ts";
import vm from "node:vm";
test("all four themes have unique ids", () => {
  assert.equal(themes.length, 4);
  assert.equal(new Set(themes.map((t) => t.id)).size, 4);
  assert.equal(isTheme("unknown"), false);
});
test("prepaint script restores valid ids and safely falls back", () => {
  for (const value of [...themes.map((t) => t.id), "unknown", null]) {
    const document = { documentElement: { dataset: { theme: "" } } };
    vm.runInNewContext(themeScript, {
      document,
      localStorage: { getItem: () => value },
    });
    assert.equal(
      document.documentElement.dataset.theme,
      isTheme(value) ? value : defaultTheme,
    );
  }
  const document = { documentElement: { dataset: { theme: "" } } };
  vm.runInNewContext(themeScript, {
    document,
    localStorage: {
      getItem: () => {
        throw Error("blocked");
      },
    },
  });
  assert.equal(document.documentElement.dataset.theme, defaultTheme);
});
