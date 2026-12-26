import { Link } from "@tanstack/react-router";
import { editorialImage, journalImage, products } from "../data/products";
import { ProductCard } from "../components/ui/ProductCard";
import { Image } from "../components/ui/Image";
import { Icon } from "../components/ui/Icon";
export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="edition-label">The everyday collection</span>
              <span className="hero-dot" /> Studio notes / 01
            </p>
            <h1>
              Form, texture.
              <br />
              <em>A quieter kind</em>
              <br />
              of everyday.
            </h1>
            <p className="hero-description muted">
              Easy layers. Considered silhouettes. A wardrobe study in the
              pieces you return to, again and again.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/shop">
                Explore the collection <Icon name="arrow" />
              </Link>
              <Link className="button secondary" to="/" hash="lookbook">
                Open the lookbook
              </Link>
            </div>
            <div className="hero-notes">
              <div>
                <span className="eyebrow muted">The mood</span>
                <p>Quietly expressive</p>
              </div>
              <div>
                <span className="eyebrow muted">The edit</span>
                <p>Everyday essentials</p>
              </div>
              <div>
                <span className="eyebrow muted">The intention</span>
                <p>Room to explore</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <Image image={editorialImage} eager />
            <span className="plate eyebrow">Plate 01 / In the city</span>
            <div className="hero-caption">
              <span className="serif">A moment, well dressed.</span>
              <span className="eyebrow">The city edit ↗</span>
            </div>
            <div className="detail-photo">
              <Image image={products[2].images[0]} />
              <span className="eyebrow">A closer look / Texture</span>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow muted">Selected wardrobe</p>
            <h2>The pieces we come back to.</h2>
          </div>
          <Link className="text-link" to="/shop">
            View all pieces <Icon name="arrow" />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className="journal-section" id="lookbook">
        <div className="container journal-grid">
          <figure>
            <Image image={journalImage} />
            <figcaption className="eyebrow muted">
              Studio notes / The art of getting dressed
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow muted">An everyday point of view</p>
            <h2>
              <em>
                “Good dressing starts with a feeling. The rest is simply finding
                the shape for it.”
              </em>
            </h2>
            <p className="muted">
              Some days call for structure. Others, a little softness. This
              collection is an invitation to try both, and to leave a little
              room for the unexpected.
            </p>
            <Link className="text-link" to="/shop">
              Build your own edit <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="center-heading">
          <p className="eyebrow muted">Three ways of looking</p>
          <h2>Architecture for daily life.</h2>
          <p className="muted">A small collection. A world of combinations.</p>
        </div>
        <div className="category-grid">
          {[
            {
              name: "The outer layer",
              label: "01 / Structure",
              image: products[4].images[0],
            },
            {
              name: "A softer approach",
              label: "02 / Texture",
              image: products[2].images[0],
            },
            {
              name: "Objects of interest",
              label: "03 / Form",
              image: products[9].images[0],
            },
          ].map((category) => (
            <Link className="category-card" to="/shop" key={category.name}>
              <Image image={category.image} />
              <div>
                <p className="eyebrow">{category.label}</p>
                <h3>{category.name}</h3>
                <span className="text-link">
                  Explore pieces <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div className="studio-strip">
        <div className="container">
          {[
            [
              "01",
              "Consider the silhouette",
              "Simple shapes with room for your own interpretation.",
            ],
            [
              "02",
              "Find your palette",
              "A study in shades, textures, and unexpected pairings.",
            ],
            [
              "03",
              "Make it your own",
              "Explore freely. This is a demo, and curiosity is encouraged.",
            ],
          ].map(([n, title, text]) => (
            <div key={n}>
              <span className="strip-number serif">{n}</span>
              <div>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
