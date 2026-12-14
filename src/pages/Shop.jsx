import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Heart, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { getStock } from "../data/stockManager";
import { getProducts } from "../data/productManager";
import "../styles/shop.css";

export const products = [
  {
    id: 1,
    name: "Noir Amber",
    brand: "Maison Élan",
    category: "Woody",
    price: 3499,
    oldPrice: 3999,
    size: "100ml",
    rating: 4.8,
    reviews: 124,
    label: "Bestseller",
    image: "https://balajistudio.life/assets/g3-Ck0opZGL.jpg",
    description:
      "A rich and elegant fragrance with warm amber and deep woody character.",
    topNotes: "Bergamot, Pink Pepper",
    heartNotes: "Amber, Cedarwood",
    baseNotes: "Musk, Sandalwood",
  },
  {
    id: 2,
    name: "Rose Lumière",
    brand: "Atelier Bloom",
    category: "Floral",
    price: 2899,
    oldPrice: 3299,
    size: "50ml",
    rating: 4.7,
    reviews: 86,
    label: "New Arrival",
    image:
      "https://assets.promptbase.com/Images%2F3dB3CJ6epNfwK0PS2hwj%2Fresized%2F1775067419546b_800x800.webp?alt=media&token=d8e716b9-86c1-4cc4-961b-6ab5ecdd4c74",
    description:
      "A graceful floral fragrance inspired by the softness of fresh roses.",
    topNotes: "Pink Pepper, Pear",
    heartNotes: "Rose, Peony",
    baseNotes: "White Musk, Vanilla",
  },
  {
    id: 3,
    name: "Azure Coast",
    brand: "Aurelle",
    category: "Fresh",
    price: 2499,
    oldPrice: 2799,
    size: "100ml",
    rating: 4.6,
    reviews: 92,
    label: "Popular",
    image: "https://cdn.a2a-mcp.org/blog/VSV8j7YpYxnImuYuWAefy.webp",
    description:
      "A refreshing fragrance with a clean, airy character inspired by the coast.",
    topNotes: "Lemon, Bergamot",
    heartNotes: "Sea Breeze, Lavender",
    baseNotes: "Musk, Cedarwood",
  },
  {
    id: 4,
    name: "Velvet Oud",
    brand: "Maison Élan",
    category: "Woody",
    price: 4299,
    oldPrice: 4799,
    size: "100ml",
    rating: 4.9,
    reviews: 156,
    label: "Limited Edition",
    image: "https://cherryshot.ai/assets/modes/magazinecherry.jpeg",
    description:
      "A bold and luxurious oud fragrance with a deep, sophisticated finish.",
    topNotes: "Saffron, Cardamom",
    heartNotes: "Oud, Rose",
    baseNotes: "Leather, Amber",
  },
  {
    id: 5,
    name: "Petal Whisper",
    brand: "Atelier Bloom",
    category: "Floral",
    price: 2199,
    oldPrice: 2499,
    size: "50ml",
    rating: 4.5,
    reviews: 67,
    label: "New Arrival",
    image:
      "https://de.opalhk.com/cdn/shop/files/fragrance-white-label_ed19b7e7-468b-4ec6-b05f-84ec6f8e4e47.jpg?v=1751645108",
    description: "A delicate floral scent with a soft and romantic character.",
    topNotes: "Peach, Mandarin",
    heartNotes: "Jasmine, Lily",
    baseNotes: "Musk, Soft Woods",
  },
  {
    id: 6,
    name: "Citrus Muse",
    brand: "Aurelle",
    category: "Fresh",
    price: 1999,
    oldPrice: 2299,
    size: "50ml",
    rating: 4.6,
    reviews: 73,
    label: "Popular",
    image:
      "https://images.shotbg.com/pages/tools/white-background-generator-hero.webp",
    description:
      "A bright citrus fragrance that feels fresh, lively, and uplifting.",
    topNotes: "Orange, Lemon",
    heartNotes: "Neroli, Green Tea",
    baseNotes: "White Musk",
  },
  {
    id: 7,
    name: "Midnight Saffron",
    brand: "Nocturne",
    category: "Oriental",
    price: 3899,
    oldPrice: 4299,
    size: "100ml",
    rating: 4.8,
    reviews: 112,
    label: "Bestseller",
    image:
      "https://wikiparfum.nl/uploads/ai/fragrance/arabian-oud-kalemat-edp.webp",
    description:
      "A warm oriental fragrance combining rich spice with a smooth finish.",
    topNotes: "Saffron, Cinnamon",
    heartNotes: "Amber, Jasmine",
    baseNotes: "Vanilla, Oud",
  },
  {
    id: 8,
    name: "Vanilla Dusk",
    brand: "Nocturne",
    category: "Oriental",
    price: 2699,
    oldPrice: 2999,
    size: "50ml",
    rating: 4.7,
    reviews: 98,
    label: "Popular",
    image: "https://modl.run/guides/product-photography/prod2_klein9b.webp",
    description:
      "A comforting fragrance with creamy vanilla and a warm evening character.",
    topNotes: "Bergamot, Almond",
    heartNotes: "Vanilla, Heliotrope",
    baseNotes: "Tonka Bean, Musk",
  },
  {
    id: 9,
    name: "Jasmine Veil",
    brand: "Atelier Bloom",
    category: "Floral",
    price: 3199,
    oldPrice: 3599,
    size: "100ml",
    rating: 4.8,
    reviews: 104,
    label: "Bestseller",
    image:
      "https://www.olfactoryfactoryllc.com/cdn/shop/files/images_6b68ffaa-7292-4728-bdc6-33d653c85fdc.jpg?v=1769081733&width=900",
    description:
      "An elegant floral fragrance featuring the soft richness of jasmine.",
    topNotes: "Mandarin, Green Leaves",
    heartNotes: "Jasmine, Orange Blossom",
    baseNotes: "Musk, Sandalwood",
  },
  {
    id: 10,
    name: "Cedar Woods",
    brand: "Maison Élan",
    category: "Woody",
    price: 2999,
    oldPrice: 3399,
    size: "100ml",
    rating: 4.6,
    reviews: 81,
    label: "Popular",
    image:
      "https://cosmeticbottlesfactory.com/wp-content/uploads/2024/08/empty-perfume-bottle.jpg",
    description:
      "A refined woody fragrance with a smooth and earthy character.",
    topNotes: "Cypress, Bergamot",
    heartNotes: "Cedarwood, Vetiver",
    baseNotes: "Musk, Amber",
  },
  {
    id: 11,
    name: "White Musk",
    brand: "Aurelle",
    category: "Fresh",
    price: 2399,
    oldPrice: 2699,
    size: "50ml",
    rating: 4.5,
    reviews: 59,
    label: "New Arrival",
    image:
      "https://assets.promptbase.com/Images%2FUH07AMXepDGtN3uMiquI%2Fresized%2F1744544141900o_1000x1000.webp?alt=media&token=0f4b14d7-7287-438a-8851-26e7898de7fc",
    description:
      "A clean and subtle fragrance with a soft, comforting musk finish.",
    topNotes: "Aldehydes, Bergamot",
    heartNotes: "White Flowers, Iris",
    baseNotes: "White Musk, Sandalwood",
  },
  {
    id: 12,
    name: "Golden Oud",
    brand: "Nocturne",
    category: "Oriental",
    price: 4599,
    oldPrice: 4999,
    size: "100ml",
    rating: 4.9,
    reviews: 143,
    label: "Limited Edition",
    image:
      "https://nim.video/_next/image?q=90&url=https%3A%2F%2Fstatic.nim.video%2Foutput%2Fseo-media%2F91aa5f9517d35ae1.png&w=1920",
    description:
      "A statement oriental fragrance with rich oud and warm amber notes.",
    topNotes: "Saffron, Bergamot",
    heartNotes: "Oud, Rose",
    baseNotes: "Amber, Patchouli",
  },
];

