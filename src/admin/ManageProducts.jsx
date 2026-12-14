import { useEffect, useState } from "react";
import { products as originalProducts } from "../pages/Shop";
import { getStock, setProductStock } from "../data/stockManager";
import { Plus, Pencil, Trash2, X, Package } from "lucide-react";

const PRODUCTS_KEY = "scentstudio-products";

function ManageProducts() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_KEY);
      return saved ? JSON.parse(saved) : originalProducts;
    } catch {
      return originalProducts;
    }
  });

  const [stock, setStock] = useState(() => getStock());
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const emptyForm = {
    name: "",
    brand: "",
    category: "Floral",
    price: "",
    image: "",
    description: "",
    quantity: "20",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditId(product.id);

    setForm({
      name: product.name || "",
      brand: product.brand || "",
      category: product.category || "Floral",
      price: product.price || "",
      image: product.image || "",
      description: product.description || "",
      quantity: stock[product.id] ?? 0,
    });

    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const price = Number(form.price);
    const quantity = Number(form.quantity);

    if (
      !form.name.trim() ||
      !form.brand.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      alert("Please enter valid product details and stock quantity.");
      return;
    }

    if (editId !== null) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editId
            ? {
                ...product,
                name: form.name.trim(),
                brand: form.brand.trim(),
                category: form.category,
                price,
                image: form.image.trim(),
                description: form.description.trim(),
              }
            : product,
        ),
      );

      setProductStock(editId, quantity);
    } else {
      const newId =
        Math.max(0, ...products.map((product) => Number(product.id))) + 1;

      const newProduct = {
        id: newId,
        name: form.name.trim(),
        brand: form.brand.trim(),
        category: form.category,
        price,
        image: form.image.trim(),
        description: form.description.trim(),
        topNotes: [],
        heartNotes: [],
        baseNotes: [],
        rating: 0,
        reviews: 0,
        size: "100ml",
        labels: [],
        oldPrice: price,
      };

      setProducts((previous) => [...previous, newProduct]);
      setProductStock(newId, quantity);
    }

    setStock(getStock());
    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    setProducts((previous) =>
      previous.filter((product) => product.id !== productId),
    );

    setProductStock(productId, 0);
    setStock(getStock());
  };

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.brand} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div style={styles.page}>
      <main style={styles.content}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Manage Products</h1>
            <p style={styles.subtitle}>
              Add, edit, delete and manage your fragrance collection.
            </p>
          </div>

          <button style={styles.addButton} onClick={openAddForm}>
            <Plus size={18} />
            Add Product
          </button>
        </header>

        <div style={styles.toolbar}>
          <input
            style={styles.search}
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span style={styles.count}>{products.length} Products</span>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Product</th>
                <th style={styles.th}>Brand</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Price</th>
                <th style={styles.th}>Stock</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const quantity = stock[product.id] ?? 0;

                return (
                  <tr key={product.id}>
                    <td style={styles.td}>
                      <div style={styles.productCell}>
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            style={styles.image}
                          />
                        ) : (
                          <div style={styles.imagePlaceholder}>
                            <Package size={20} />
                          </div>
                        )}

                        <strong>{product.name}</strong>
                      </div>
                    </td>

                    <td style={styles.td}>{product.brand}</td>
                    <td style={styles.td}>{product.category}</td>
                    <td style={styles.td}>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.stock,
                          color:
                            quantity === 0
                              ? "#b0443c"
                              : quantity <= 10
                                ? "#b77932"
                                : "#527b54",
                        }}
                      >
                        {quantity}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <div style={styles.actions}>
                        <button
                          style={styles.editButton}
                          onClick={() => openEditForm(product)}
                          title="Edit product"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          style={styles.deleteButton}
                          onClick={() => handleDelete(product.id)}
                          title="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="6" style={styles.empty}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showForm && (
          <div style={styles.overlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h2>{editId !== null ? "Edit Product" : "Add Product"}</h2>

                <button
                  style={styles.closeButton}
                  onClick={() => setShowForm(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label style={styles.label}>Product Name</label>
                <input
                  style={styles.input}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />

                <label style={styles.label}>Brand</label>
                <input
                  style={styles.input}
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  placeholder="Enter brand name"
                  required
                />

                <label style={styles.label}>Category</label>
                <select
                  style={styles.input}
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option>Floral</option>
                  <option>Woody</option>
                  <option>Fresh</option>
                  <option>Oriental</option>
                </select>

                <label style={styles.label}>Price (₹)</label>
                <input
                  style={styles.input}
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="1"
                  required
                />

                <label style={styles.label}>Image URL</label>
                <input
                  style={styles.input}
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="Paste product image URL"
                />

                <label style={styles.label}>Description</label>
                <textarea
                  style={styles.textarea}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter product description"
                />

                <label style={styles.label}>Available Stock</label>
                <input
                  style={styles.input}
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  min="0"
                  step="1"
                  required
                />

                <button type="submit" style={styles.saveButton}>
                  {editId !== null ? "Save Changes" : "Add Product"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f7f4ef",
    color: "#49392d",
    fontFamily: "Arial, sans-serif",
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
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "30px",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "500",
    margin: "0 0 8px",
  },
  subtitle: {
    color: "#8b7b6b",
    fontSize: "13px",
  },
  addButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#604832",
    color: "#fff",
    border: "none",
    padding: "13px 20px",
    cursor: "pointer",
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  },
  search: {
    width: "300px",
    maxWidth: "100%",
    padding: "12px",
    border: "1px solid #ded3c5",
    outline: "none",
    background: "#fff",
    boxSizing: "border-box",
  },
  count: {
    color: "#8b7b6b",
    fontSize: "13px",
  },
  tableWrapper: {
    overflowX: "auto",
    background: "#fff",
    border: "1px solid #e9e0d5",
  },
  table: {
    width: "100%",
    minWidth: "750px",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  th: {
    padding: "17px 15px",
    background: "#eee5d9",
    fontSize: "12px",
    fontWeight: "600",
  },
  td: {
    padding: "15px",
    borderBottom: "1px solid #eee8df",
    fontSize: "13px",
  },
  productCell: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  image: {
    width: "45px",
    height: "50px",
    objectFit: "cover",
    background: "#eee5d9",
  },
  imagePlaceholder: {
    width: "45px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#eee5d9",
  },
  stock: {
    fontWeight: "600",
  },
  actions: {
    display: "flex",
    gap: "10px",
  },
  editButton: {
    border: "none",
    background: "#eee5d9",
    color: "#604832",
    padding: "9px",
    cursor: "pointer",
  },
  deleteButton: {
    border: "none",
    background: "#f8e8e5",
    color: "#b0443c",
    padding: "9px",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    padding: "35px",
    color: "#8b7b6b",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(35, 25, 18, 0.55)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    zIndex: 1000,
  },
  modal: {
    width: "100%",
    maxWidth: "500px",
    maxHeight: "90vh",
    overflowY: "auto",
    background: "#fffdf9",
    padding: "28px",
    boxSizing: "border-box",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  closeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
  label: {
    display: "block",
    fontSize: "13px",
    marginBottom: "7px",
    marginTop: "15px",
  },
  input: {
    width: "100%",
    padding: "11px",
    border: "1px solid #ded3c5",
    background: "#fff",
    outline: "none",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "75px",
    padding: "11px",
    border: "1px solid #ded3c5",
    resize: "vertical",
    boxSizing: "border-box",
  },
  saveButton: {
    width: "100%",
    padding: "14px",
    marginTop: "24px",
    border: "none",
    background: "#604832",
    color: "#fff",
    cursor: "pointer",
  },
};

export default ManageProducts;
