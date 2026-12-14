import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { products } from "./Shop";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getReviews, addReview } from "../data/reviewManager";
import { getProducts } from "../data/productManager";
import { getStock } from "../data/stockManager";
import "../styles/product-details.css";

function ProductDetails() {
  const { id } = useParams();

  const [storeProducts, setStoreProducts] = useState(() =>
    getProducts(products),
  );

  const [stock, setStock] = useState(() => getStock());

  const product = storeProducts.find((item) => item.id === Number(id));

  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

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
    setReviews(
      getReviews().filter((review) => review.productId === Number(id)),
    );
  }, [id]);

  useEffect(() => {
    setQuantity(1);
    setMessage("");
  }, [id]);

  if (!product) {
    return (
      <main className="product-details-page">
        <h2>Product not found</h2>
        <Link to="/shop">Back to Shop</Link>
      </main>
    );
  }

  const availableStock = stock[product.id] ?? 0;
  const isOutOfStock = availableStock === 0;
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    if (isOutOfStock) {
      setMessage("This product is out of stock.");
      return;
    }

    if (quantity > availableStock) {
      setMessage(`Only ${availableStock} items are available.`);
      return;
    }

    for (let i = 0; i < quantity; i++) {
      const result = addToCart(product.id);

      if (!result?.success) {
        setMessage(result?.message || "Unable to add this product.");
        return;
      }
    }

    setMessage(`${product.name} added to your cart!`);
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);

    setMessage(
      isWishlisted ? "Removed from your wishlist" : "Added to your wishlist",
    );
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!comment.trim()) {
      alert("Please write your review.");
      return;
    }

    const customer = JSON.parse(
      localStorage.getItem("scentstudioUser") || "null",
    );

    if (!customer) {
      alert("Please login to submit a review.");
      return;
    }

    const newReview = addReview({
      productId: product.id,
      productName: product.name,
      customerName: customer.name,
      rating,
      comment: comment.trim(),
    });

    setReviews((previous) => [...previous, newReview]);
    setComment("");
    setRating(5);
    setMessage("Thank you! Your review has been submitted.");
  };

  return (
    <main className="product-details-page">
      <div className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <p className="product-brand">{product.brand}</p>

          <h1>{product.name}</h1>

          <p className="product-category">{product.category} Fragrance</p>

          <div className="product-rating">
            <Star size={16} fill="currentColor" />
            <span>{product.rating}</span>
            <span>({product.reviews} reviews)</span>
          </div>

          <div className="product-price">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>

            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>

          <p className="product-size">Size: {product.size}</p>

          <p className="product-description">{product.description}</p>

          <div className="fragrance-notes">
            <h3>Fragrance Notes</h3>

            <p>
              <strong>Top Notes:</strong> {product.topNotes}
            </p>

            <p>
              <strong>Heart Notes:</strong> {product.heartNotes}
            </p>

            <p>
              <strong>Base Notes:</strong> {product.baseNotes}
            </p>
          </div>

          <p
            className="product-stock"
            style={{
              color: isOutOfStock
                ? "#b42318"
                : availableStock <= 10
                  ? "#b7791f"
                  : "#26734d",
              margin: "15px 0",
            }}
          >
            {isOutOfStock
              ? "Out of Stock"
              : availableStock <= 10
                ? `Only ${availableStock} left`
                : "In Stock"}
          </p>

          <div className="product-quantity">
            <span>Quantity:</span>

            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() =>
                setQuantity((q) => Math.min(availableStock, q + 1))
              }
              disabled={isOutOfStock || quantity >= availableStock}
            >
              +
            </button>
          </div>

          <div className="product-details-actions">
            <button
              type="button"
              className="primary-btn"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              <ShoppingBag size={18} />
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>

            <button
              type="button"
              className="wishlist-btn"
              onClick={handleWishlist}
            >
              <Heart size={19} fill={isWishlisted ? "currentColor" : "none"} />

              {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
            </button>
          </div>

          {message && (
            <p className="product-message" role="status">
              {message}
            </p>
          )}

          <Link to="/shop" className="back-to-shop">
            Continue Shopping
          </Link>
        </div>
      </div>

      <section
        style={{
          maxWidth: "1100px",
          margin: "70px auto",
          padding: "30px",
        }}
      >
        <h2>Customer Reviews</h2>

        {reviews.length === 0 ? (
          <p>Be the first to review this fragrance.</p>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              style={{
                borderBottom: "1px solid #e5ddd4",
                padding: "18px 0",
              }}
            >
              <strong>{review.customerName}</strong>

              <p style={{ color: "#b18a50", margin: "8px 0" }}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>

              <p>{review.comment}</p>

              <small>{new Date(review.date).toLocaleDateString("en-IN")}</small>
            </div>
          ))
        )}

        <div style={{ marginTop: "35px", maxWidth: "550px" }}>
          <h3>Write a Review</h3>

          <form onSubmit={handleSubmitReview}>
            <label>Rating</label>

            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              style={{
                display: "block",
                padding: "10px",
                margin: "10px 0 20px",
              }}
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} Star{value > 1 ? "s" : ""}
                </option>
              ))}
            </select>

            <label>Your Review</label>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this fragrance..."
              rows="5"
              required
              style={{
                display: "block",
                width: "100%",
                padding: "12px",
                margin: "10px 0 20px",
                boxSizing: "border-box",
              }}
            />

            <button
              type="submit"
              className="primary-btn"
              style={{
                padding: "12px 25px",
                cursor: "pointer",
              }}
            >
              Submit Review
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
