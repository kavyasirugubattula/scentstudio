import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { products } from "./Shop";
import { useCart } from "../context/CartContext";
import { getProducts } from "../data/productManager";
import { getStock, setProductStock } from "../data/stockManager";
import "../styles/checkout.css";

function Checkout() {
  const { cart, clearCart } = useCart();

  const [storeProducts] = useState(() => getProducts(products));

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [paymentStage, setPaymentStage] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "Cash on Delivery",
  });

  const cartProducts = cart
    .map((item) => {
      const product = storeProducts.find(
        (product) => product.id === item.productId,
      );

      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 99;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "payment") {
      setPaymentStage(false);
      setPaymentMessage("");
    }
  };

  const checkStock = () => {
    const currentStock = getStock();

    for (const product of cartProducts) {
      const available = currentStock[product.id] ?? 0;

      if (available < product.quantity) {
        alert(
          `${product.name}: Only ${available} units are available. Please update your cart.`,
        );
        return null;
      }
    }

    return currentStock;
  };

  const placeOrder = (paymentStatus) => {
    const currentStock = checkStock();

    if (!currentStock) return;

    const newOrderNumber = `SS${Date.now().toString().slice(-8)}`;

    const newOrder = {
      orderNumber: newOrderNumber,
      customer,
      items: cartProducts,
      subtotal,
      shipping,
      total,
      status: "Order Placed",
      paymentStatus,
      date: new Date().toLocaleDateString("en-IN"),
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem("scentstudio-orders") || "[]",
      );

      if (!Array.isArray(previousOrders)) {
        throw new Error("Invalid order data");
      }

      // Reduce stock only after the order is confirmed.
      for (const product of cartProducts) {
        const remainingStock = currentStock[product.id] - product.quantity;

        const updated = setProductStock(product.id, remainingStock);

        if (!updated) {
          throw new Error("Could not update product stock.");
        }
      }

      localStorage.setItem(
        "scentstudio-orders",
        JSON.stringify([newOrder, ...previousOrders]),
      );

      setOrderNumber(newOrderNumber);
      setOrderPlaced(true);
      clearCart();
    } catch (error) {
      alert(
        "Unable to place your order. Please try again. Your stock may need to be checked.",
      );
      console.error(error);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartProducts.length === 0) return;

    if (!checkStock()) return;

    if (customer.payment === "Cash on Delivery") {
      placeOrder("Pending");
    } else {
      setPaymentStage(true);
      setPaymentMessage("");
    }
  };

  const handlePayment = (result) => {
    if (result === "failed") {
      setPaymentMessage(
        "Payment failed! Your order was not placed. Your cart and stock are unchanged. You can try again.",
      );
      return;
    }

    placeOrder("Paid");
  };

  if (orderPlaced) {
    return (
      <main className="checkout-success">
        <div className="success-content">
          <CheckCircle2 size={65} />

          <p className="success-eyebrow">THANK YOU FOR SHOPPING WITH US</p>

          <h1>Your Order Is Confirmed!</h1>

          <p>Your fragrance order has been placed successfully.</p>

          <div className="order-number">
            <span>ORDER NUMBER</span>
            <strong>{orderNumber}</strong>
          </div>

          <p className="success-demo-note">
            {customer.payment === "Cash on Delivery"
              ? "Your order is confirmed. Payment is pending and can be made when your order arrives."
              : "Demo payment successful! No real money was charged."}
          </p>

          <Link to="/shop" className="checkout-submit">
            Continue Shopping
          </Link>

          <Link
            to="/my-orders"
            className="checkout-submit"
            style={{ marginTop: "12px" }}
          >
            View My Orders
          </Link>
        </div>
      </main>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <main className="checkout-empty">
        <ShoppingBag size={48} />
        <h1>Your cart is empty</h1>
        <p>Add some fragrances before proceeding to checkout.</p>

        <Link to="/shop" className="checkout-submit">
          Explore Fragrances
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="checkout-heading">
        <p>ALMOST YOURS</p>
        <h1>Checkout</h1>
        <span>Complete your details to place your order.</span>
      </section>

      <section className="checkout-container">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <div className="checkout-section">
            <h2>01. Contact Information</h2>

            <div className="checkout-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={customer.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-two-columns">
              <div className="checkout-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={customer.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  value={customer.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="checkout-section">
            <h2>02. Delivery Address</h2>

            <div className="checkout-field">
              <label htmlFor="address">Street Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="House number, street, area"
                rows="3"
                value={customer.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-two-columns">
              <div className="checkout-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  placeholder="City"
                  value={customer.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  type="text"
                  name="state"
                  placeholder="State"
                  value={customer.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="checkout-field">
              <label htmlFor="pincode">PIN Code</label>
              <input
                id="pincode"
                type="text"
                name="pincode"
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                maxLength="6"
                value={customer.pincode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="checkout-section">
            <h2>03. Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={customer.payment === "Cash on Delivery"}
                onChange={handleChange}
              />

              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives.</small>
              </span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="UPI (Demo)"
                checked={customer.payment === "UPI (Demo)"}
                onChange={handleChange}
              />

              <span>
                <strong>UPI Payment</strong>
                <small>Simulated UPI payment. No real payment.</small>
              </span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Card (Demo)"
                checked={customer.payment === "Card (Demo)"}
                onChange={handleChange}
              />

              <span>
                <strong>Credit / Debit Card</strong>
                <small>Simulated card payment. No real payment.</small>
              </span>
            </label>
          </div>

          {!paymentStage ? (
            <button type="submit" className="checkout-submit">
              {customer.payment === "Cash on Delivery"
                ? `Place Order · ₹${total.toLocaleString("en-IN")}`
                : "Continue to Demo Payment"}
            </button>
          ) : (
            <div
              style={{
                background: "#f8f5f0",
                border: "1px solid #dfd2c5",
                borderRadius: "8px",
                padding: "20px",
                marginTop: "20px",
              }}
            >
              <h3 style={{ marginTop: 0 }}>
                Demo {customer.payment === "UPI (Demo)" ? "UPI" : "Card"}{" "}
                Payment
              </h3>

              <p>
                Amount to pay: <strong>₹{total.toLocaleString("en-IN")}</strong>
              </p>

              <p style={{ fontSize: "13px", color: "#8a786a" }}>
                Choose an outcome to simulate the payment. This does not connect
                to a real payment gateway.
              </p>

              {paymentMessage && (
                <p style={{ color: "#b33b2e", fontSize: "14px" }}>
                  {paymentMessage}
                </p>
              )}

              <button
                type="button"
                className="checkout-submit"
                onClick={() => handlePayment("success")}
              >
                Simulate Successful Payment
              </button>

              <button
                type="button"
                className="checkout-submit"
                style={{
                  marginTop: "10px",
                  background: "#8d3932",
                }}
                onClick={() => handlePayment("failed")}
              >
                Simulate Failed Payment
              </button>

              <button
                type="button"
                onClick={() => {
                  setPaymentStage(false);
                  setPaymentMessage("");
                }}
                style={{
                  marginTop: "12px",
                  padding: "10px",
                  background: "transparent",
                  border: "none",
                  color: "#5b4032",
                  cursor: "pointer",
                }}
              >
                Change Payment Method
              </button>
            </div>
          )}

          <p className="checkout-disclaimer">
            Demo checkout only. This website does not collect or process actual
            payments.
          </p>
        </form>

        <aside className="checkout-summary">
          <h2>Your Order</h2>

          {cartProducts.map((product) => (
            <div className="checkout-product" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div>
                <h3>{product.name}</h3>
                <p>
                  {product.size} · Qty: {product.quantity}
                </p>

                <strong>
                  ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          ))}

          <div className="checkout-price-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="checkout-price-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
          </div>

          <div className="checkout-total">
            <strong>Total</strong>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>

          <p className="checkout-shipping-note">
            {shipping === 0
              ? "Your order qualifies for free shipping."
              : "Free shipping on orders of ₹3,000 or more."}
          </p>

          <Link to="/cart" className="back-to-cart">
            Edit Cart
          </Link>
        </aside>
      </section>
    </main>
  );
}

export default Checkout;
