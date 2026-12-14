import { Link } from "react-router-dom";
import "../styles/shop-by-mood.css";

const moods = [
  {
    name: "Romantic",
    subtitle: "For love & longing",
    id: "romantic",
    products: [2, 5],
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
  },
  {
    name: "Fresh & Energetic",
    subtitle: "For new beginnings",
    id: "fresh",
    products: [3, 6],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
  },
  {
    name: "Calm & Relaxed",
    subtitle: "For peaceful moments",
    id: "calm",
    products: [8, 11],
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900",
  },
  {
    name: "Bold & Confident",
    subtitle: "For your power",
    id: "bold",
    products: [4, 10],
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
  },
  {
    name: "Mysterious",
    subtitle: "For the curious you",
    id: "mysterious",
    products: [1, 7],
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900",
  },
  {
    name: "Elegant",
    subtitle: "For timeless charm",
    id: "elegant",
    products: [9, 12],
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900",
  },
];

function ShopByMood() {
  return (
    <main className="mood-page">
      <section className="mood-hero">
        <div className="mood-hero-content">
          <p className="mood-eyebrow">SCENTSTUDIO COLLECTION</p>

          <h1>
            Find Your
            <br />
            Perfect Mood
          </h1>

          <p>Because every mood deserves a fragrance.</p>
        </div>
      </section>

      <section className="mood-section">
        <div className="mood-heading">
          <p>DISCOVER YOUR SIGNATURE SCENT</p>
          <h2>How are you feeling today?</h2>
          <span>Explore fragrances curated for your mood.</span>
        </div>

        <div className="mood-grid">
          {moods.map((mood) => (
            <Link
              to={`/shop?mood=${mood.id}&products=${mood.products.join(",")}`}
              className="mood-card"
              key={mood.id}
              style={{ backgroundImage: `url("${mood.image}")` }}
            >
              <div className="mood-card-content">
                <h3>{mood.name}</h3>
                <p>{mood.subtitle}</p>
              </div>

              <span className="mood-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mood-quiz">
        <div>
          <p className="mood-eyebrow">YOUR SCENT JOURNEY</p>
          <h2>Not sure what suits you?</h2>

          <p>
            Explore our fragrance collection and find a scent that feels
            uniquely yours.
          </p>

          <Link to="/shop" className="mood-quiz-button">
            Explore Fragrances <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ShopByMood;
