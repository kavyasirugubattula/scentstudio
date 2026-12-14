import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import { products } from "./Shop";
import { useWishlist } from "../context/WishlistContext";
import { getProducts } from "../data/productManager";
import "../styles/wishlist.css";

function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  const [storeProducts, setStoreProducts] = useState(() =>
    getProducts(products),
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setStoreProducts(getProducts(products));
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const savedProducts = storeProducts.filter((product) =>
    wishlist.includes(product.id),
  );

  return (
    <main className="wishlist-page">
      <section className="wishlist-heading">
        <p>YOUR PERSONAL COLLECTION</p>
        <h1>My Wishlist</h1>
        <span>Your favourite fragrances, all in one place.</span>
      </section>

      <section className="wishlist-container">
        <div className="wishlist-top">
          <h2>Saved Fragrances</h2>
          <span>{savedProducts.length} Items</span>
        </div>

        {savedProducts.length > 0 ? (
          <div className="shop-product-grid">
            {savedProducts.map((product) => (
              <div className="shop-product-card" key={product.id}>
                <div className="shop-product-image">
                  <img src={product.image} alt={product.name} />

                  <button
                    className="shop-wishlist active"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Heart size={19} fill="currentColor" />
                  </button>
                </div>

                <div className="shop-product-info">
                  <p className="product-brand">{product.brand}</p>
                  <h3>{product.name}</h3>

                  <p className="product-category">
                    {product.category} Fragrance
                  </p>

                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>

                  <Link
                    to={`/product/${product.id}`}
                    className="view-details-btn"
                  >
                    View Details
                  </Link>

                  <button
                    className="remove-wishlist-btn"
                    onClick={() => toggleWishlist(product.id)}
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-wishlist">
            <Heart size={45} />
            <h2>Your wishlist is empty</h2>
            <p>Save the fragrances you love and find them here.</p>
            <Link to="/shop" className="primary-btn">
              Explore Fragrances
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default Wishlist;
