import { Link } from "react-router-dom";
import { ArrowRight, Gem, Flower2, Leaf, Heart } from "lucide-react";

import "../styles/about.css";

function About() {
  return (
    <main className="about-page">
      {/* HERO BANNER */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Us</h1>

          <p>
            More than a fragrance —
            <br />
            it's a feeling.
          </p>

          <span className="about-hero-line"></span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://jollyhumanite.com/cdn/shop/files/file_0000000092bc720a852b49f5923cee2e.png?v=1773411513&width=1200"
            alt="Perfume bottle surrounded by white flowers"
          />
        </div>

        <div className="about-story-content">
          <h2>Our Story</h2>

          <p>
            ScentStudio was born from a simple belief — that fragrance has the
            power to transform how we feel, how we remember, and how we express
            ourselves.
          </p>

          <p>
            We craft luxurious, long-lasting perfumes inspired by emotions,
            elegance and individuality.
          </p>

          <div className="about-signature">Fragrance for every you</div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="about-values">
        <h2>Our Values</h2>

        <div className="about-values-grid">
          <div className="about-value">
            <Gem size={32} strokeWidth={1.3} />
            <p>
              Luxury
              <br />
              in Every Detail
            </p>
          </div>

          <div className="about-value">
            <Flower2 size={32} strokeWidth={1.3} />
            <p>
              Long-Lasting
              <br />
              Formulas
            </p>
          </div>

          <div className="about-value">
            <Leaf size={32} strokeWidth={1.3} />
            <p>
              Emotion-Driven
              <br />
              Scents
            </p>
          </div>

          <div className="about-value">
            <Heart size={32} strokeWidth={1.3} />
            <p>
              A More Mindful
              <br />
              Beauty
            </p>
          </div>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section className="about-promise">
        <div className="about-promise-content">
          <p className="about-promise-label">THE SCENTSTUDIO EXPERIENCE</p>

          <h2>A Promise Beyond Fragrance</h2>

          <p className="about-promise-intro">
            To bring you more than just a fragrance — but a feeling that stays
            with you.
          </p>

          <p className="about-promise-description">
            We believe fragrance is a personal expression of who you are. That's
            why ScentStudio brings together scents for every mood, every moment
            and every version of you. Whether you are drawn to delicate florals,
            refreshing freshness or warm, captivating notes, discover a
            fragrance that feels uniquely yours.
          </p>

          <div className="about-promise-points">
            <div className="promise-point">
              <span>01</span>
              <div>
                <h3>Made for Every Mood</h3>
                <p>
                  Explore fragrances that complement your personality and
                  moments.
                </p>
              </div>
            </div>

            <div className="promise-point">
              <span>02</span>
              <div>
                <h3>Celebrate Your Individuality</h3>
                <p>
                  Find a scent that reflects your personal style and expression.
                </p>
              </div>
            </div>

            <div className="promise-point">
              <span>03</span>
              <div>
                <h3>Beauty in Every Detail</h3>
                <p>
                  Enjoy a thoughtful and elegant fragrance discovery experience.
                </p>
              </div>
            </div>
          </div>

          <strong className="about-promise-always">
            Always, with ScentStudio.
          </strong>

          <Link to="/shop" className="about-discover-button">
            Discover Our Fragrances
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="about-promise-image">
          <img
            src="https://static.malekah.info/150725041539%D8%B9%D8%B7%D9%88%D8%B1%20%D9%81%D8%B1%D9%85%D9%88%D9%86%D9%8A%D9%87%20%D9%84%D9%84%D9%85%D8%AA%D8%B2%D9%88%D8%AC%D9%8A%D9%86.jpg"
            alt="Amber perfume bottle with white magnolia flowers"
          />
          <div className="promise-image-caption">
            FIND THE SCENT THAT FEELS LIKE YOU
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
