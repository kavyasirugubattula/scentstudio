import { useEffect, useState } from "react";
import { Package, Search, Save } from "lucide-react";
import { products } from "../pages/Shop";
import { getProducts } from "../data/productManager";
import { getStock, setProductStock } from "../data/stockManager";

function ManageStock() {
  const [storeProducts, setStoreProducts] = useState(() =>
    getProducts(products),
  );

  const [stock, setStock] = useState({});
  const [quantities, setQuantities] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    const currentStock = getStock();

    setStock(currentStock);
    setQuantities(currentStock);

    const handleStorageChange = () => {
      const updatedProducts = getProducts(products);
      const updatedStock = getStock();

      setStoreProducts(updatedProducts);
      setStock(updatedStock);
      setQuantities(updatedStock);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleQuantityChange = (productId, value) => {
    setQuantities((previous) => ({
      ...previous,
      [productId]: value,
    }));
  };

  const handleSave = (productId) => {
    const quantity = Number(quantities[productId]);

    if (
      quantities[productId] === "" ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      alert("Please enter a valid stock quantity.");
      return;
    }

    const success = setProductStock(productId, quantity);

    if (success) {
      const updatedStock = {
        ...stock,
        [productId]: quantity,
      };

      setStock(updatedStock);

      setQuantities((previous) => ({
        ...previous,
        [productId]: quantity,
      }));

      alert("Stock updated successfully.");
    }
  };

  const filteredProducts = storeProducts.filter((product) =>
    `${product.name} ${product.brand}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const lowStockCount = storeProducts.filter(
    (product) => stock[product.id] > 0 && stock[product.id] <= 10,
  ).length;

  const outOfStockCount = storeProducts.filter(
    (product) => (stock[product.id] ?? 0) === 0,
  ).length;

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f8f5f0",
      fontFamily: "Arial, sans-serif",
      color: "#3d3028",
    },
    content: {
      padding: "35px",
      maxWidth: "1450px",
      margin: "0 auto",
      boxSizing: "border-box",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "30px",
    },
    cards: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "18px",
      marginBottom: "25px",
    },
    card: {
      background: "#fff",
      padding: "22px",
      borderRadius: "8px",
      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
    },
    search: {
      width: "100%",
      maxWidth: "350px",
      padding: "12px",
      border: "1px solid #d8cfc5",
      borderRadius: "5px",
      marginBottom: "22px",
      boxSizing: "border-box",
    },
    tableWrapper: {
      overflowX: "auto",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "700px",
    },
    th: {
      textAlign: "left",
      padding: "15px",
      background: "#f3eee8",
      fontSize: "12px",
      color: "#725b4b",
    },
    td: {
      padding: "15px",
      borderBottom: "1px solid #eee8e1",
      fontSize: "14px",
    },
    input: {
      width: "90px",
      padding: "9px",
      border: "1px solid #d8cfc5",
      borderRadius: "4px",
    },
    saveButton: {
      background: "#5b4032",
      color: "#fff",
      border: "none",
      padding: "9px 13px",
      borderRadius: "4px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
  };

  return (
    <div style={styles.page}>
      <main style={styles.content}>
        <div style={styles.header}>
          <div>
            <h1 style={{ fontSize: "30px", margin: "0 0 8px" }}>
              Manage Stock
            </h1>

            <p style={{ color: "#8a786a", margin: 0 }}>
              Monitor and update your perfume inventory.
            </p>
          </div>
        </div>

        <div style={styles.cards}>
          <div style={styles.card}>
            <Package color="#89664f" size={23} />
            <h2>{storeProducts.length}</h2>
            <p>Total Products</p>
          </div>

          <div style={styles.card}>
            <h2 style={{ color: "#c58b32" }}>{lowStockCount}</h2>
            <p>Low Stock Products</p>
          </div>

          <div style={styles.card}>
            <h2 style={{ color: "#b33b2e" }}>{outOfStockCount}</h2>
            <p>Out of Stock Products</p>
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={{ marginTop: 0 }}>Product Inventory</h3>

          <div style={{ position: "relative" }}>
            <Search
              size={18}
              color="#927d6d"
              style={{
                position: "absolute",
                left: "12px",
                top: "13px",
              }}
            />

            <input
              style={{ ...styles.search, paddingLeft: "40px" }}
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>PRODUCT</th>
                  <th style={styles.th}>BRAND</th>
                  <th style={styles.th}>AVAILABLE STOCK</th>
                  <th style={styles.th}>STATUS</th>
                  <th style={styles.th}>UPDATE</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    const quantity = stock[product.id] ?? 0;

                    return (
                      <tr key={product.id}>
                        <td style={styles.td}>{product.name}</td>
                        <td style={styles.td}>{product.brand}</td>

                        <td style={styles.td}>{quantity} units</td>

                        <td style={styles.td}>
                          {quantity === 0 ? (
                            <span style={{ color: "#b33b2e" }}>
                              Out of Stock
                            </span>
                          ) : quantity <= 10 ? (
                            <span style={{ color: "#c58b32" }}>Low Stock</span>
                          ) : (
                            <span style={{ color: "#47815b" }}>In Stock</span>
                          )}
                        </td>

                        <td style={styles.td}>
                          <div
                            style={{
                              display: "flex",
                              gap: "8px",
                              alignItems: "center",
                            }}
                          >
                            <input
                              type="number"
                              min="0"
                              style={styles.input}
                              value={quantities[product.id] ?? ""}
                              onChange={(e) =>
                                handleQuantityChange(product.id, e.target.value)
                              }
                            />

                            <button
                              style={styles.saveButton}
                              onClick={() => handleSave(product.id)}
                            >
                              <Save size={15} />
                              Save
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td style={styles.td} colSpan="5">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ManageStock;
