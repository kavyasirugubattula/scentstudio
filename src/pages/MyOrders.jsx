import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";
import "../styles/my-orders.css";

function MyOrders() {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("scentstudio-orders") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleStorageChange = () => {
      try {
        setOrders(
          JSON.parse(localStorage.getItem("scentstudio-orders") || "[]"),
        );
      } catch {
        setOrders([]);
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const getPaymentStatus = (order) => {
    if (order.paymentStatus) {
      return order.paymentStatus;
    }

    const paymentMethod = order.customer?.payment || "";

    return paymentMethod.toLowerCase().includes("cash")
      ? "Pending"
      : "Not Verified";
  };

  return (
    <main className="orders-page">
      <section className="orders-heading">
        <p>YOUR ACCOUNT</p>
        <h1>My Orders</h1>
        <span>Keep track of your fragrance purchases.</span>
      </section>

      <section className="orders-container">
        {orders.length > 0 ? (
          <>
            <div className="orders-title">
              <h2>Order History</h2>
              <span>{orders.length} orders</span>
            </div>

            {orders.map((order) => (
              <div className="order-card" key={order.orderNumber}>
                <div className="order-card-header">
                  <div>
                    <p>ORDER NUMBER</p>
                    <strong>{order.orderNumber}</strong>
                  </div>

                  <div>
                    <p>ORDER DATE</p>
                    <strong>{order.date}</strong>
                  </div>

                  <span className="order-status">{order.status}</span>
                </div>

                <div className="order-products">
                  {order.items.map((product, index) => (
                    <div
                      className="order-product"
                      key={`${product.id}-${index}`}
                    >
                      <img src={product.image} alt={product.name} />

                      <div className="order-product-info">
                        <h3>{product.name}</h3>
                        <p>{product.brand}</p>

                        <span>
                          {product.size} · Quantity: {product.quantity}
                        </span>
                      </div>

                      <strong>
                        ₹
                        {(product.price * product.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <div>
                    <p>Payment Method</p>
                    <strong>
                      {order.customer?.payment || "Not Available"}
                    </strong>
                  </div>

                  <div>
                    <p>Payment Status</p>
                    <strong
                      style={{
                        color:
                          getPaymentStatus(order) === "Paid"
                            ? "#47815b"
                            : "#c58b32",
                      }}
                    >
                      {getPaymentStatus(order)}
                    </strong>
                  </div>

                  <div>
                    <p>Total Amount</p>
                    <strong>
                      ₹{Number(order.total || 0).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className="no-orders">
            <Package size={55} />
            <h2>No Orders Yet</h2>

            <p>
              You haven't placed any orders yet. Discover your favourite
              fragrance!
            </p>

            <Link to="/shop" className="orders-shop-btn">
              <ShoppingBag size={17} />
              Explore Fragrances
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default MyOrders;
