import { Link } from "@tanstack/react-router";
import { Button } from "../ui/Button";
import { Image } from "../ui/Image";
import { products } from "../../data/products";
import { siteName } from "../../data/site";
export function NotFound() {
  return (
    <>
      <title>{`Page not found | ${siteName}`}</title>
      <section className="container not-found">
        <p className="eyebrow muted">Error 404 / Page not located</p>
        <h1>
          The piece you seek
          <br />
          <em>has shifted.</em>
        </h1>
        <p className="muted">
          The page you were looking for isn’t here.
          <br />
          Let’s find a new place to begin.
        </p>
        <div className="confirmation-actions">
          <Link className="button" to="/">
            Return to the homepage
          </Link>
          <Link className="button secondary" to="/shop">
            Explore the collection
          </Link>
          <Link className="text-link" to="/contact">
            A note to the studio →
          </Link>
        </div>
      </section>
      <section className="not-found-alternatives">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow muted">A different direction</p>
              <h2>A few possibilities.</h2>
            </div>
            <p className="muted small">
              New shapes. Familiar layers.
              <br />
              Another way into the collection.
            </p>
          </div>
          <div className="category-grid">
            {[
              {
                category: "Outerwear",
                title: "Outerwear & structure",
                image: products[0].images[0],
              },
              {
                category: "Knitwear",
                title: "Knitwear & layers",
                image: products[2].images[0],
              },
              {
                category: "Objects",
                title: "Objects & form",
                image: products[3].images[0],
              },
            ].map((item) => (
              <Link
                key={item.category}
                className="category-card"
                to="/shop"
                search={{
                  category: item.category as
                    "Outerwear" | "Knitwear" | "Objects",
                }}
              >
                <Image image={item.image} />
                <div>
                  <p className="eyebrow muted">The everyday collection</p>
                  <h3>{item.title}</h3>
                  <span className="text-link">Explore the edit →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Pending() {
  return (
    <div className="container empty" role="status">
      <p className="eyebrow muted">One moment</p>
      <h2>Turning the page…</h2>
    </div>
  );
}
export function RouteError({ reset }: { reset: () => void }) {
  return (
    <div className="container empty" role="alert">
      <title>{`Something went wrong | ${siteName}`}</title>
      <p className="eyebrow muted">A small interruption</p>
      <h1>Let’s try that again.</h1>
      <p>Something went wrong while opening this page.</p>
      <Button onClick={reset}>Try again</Button>{" "}
      <Link className="button secondary" to="/">
        Back to the studio
      </Link>
    </div>
  );
}
