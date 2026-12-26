import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { ThemeSelector } from "../features/theme/ThemeSelector";
import { themeScript } from "../features/theme/themes";
import { siteDescription } from "../data/site";
import css from "../styles/base.css?url";
import { RouteFocus } from "../components/layout/RouteFocus";
import { NotFound } from "../components/layout/RouteStates";
import { OrderProvider } from "../features/checkout/OrderProvider";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { CartProvider } from "../features/cart/CartProvider";
import { CartDrawer } from "../features/cart/CartDrawer";
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "description", content: siteDescription },
    ],
    links: [{ rel: "stylesheet", href: css }],
  }),
  shellComponent: Document,
  notFoundComponent: NotFound,
});
function Document({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light-studio" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CartProvider>
          <OrderProvider>
            <Header />
            <RouteFocus />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <CartDrawer />
          </OrderProvider>
        </CartProvider>
        <ThemeSelector />
        <Scripts />
      </body>
    </html>
  );
}
