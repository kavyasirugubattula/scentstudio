import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { products } from "./Shop";
import { useCart } from "../context/CartContext";
import { getProducts } from "../data/productManager";
import { getStock } from "../data/stockManager";
import "../styles/cart.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();

  const [storeProducts, setStoreProducts] = useState(() =>
    getProducts(products),
  );

  const [stock, setStock] = useState(() => getStock());

  useEffect(() => {
    const handleStorageChange = () => {
      setStoreProducts(getProducts(products));
      setStock(getStock());
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const cartProducts = cart
    .map((item) => {
      const product = storeProducts.find(
        (product) => product.id === item.productId,
      );

      return product
        ? {
            ...product,
            quantity: item.quantity,
            availableStock: stock[item.productId] ?? 0,
          }
        : null;
    })
    .filter(Boolean);

  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 99;
  const total = subtotal + shipping;

  const hasStockIssue = cartProducts.some(
    (product) =>
      product.availableStock === 0 || product.quantity > product.availableStock,
  );

  const handleIncrease = (product) => {
    if (product.quantity >= product.availableStock) {
      alert(`Only ${product.availableStock} units are available.`);
      return;
    }

    updateQuantity(product.id, product.quantity + 1);
  };

  return (
    <main className="cart-page">
      <section className="cart-heading">
        <p>YOUR SHOPPING BAG</p>
        <h1>Shopping Cart</h1>
        <span>Review your selected fragrances.</span>
      </section>

      <section className="cart-container">
        {cartProducts.length > 0 ? (
          <div className="cart-layout">
            <div className="cart-items">
              <div className="cart-items-heading">
                <h2>Your Items ({cartProducts.length})</h2>
              </div>

              {cartProducts.map((product) => (
                <div className="cart-item" key={product.id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">
                    <p>{product.brand}</p>
                    <h3>{product.name}</h3>
                    <span>{product.size}</span>

                    <strong>₹{product.price.toLocaleString("en-IN")}</strong>

                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          updateQuantity(product.id, product.quantity - 1)
                        }
                        disabled={product.quantity === 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>

                      <span>{product.quantity}</span>

                      <button
                        onClick={() => handleIncrease(product)}
                        disabled={product.quantity >= product.availableStock}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {product.availableStock === 0 ? (
                      <span style={{ color: "#b33b2e" }}>Out of Stock</span>
                    ) : product.quantity > product.availableStock ? (
                      <span style={{ color: "#b33b2e" }}>
                        Only {product.availableStock} units available. Reduce
                        your quantity to continue.
                      </span>
                    ) : (
                      <span>{product.availableStock} units available</span>
                    )}
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      ₹
                      {(product.price * product.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </strong>

                    <button
                      className="remove-cart-btn"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}

              <Link to="/shop" className="continue-shopping">
                Continue Shopping
              </Link>
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>

              <p className="shipping-note">
                {subtotal >= 3000
                  ? "You've unlocked free shipping!"
                  : `Add ₹${(3000 - subtotal).toLocaleString("en-IN")} more for free shipping.`}
              </p>

              <div className="summary-total">
                <strong>Total</strong>
                <strong>₹{total.toLocaleString("en-IN")}</strong>
              </div>

              {hasStockIssue ? (
                <p style={{ color: "#b33b2e", fontSize: "13px" }}>
                  Please update your cart quantities before checkout.
                </p>
              ) : (
                <Link to="/checkout" className="checkout-btn">
                  Proceed to Checkout
                </Link>
              )}

              <p className="secure-note">Secure checkout · Demo store</p>
            </aside>
          </div>
        ) : (
          <div className="empty-cart">
            <ShoppingBag size={48} />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any fragrances yet.</p>
            <Link to="/shop" className="checkout-btn">
              Explore Fragrances
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
