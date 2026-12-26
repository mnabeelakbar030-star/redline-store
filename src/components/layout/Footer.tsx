import { Link } from "@tanstack/react-router";
import { siteName } from "../../data/site";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="eyebrow">The studio notes</p>
            <h2>
              A little less.
              <br />
              <em>A little more considered.</em>
            </h2>
            <p className="muted">
              An imaginary wardrobe. A real exploration of form,
              <br className="desktop-only" /> texture, and everyday
              possibilities.
            </p>
            <Link className="text-link" to="/shop">
              Explore the collection <span>↗</span>
            </Link>
          </div>
          <div>
            <p className="eyebrow">The collection</p>
            <Link to="/shop">All pieces</Link>
            <Link to="/" hash="lookbook">
              The lookbook
            </Link>
            <Link to="/cart">Your bag</Link>
          </div>
          <div>
            <p className="eyebrow">The studio</p>
            <Link to="/about">About the studio</Link>
            <Link to="/contact">A note to the studio</Link>
            <span>Illustrative imagery.</span>
          </div>
          <div>
            <p className="eyebrow">A note on this store</p>
            <p className="muted">
              Demo store: no real orders.
              <br />
              Prices and products are placeholders.
              <br />
              No payment is taken.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteName}
          </span>
          <span>
            Demo experience <span aria-hidden="true">/</span> USD
          </span>
          <span>Thoughtfully put together.</span>
        </div>
      </div>
    </footer>
  );
}
