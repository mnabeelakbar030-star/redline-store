# Maison Demo

An editorial merchandise storefront demo, built with TanStack Start, React, TypeScript, Tailwind v4, and Cloudflare Workers. No real orders, payments, messages, accounts, analytics, or shipping integrations.

## Run locally

Requires Node.js 22.23.2 or a compatible newer release and npm.

```sh
npm ci
npm run dev
```

Vite prints the local URL. The default development port is 3000; it selects another available port if necessary.

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

In a second terminal:

```sh
npm run typecheck
npm test
npm run test:http -- http://127.0.0.1:4173
```

See [QA.md](QA.md) for verified results and browser-verification limits.

## Routes and features

- `/`: editorial homepage and lookbook
- `/shop`: shareable category, size, color, price, and sort parameters; quick-view drawer
- `/shop/$slug`: product gallery, variant selection, quantity, add-to-bag feedback, and related pieces
- `/cart`: editable bag, subtotal, in-memory order note, and demo checkout
- `/checkout`: validated fictional details and a non-functional payment placeholder
- `/order-confirmation`: in-memory product summary, with a refresh-safe empty state
- `/about`, `/contact`, and genuine HTTP 404 pages

All four themes use the exported Stitch palettes. The floating selector supports keyboard radio navigation and a mobile popover. A blocking head script restores the theme before paint. Dialogs use native modal semantics, focus containment, Escape dismissal, and focus return. Route changes move focus to the main landmark.

## Data and privacy

`src/data/site.ts` is the single source for `siteName`. Products and images are configured in `src/data/products.ts`; studio principles and FAQ content are in `src/data/studio.ts`. Sample prices use integer cents and `src/lib/money.ts`.

Only two localStorage keys are used:

- `maison-theme`: one validated theme ID.
- `maison-cart`: product ID, size, color, and quantity only. Restore rejects unknown fields, invalid options, duplicates, excessive quantities, more than 50 lines, and payloads over 16,000 characters.

Checkout/contact values and the order note stay in memory. Successful submission clears the form values. Contact has no transport. `src/features/checkout/submitOrder.ts` is the single future order-integration seam and currently validates data and returns a product-only demo receipt without network I/O. Confirmation assets are preloaded before enabling submission. Refreshing confirmation clears the receipt; there is no stored order history.

Use fictional form details. No card-number, expiry, or CVV inputs exist. Form controls have no submission names and submit buttons are disabled before hydration, preventing a native fallback from serializing personal details.

## Design and images

References were exported from Stitch project `11619386495405796794`. The project was re-listed before steps 3 and 4, then again during QA. The final ten available screens informed the implementation; separate quick-view and mobile frames were unavailable. See [design/README.md](design/README.md).

Unverified Stitch images are reference-only. Screenshot PNGs stay local under `design/` and are ignored by Git. The app serves downloaded Unsplash photos and licensed fonts locally. See [image credits](public/images/CREDITS.md), [Unsplash License](https://unsplash.com/license), and the font licenses under `public/fonts/`. Photographs are illustrative and do not depict actual merchandise.

## Deploy yourself

No deployment or push was performed. When you choose to deploy:

```sh
npx wrangler login
npm run deploy
```

The deploy script builds first, then deploys the Worker configured in `wrangler.jsonc`. The current config uses no remote storage bindings or secrets.
