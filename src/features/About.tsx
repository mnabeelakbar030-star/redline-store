import { Link } from "@tanstack/react-router";
import { Image } from "../components/ui/Image";
import { journalImage, products } from "../data/products";
import { studioPrinciples } from "../data/studio";
import { siteName } from "../data/site";
export function About() {
  return (
    <>
      <div className="container">
        <div className="about-heading">
          <div>
            <p className="eyebrow muted">An editorial point of view</p>
            <h1>
              A study in form,
              <br />
              <em>restraint</em>, and the everyday.
            </h1>
          </div>
          <div>
            <p className="muted">
              {siteName} is an imaginary label with a simple idea: finding a
              little more possibility in the things we reach for every day.
            </p>
            <span className="eyebrow muted">
              The studio / A fictional collection
            </span>
          </div>
        </div>
        <div className="about-mosaic">
          <figure className="mosaic-main">
            <Image image={products[5].images[0]} eager />
            <figcaption>
              <span className="eyebrow">
                Fig. 01 / A wardrobe in conversation
              </span>
              <p className="muted">
                A study in familiar shapes and unexpected pairings. Imagery is
                illustrative.
              </p>
            </figcaption>
          </figure>
          <div>
            <figure>
              <Image image={products[2].images[0]} />
              <figcaption className="eyebrow muted">
                Fig. 02 / A closer look at texture
              </figcaption>
            </figure>
            <figure>
              <Image image={products[9].images[0]} />
              <figcaption className="eyebrow muted">
                Fig. 03 / Objects in the everyday
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
      <section className="about-discipline">
        <div className="container">
          <div>
            <p className="eyebrow muted">The idea</p>
            <h2>
              A little less noise.
              <br />A little more possibility.
            </h2>
          </div>
          <div>
            <p className="muted">
              A familiar jacket. The shape of a sleeve. The way one shade sits
              beside another. This studio is a small exploration of those
              everyday details.
            </p>
            <p className="muted">
              Every piece, price, and option is a sample. Explore freely,
              combine a few things, and discover the kind of edit that feels
              like yours.
            </p>
            <div className="about-study-notes">
              <span>01 / Look closer</span>
              <span>02 / Try a pairing</span>
              <span>03 / Make it yours</span>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow muted">A few guiding thoughts</p>
            <h2>The architecture of an edit.</h2>
          </div>
          <p className="muted small">
            Nothing to get right.
            <br />
            Just a little room to explore.
          </p>
        </div>
        <div className="principle-grid">
          {studioPrinciples.map((principle) => (
            <article key={principle.label}>
              <p className="eyebrow muted">{principle.label}</p>
              <h3>{principle.title}</h3>
              <p className="muted">{principle.text}</p>
              <span className="eyebrow muted">{principle.footnote}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="studio-quote">
        <div className="container">
          <span className="serif" aria-hidden="true">
            “
          </span>
          <h2>
            <em>
              Style is a conversation between the things you choose and the way
              you make them your own.
            </em>
          </h2>
          <p className="eyebrow">A note from {siteName}</p>
        </div>
      </section>
      <section className="container section">
        <div className="about-process">
          <Image image={journalImage} />
          <div>
            <p className="eyebrow muted">The everyday, looked at differently</p>
            <h2>You supply the point of view.</h2>
            <p className="muted">
              An imaginary collection, made for a real moment of curiosity.
            </p>
          </div>
        </div>
        <div className="about-callout">
          <div>
            <p className="eyebrow muted">A transparent demo</p>
            <h2>Only the essentials.</h2>
            <p className="muted">
              This browser remembers your chosen theme and bag selections. Form
              details stay in memory. There are no accounts, payments,
              analytics, or real orders.
            </p>
          </div>
          <div className="hero-actions">
            <Link className="button" to="/shop">
              Explore the collection →
            </Link>
            <Link className="button secondary" to="/contact">
              A note to the studio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
