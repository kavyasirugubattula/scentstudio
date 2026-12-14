import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "./Shop";
import { useCart } from "../context/CartContext";
import { getProducts } from "../data/productManager";
import { getStock } from "../data/stockManager";
import {
  CheckCircle2,
  Star,
  ArrowRight,
  Sparkles,
  Flower2,
  Leaf,
  Heart,
} from "lucide-react";
import "../styles/home.css";

function Home() {
  const { addToCart } = useCart();

  const [toast, setToast] = useState("");

  const [storeProducts, setStoreProducts] = useState(() =>
    getProducts(products),
  );

  const [stock, setStock] = useState(() => getStock());

  const bestSellerIds = [1, 4, 2, 7];

  const bestSellers = bestSellerIds
    .map((id) => storeProducts.find((product) => product.id === id))
    .filter(Boolean);

  useEffect(() => {
    const refreshProducts = () => {
      setStoreProducts(getProducts(products));
      setStock(getStock());
    };

    window.addEventListener("storage", refreshProducts);

    return () => {
      window.removeEventListener("storage", refreshProducts);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast]);

  // Scroll reveal animation
  useEffect(() => {
    const elements = document.querySelectorAll(".home-page [data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("home-reveal-visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("home-reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (product) => {
    const availableStock = stock[product.id] ?? 0;

    if (availableStock <= 0) {
      setToast("This product is out of stock.");
      return;
    }

    const result = addToCart(product.id);

    if (!result?.success) {
      setToast(result?.message || "Unable to add this product.");
      return;
    }

    setToast(`${product.name} added to your cart!`);
  };

  return (
    <main className="home-page">
      {/* CART NOTIFICATION */}
      {toast && (
        <div className="home-cart-toast" role="status">
          <CheckCircle2 size={19} />
          <span>{toast}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            <Sparkles size={15} />
            THE WORLD OF SCENTSTUDIO
          </span>

          <h1>
            Find the scent
            <br />
            that feels like <em>you.</em>
          </h1>

          <p className="home-hero-description">
            Discover thoughtfully chosen fragrances that capture your
            personality, celebrate your moments and leave a beautiful
            impression.
          </p>

          <div className="home-hero-actions">
            <Link to="/shop" className="home-primary-button">
              EXPLORE COLLECTION
              <ArrowRight size={16} />
            </Link>

            <Link to="/about" className="home-text-link">
              OUR STORY
            </Link>
          </div>

          <div className="home-hero-note">
            <span></span>A little luxury, made personal.
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1000&q=85"
              alt="Elegant perfume bottle"
            />
          </div>

          <div className="home-hero-caption">
            <span>SCENT IS A MEMORY</span>
            <strong>Make yours unforgettable.</strong>
          </div>

          <div className="home-hero-decoration">
            <Flower2 size={43} strokeWidth={1} />
          </div>
        </div>
      </section>

      {/* BRAND INTRODUCTION */}
      <section className="home-intro" data-reveal>
        <span className="home-intro-icon">
          <Sparkles size={19} />
        </span>

        <p className="home-section-kicker">MORE THAN JUST A FRAGRANCE</p>

        <h2>
          Every scent tells
          <br />
          <em>a different story.</em>
        </h2>

        <p className="home-intro-description">
          From delicate florals to warm woody notes, find a fragrance that feels
          like an extension of who you are.
        </p>
      </section>

      {/* COLLECTIONS */}
      <section className="home-collections" data-reveal>
        <div className="home-section-heading">
          <div>
            <p className="home-section-kicker">EXPLORE YOUR MOOD</p>
            <h2>Discover Your Collection</h2>
          </div>

          <Link to="/shop" className="home-view-link">
            VIEW ALL <ArrowRight size={15} />
          </Link>
        </div>

        <div className="home-collection-grid">
          <Link
            to="/shop?category=Floral"
            className="home-collection-card home-floral"
          >
            <img
              src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=800&q=85"
              alt="Floral fragrance collection"
            />

            <div className="home-collection-overlay">
              <span>01 / SOFT & ROMANTIC</span>
              <h3>Floral</h3>
              <p>Delicate notes, timeless elegance.</p>
              <span className="home-collection-explore">
                DISCOVER <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          <Link
            to="/shop?category=Woody"
            className="home-collection-card home-woody"
          >
            <img
              src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=85"
              alt="Woody fragrance collection"
            />

            <div className="home-collection-overlay">
              <span>02 / WARM & ELEGANT</span>
              <h3>Woody</h3>
              <p>Rich notes with a lasting presence.</p>
              <span className="home-collection-explore">
                DISCOVER <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          <Link
            to="/shop?category=Fresh"
            className="home-collection-card home-fresh"
          >
            <img
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=85"
              alt="Fresh fragrance collection"
            />

            <div className="home-collection-overlay">
              <span>03 / LIGHT & REFRESHING</span>
              <h3>Fresh</h3>
              <p>Clean, uplifting everyday scents.</p>
              <span className="home-collection-explore">
                DISCOVER <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="home-bestsellers" data-reveal>
        <div className="home-section-heading">
          <div>
            <p className="home-section-kicker">THE ONES YOU LOVE</p>
            <h2>Our Best Sellers</h2>
            <p className="home-heading-description">
              Beautiful fragrances worth coming back to.
            </p>
          </div>

          <Link to="/shop" className="home-view-link">
            SHOP ALL <ArrowRight size={15} />
          </Link>
        </div>

        <div className="home-product-grid">
          {bestSellers.map((product, index) => {
            const availableStock = stock[product.id] ?? 0;
            const isOutOfStock = availableStock <= 0;

            return (
              <article
                className="home-product-card"
                key={product.id}
                style={{ "--card-index": index }}
              >
                <Link
                  to={`/product/${product.id}`}
                  className="home-product-image"
                >
                  {product.label && (
                    <span className="home-product-badge">{product.label}</span>
                  )}

                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="home-product-info">
                  <p className="home-product-category">
                    {product.brand} · {product.category}
                  </p>

                  <Link to={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                  </Link>

                  <div className="home-product-rating">
                    <Star size={13} fill="currentColor" />
                    <span>{product.rating ?? "4.8"}</span>
                    <span>({product.reviews ?? 0} reviews)</span>
                  </div>

                  <div className="home-product-bottom">
                    <strong>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </strong>

                    <span>{product.size}</span>
                  </div>

                  <p
                    style={{
                      color: isOutOfStock
                        ? "#b42318"
                        : availableStock <= 10
                          ? "#b7791f"
                          : "#26734d",
                      fontSize: "13px",
                      margin: "8px 0",
                    }}
                  >
                    {isOutOfStock
                      ? "Out of Stock"
                      : availableStock <= 10
                        ? `Only ${availableStock} left`
                        : "In Stock"}
                  </p>

                  <button
                    type="button"
                    className="home-add-button"
                    onClick={() => handleAddToCart(product)}
                    disabled={isOutOfStock}
                  >
                    {isOutOfStock ? "OUT OF STOCK" : "ADD TO CART"}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BRAND VALUES STRIP */}
      <section className="home-values" data-reveal>
        <div className="home-value-item">
          <Sparkles size={25} strokeWidth={1.3} />
          <span>Thoughtful Fragrances</span>
        </div>

        <div className="home-value-item">
          <Flower2 size={25} strokeWidth={1.3} />
          <span>Beautifully Curated</span>
        </div>

        <div className="home-value-item">
          <Heart size={25} strokeWidth={1.3} />
          <span>Made to Feel Personal</span>
        </div>

        <div className="home-value-item">
          <Leaf size={25} strokeWidth={1.3} />
          <span>Everyday Elegance</span>
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="home-promo" data-reveal>
        <div className="home-promo-content">
          <p className="home-section-kicker">YOUR NEXT FAVOURITE IS WAITING</p>

          <h2>
            A scent for every
            <br />
            <em>version of you.</em>
          </h2>

          <p>
            Explore our fragrance collection and discover the one that feels
            unmistakably yours.
          </p>

          <Link to="/shop" className="home-promo-button">
            FIND YOUR FRAGRANCE
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