function Shop() {
  const [searchParams] = useSearchParams();

  const mood = searchParams.get("mood");
  const isMoodCollection = Boolean(mood);

  const moodProducts = (searchParams.get("products") || "")
    .split(",")
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);

  const [storeProducts, setStoreProducts] = useState(() =>
    getProducts(products),
  );

  const [stock, setStock] = useState(() => getStock());

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All",
  );
  const [sort, setSort] = useState("default");
  const [toast, setToast] = useState("");

  const { wishlist, toggleWishlist } = useWishlist();
  const { cart, addToCart } = useCart();

  const moodDetails = {
    romantic: {
      title: "Romantic Collection",
      subtitle: "Soft, beautiful fragrances for moments of love.",
    },
    fresh: {
      title: "Fresh & Energetic Collection",
      subtitle: "Bright and refreshing fragrances to lift your mood.",
    },
    calm: {
      title: "Calm & Relaxed Collection",
      subtitle: "Comforting fragrances for peaceful moments.",
    },
    bold: {
      title: "Bold & Confident Collection",
      subtitle: "Deep and powerful fragrances that make a statement.",
    },
    mysterious: {
      title: "Mysterious Collection",
      subtitle: "Captivating fragrances with an unforgettable character.",
    },
    elegant: {
      title: "Elegant Collection",
      subtitle: "Timeless fragrances for effortless elegance.",
    },
  };

  const currentMood = moodDetails[mood];

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  useEffect(() => {
    const refreshProducts = () => {
      setStoreProducts(getProducts(products));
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

  useEffect(() => {
    const handleStockChange = () => {
      setStock(getStock());
    };

    window.addEventListener("storage", handleStockChange);

    return () => {
      window.removeEventListener("storage", handleStockChange);
    };
  }, []);

  const handleAddToCart = (product) => {
    const result = addToCart(product.id);

    setStock(getStock());

    if (!result?.success) {
      setToast(result?.message || "Unable to add this product.");
      return;
    }

    setToast(`${product.name} added to your cart!`);
  };

  const handleWishlist = (product) => {
    const alreadySaved = wishlist.includes(product.id);

    toggleWishlist(product.id);

    setToast(
      alreadySaved
        ? `${product.name} removed from your wishlist!`
        : `${product.name} added to your wishlist!`,
    );
  };

  const filteredProducts = storeProducts.filter((product) => {
    if (isMoodCollection) {
      return moodProducts.includes(product.id);
    }

    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.brand.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return a.id - b.id;
  });

  return (
    <main className="shop-page">
      {toast && (
        <div className="cart-toast" role="status">
          <CheckCircle2 size={21} />
          <span>{toast}</span>
        </div>
      )}

      {!isMoodCollection && (
        <section className="shop-hero">
          <div className="shop-hero-content">
            <p className="shop-hero-label">THE ART OF FINE FRAGRANCE</p>

            <h1>
              A Scent That
              <br />
              Defines You.
            </h1>

            <p className="shop-hero-description">
              Discover exceptional fragrances made for every mood, every moment
              and every version of you.
            </p>

            <a href="#shop-collection" className="shop-hero-button">
              Explore Collection <ArrowRight size={16} />
            </a>
          </div>
        </section>
      )}

      {isMoodCollection ? (
        <section className="mood-product-heading">
          <Link to="/shop-by-mood" className="back-to-moods">
            ← Back to All Moods
          </Link>

          <p>SCENTSTUDIO MOOD COLLECTION</p>

          <h1>{currentMood?.title || "Selected Fragrances"}</h1>

          <span>
            {currentMood?.subtitle ||
              "Discover fragrances selected for your mood."}
          </span>
        </section>
      ) : (
        <section className="shop-heading" id="shop-collection">
          <p>THE SCENT COLLECTION</p>
          <h2>Discover Your Fragrance</h2>
          <span>Explore fragrances for every mood and moment.</span>
        </section>
      )}

      <section className="shop-container">
        {!isMoodCollection && (
          <div className="shop-toolbar">
            <div className="shop-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search fragrances or brands..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Floral">Floral</option>
              <option value="Woody">Woody</option>
              <option value="Fresh">Fresh</option>
              <option value="Oriental">Oriental</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        )}

        <p className="result-count">
          Showing {sortedProducts.length} fragrances
        </p>

        <div className="shop-product-grid">
          {sortedProducts.length > 0 ? (
            sortedProducts.map((product) => {
              const availableStock = stock[product.id] ?? 0;

              const cartItem = cart.find(
                (item) => item.productId === product.id,
              );

              const cartQuantity = cartItem?.quantity || 0;

              const isOutOfStock = availableStock === 0;
              const isLowStock = availableStock > 0 && availableStock <= 10;

              return (
                <div className="shop-product-card" key={product.id}>
                  <div className="shop-product-image">
                    <img
                      src={product.image}
                      alt={`${product.name} perfume bottle`}
                      loading="lazy"
                    />

                    <span className="product-label">{product.label}</span>

                    <button
                      type="button"
                      className={`shop-wishlist ${
                        wishlist.includes(product.id) ? "active" : ""
                      }`}
                      onClick={() => handleWishlist(product)}
                      aria-label={
                        wishlist.includes(product.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      <Heart
                        size={19}
                        fill={
                          wishlist.includes(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>

                  <div className="shop-product-info">
                    <p className="product-brand">{product.brand}</p>

                    <h3>{product.name}</h3>

                    <p className="product-category">
                      {product.category} Fragrance
                    </p>

                    <div className="product-rating">
                      <Star size={14} fill="currentColor" />
                      <span>{product.rating}</span>

                      <span className="review-count">
                        ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="product-price">
                      <strong>₹{product.price.toLocaleString("en-IN")}</strong>

                      <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>

                      <span className="discount">
                        {product.oldPrice > 0
                          ? Math.round(
                              ((product.oldPrice - product.price) /
                                product.oldPrice) *
                                100,
                            )
                          : 0}
                        % OFF
                      </span>
                    </div>

                    <p className="product-size">{product.size}</p>

                    <p
                      className={`product-stock ${
                        isOutOfStock
                          ? "out-of-stock"
                          : isLowStock
                            ? "low-stock"
                            : "in-stock"
                      }`}
                    >
                      {isOutOfStock
                        ? "Out of Stock"
                        : isLowStock
                          ? `Only ${availableStock} left`
                          : "In Stock"}
                    </p>

                    <button
                      type="button"
                      className="shop-add-btn"
                      onClick={() => handleAddToCart(product)}
                      disabled={isOutOfStock || cartQuantity >= availableStock}
                    >
                      {isOutOfStock
                        ? "Out of Stock"
                        : cartQuantity >= availableStock
                          ? "Stock Limit Reached"
                          : "Add to Cart"}
                    </button>

                    <Link
                      to={`/product/${product.id}`}
                      className="view-details-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="no-products">
              No fragrances found. Please explore another collection.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Shop;
