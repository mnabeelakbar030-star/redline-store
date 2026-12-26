# QA results

Date: 2026-11-10 (Asia/Karachi). Local-only work. No push or deployment was performed.

## Verified

| Check | Result | Evidence and scope |
| --- | --- | --- |
| Production build | PASS | `npm run build` builds both client and Cloudflare SSR Worker output. |
| TypeScript | PASS | `npm run typecheck`, no errors. |
| Unit tests | PASS | `npm test`: 12 tests, 12 passed, 0 failed. |
| Production HTTP routes | PASS | `npm run test:http -- http://127.0.0.1:4173`: 24 route/URL cases, requested twice, 48 correct responses. |
| Assets | PASS | HTTP suite verifies 41 local asset requests including both fonts. Local JPEGs were decoded and their dimensions inspected. |
| Catalog URLs | PASS | Server responses preserve all filter parameters; the tested intersections return 2 pieces, 0 pieces, or the default 12 pieces as appropriate. Invalid URL values recover safely. Price sort and immutability are unit tested. |
| Error routes | PASS | Unknown pages and product slugs return HTTP 404 with a descriptive title and recovery links. |
| Cart reducer | PASS | Add/merge/separate variants, quantity bounds, removal, clear, immutable updates, and subtotal tests. |
| Cart restore | PASS | Valid data restores; malformed/oversized data, duplicate lines, unknown products/options, invalid quantities, unexpected fields, and PII-bearing objects are rejected. |
| Storage boundaries | PASS, code review | Only `maison-theme` and `maison-cart` use localStorage. Cart records contain only productId, size, color, qty. Notes and all form values use React memory only. |
| Checkout/contact validation | PASS | Required fields, email format, trimming, maximum lengths, subjects, and forbidden extra/card fields are unit tested. |
| Order seam network boundary | PASS, unit scope | `submitOrder()` executes with a fetch trap and makes 0 calls. Returned receipts exclude personal fields. Empty and invalid bags reject. |
| Theme pre-paint script | PASS, VM scope | All four stored theme IDs restore; unknown IDs and inaccessible storage fall back to Light Studio. This verifies script behavior, not a visual flash measurement. |
| Theme text contrast | PASS, token scope | WCAG contrast calculation checks ink, secondary text, sale, and success colors on each theme's background, surface, and card at 4.5:1 or better; primary button labels at 4.5:1; focus outlines at 3:1. Accent colors are decorative and are not used as body text. |
| Image attributes | PASS | HTTP suite checks descriptive alt, width, height, and eager/lazy loading on rendered images. Application images and fonts are served locally. |
| Dependencies | PASS | Runtime and development versions are exact; dependency audit reports 0 known vulnerabilities. |
| Repository hygiene | PASS | `git diff --check`; no screenshot PNGs are tracked. Credentials are not stored in application code, exports, or configuration. |

The repeated HTTP requests test direct server entry and refresh-equivalent responses. They do not establish client hydration, browser history, or localStorage persistence across a real browser refresh.

## Design references used

Stitch project `11619386495405796794` was re-listed before steps 3 and 4. Seven screens were available at those boundaries, including the newly generated Checkout, Confirmation, and Cart Drawer. A later QA refresh found About, Contact & FAQ, and 404. Those three designs were also exported and incorporated before the final commit. The final inventory contains ten screens; separate quick-view and mobile variants were not available.

All four exact theme palettes and both font families come from the exported design system. Generated sourcing, guarantees, shipping terms, addresses, brands, reviews, statistics, and other unverified claims were removed from application content. Stitch imagery remains reference-only; local Unsplash assets are illustrative alternatives. See `public/images/CREDITS.md` and `public/fonts/*-LICENSE.txt`.

## Issues fixed before the final commit

- Resolved incompatible scaffold dependency ranges with compatible exact versions; updated Zod to its patched release. No `--force` or legacy peer-dependency override was used.
- Prevented Tailwind from scanning exported design HTML and local QA captures. Final CSS is about 42 kB uncompressed, rather than the 80 kB produced while references were scanned.
- Added descriptive 404 boundary metadata after the HTTP suite caught TanStack skipping route head metadata on a loader not-found result.
- Removed visibly branded handbag/denim images and corrected local image dimensions and alt text.
- Added route-change focus, cross-tab theme updates, resettable add-to-bag toasts, and 44px quantity/quick-view/dismiss controls.
- Preloaded the confirmation route before enabling checkout submission, keeping its asset loading ahead of the submit action.
- Split checkout sections into smaller components and formatted authored source for review.

## Browser verification limit

The computer-use tool returned **“The browser access host is unavailable.”** Its inventory then returned no browsers or native apps. No browser automation or screenshot-based verification could run.

The following are implemented but remain **UNVERIFIED in a real browser**:

- 390px and 768px geometry, horizontal overflow, and floating selector/sticky CTA clearance.
- Visual fidelity, all four themes on every page and open drawer/dialog/toast, and no visible theme flash.
- Native dialog focus containment, Escape, backdrop dismissal, and focus return.
- Keyboard-only add-to-bag → bag → checkout → confirmation, including first-error focus and theme radio navigation.
- Hydrated cart persistence across reloads and malformed-storage recovery in the actual browser.
- A browser Network-panel measurement of zero requests at checkout/contact submit, plus form clearing after successful submission. The order seam's no-fetch behavior is unit proven; contact has no transport in source. Confirmation assets preload before submission is enabled.

No browser-level pass is claimed for those checks.

## Reproduce the remaining browser checks

1. Run `npm run build` then `npm run preview -- --host 127.0.0.1 --port 4173`.
2. At 390px and 768px, visit every route and each of the four themes. Open quick view, add a selected size/color, and open the bag drawer. Check there is no horizontal scrolling and no covered CTA.
3. Use Tab, Shift+Tab, arrows, Home, End, Enter, Space, and Escape. Confirm the theme radiogroup, collapsed selector, product choices, dialogs, cart quantities, and checkout work without a mouse.
4. Refresh a filtered URL and a populated bag. Inspect localStorage: only product selections and the theme ID should persist. Tamper with cart JSON and check that invalid contents reset safely.
5. With Network recording cleared after page assets/preloads finish, submit fictional checkout/contact values. Confirm no submission request, no personal values in storage, form clearing, and a product-only confirmation. Reload confirmation to see its empty state.
6. Repeat open overlays and form errors in Midnight, checking inputs, captions, secondary copy, focus rings, toast text, and payment-placeholder surfaces.

## Delivery

Five logical implementation commits cover scaffold/themes, homepage/layout, catalog/product/cart, checkout/studio pages, and final QA/design fixes. Use `git log --oneline` for their exact IDs.

Deployment is left to the owner:

```sh
npx wrangler login
npm run deploy
```

## Recorded command output

```text
npm run build
  client and SSR outputs generated; exit 0; no build errors
npm run typecheck
  tsc --noEmit; exit 0
npm test
  # tests 12
  # pass 12
  # fail 0
npm run test:http -- http://127.0.0.1:4173
  PASS: 24 route/URL cases requested twice (48 responses); 41 local assets;
  filter counts, image attributes, page titles and exact dependency pins.
npm audit
  0 known vulnerabilities
```

Raw local evidence is retained in ignored `.qa/build.log`, `.qa/typecheck.log`, `.qa/unit.log`, `.qa/http.log`, `.qa/http-results.json`, and `.qa/audit.json`. `.qa/` also contains the server-rendered HTML inspected during route checks. These are test artifacts and are not application assets or committed personal data.
