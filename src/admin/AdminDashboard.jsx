import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  Users,
  Store,
  Boxes,
  AlertTriangle,
  XCircle,
} from "lucide-react";

import { products as originalProducts } from "../pages/Shop";
import { getProducts } from "../data/productManager";
import { getStock } from "../data/stockManager";

function AdminDashboard() {
  const navigate = useNavigate();

  const [counts, setCounts] = useState({
    products: 0,
    orders: 0,
    customers: 0,
    inventory: 0,
    lowStock: 0,
    outOfStock: 0,
  });

  const loadDashboardData = () => {
    const savedProducts = getProducts(originalProducts);
    const stock = getStock();

    let orders = [];
    let customers = [];

    try {
      orders = JSON.parse(localStorage.getItem("scentstudio-orders") || "[]");
      customers = JSON.parse(localStorage.getItem("scentstudioUsers") || "[]");
    } catch {
      orders = [];
      customers = [];
    }

    let totalStock = 0;
    let lowStock = 0;
    let outOfStock = 0;

    savedProducts.forEach((product) => {
      const quantity = Number(stock[product.id] ?? 0);

      totalStock += quantity;

      if (quantity === 0) {
        outOfStock++;
      } else if (quantity <= 10) {
        lowStock++;
      }
    });

    setCounts({
      products: savedProducts.length,
      orders: Array.isArray(orders) ? orders.length : 0,
      customers: Array.isArray(customers) ? customers.length : 0,
      inventory: totalStock,
      lowStock,
      outOfStock,
    });
  };

  useEffect(() => {
    loadDashboardData();

    window.addEventListener("storage", loadDashboardData);

    return () => {
      window.removeEventListener("storage", loadDashboardData);
    };
  }, []);

  const cards = [
    { title: "Total Products", value: counts.products, icon: Package },
    { title: "Total Orders", value: counts.orders, icon: ShoppingBag },
    { title: "Total Customers", value: counts.customers, icon: Users },
    { title: "Total Stock Quantity", value: counts.inventory, icon: Boxes },
  ];

  return (
    <div style={styles.container}>
      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <p style={styles.overline}>STORE MANAGEMENT</p>
            <h1 style={styles.heading}>Dashboard</h1>
          </div>

          <div style={styles.adminInfo}>
            <Store size={18} />
            <span>Administrator</span>
          </div>
        </header>

        <section style={styles.welcome}>
          <p style={styles.welcomeSmall}>WELCOME TO SCENTSTUDIO</p>
          <h2>Manage Your Fragrance Store</h2>
          <p>
            Monitor your products, orders, customers, reviews and inventory from
            one place.
          </p>
        </section>

        <section style={styles.cards}>
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div style={styles.card} key={card.title}>
                <Icon size={23} />
                <p style={styles.cardLabel}>{card.title}</p>
                <h2>{card.value}</h2>
              </div>
            );
          })}
        </section>

        <section style={styles.stockSection}>
          <h3>Inventory Alerts</h3>

          <div style={styles.alertCards}>
            <div style={styles.alertCard}>
              <AlertTriangle size={25} color="#b47b29" />
              <div>
                <p style={styles.alertLabel}>Low Stock Products</p>
                <h2>{counts.lowStock}</h2>
                <span>Products with 1–10 units remaining</span>
              </div>
            </div>

            <div style={styles.alertCard}>
              <XCircle size={25} color="#b84b42" />
              <div>
                <p style={styles.alertLabel}>Out of Stock</p>
                <h2>{counts.outOfStock}</h2>
                <span>Products that need restocking</span>
              </div>
            </div>
          </div>

          <button
            style={styles.stockButton}
            onClick={() => navigate("/admin/stock")}
          >
            Manage Inventory
          </button>
        </section>

        <section style={styles.bottomSection}>
          <h3>Store Overview</h3>
          <p>
            Select a section from the navigation bar to manage your ScentStudio
            store.
          </p>
        </section>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f7f4ef",
    color: "#49392d",
    fontFamily: "Arial, sans-serif",
  },
  main: {
    maxWidth: "1450px",
    margin: "0 auto",
    padding: "35px 45px",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },
  overline: {
    color: "#9b8065",
    fontSize: "10px",
    letterSpacing: "2px",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "500",
    margin: "8px 0 0",
  },
  adminInfo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "13px",
    background: "#fff",
    padding: "12px 16px",
    border: "1px solid #e9e0d5",
  },
  welcome: {
    background: "#e9dfd2",
    padding: "35px",
    marginBottom: "28px",
  },
  welcomeSmall: {
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#8c7158",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "18px",
  },
  card: {
    background: "#fff",
    border: "1px solid #e9e0d5",
    padding: "25px",
  },
  cardLabel: {
    color: "#8b7b6b",
    fontSize: "13px",
    marginTop: "18px",
  },
  stockSection: {
    background: "#fff",
    border: "1px solid #e9e0d5",
    padding: "25px",
    marginTop: "28px",
  },
  alertCards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginTop: "20px",
  },
  alertCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: "15px",
    padding: "20px",
    background: "#f9f6f1",
    border: "1px solid #eee5da",
  },
  alertLabel: {
    fontSize: "13px",
    color: "#8b7b6b",
    margin: "0 0 8px",
  },
  stockButton: {
    marginTop: "22px",
    padding: "12px 20px",
    background: "#49392d",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  bottomSection: {
    background: "#fff",
    border: "1px solid #e9e0d5",
    padding: "25px",
    marginTop: "28px",
  },
};

export default AdminDashboard;
