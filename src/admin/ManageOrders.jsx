import { useEffect, useState } from "react";
import { Package, Eye, X } from "lucide-react";

const ORDERS_KEY = "scentstudio-orders";

function ManageOrders() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const updateOrderStatus = (orderNumber, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.orderNumber === orderNumber
        ? { ...order, status: newStatus }
        : order,
    );

    setOrders(updatedOrders);

    if (selectedOrder?.orderNumber === orderNumber) {
      setSelectedOrder((previous) => ({
        ...previous,
        status: newStatus,
      }));
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Delivered") {
      return { background: "#e4f1e5", color: "#427849" };
    }

    if (status === "Cancelled") {
      return { background: "#f8e5e2", color: "#b0443c" };
    }

    if (status === "Shipped") {
      return { background: "#e5edf7", color: "#456b98" };
    }

    if (status === "Processing") {
      return { background: "#f8efdc", color: "#9a7130" };
    }

    return { background: "#eee5d9", color: "#725c47" };
  };

  const getPaymentStatus = (order) => {
    if (order.paymentStatus) {
      return order.paymentStatus;
    }

    const paymentMethod = order.customer?.payment || "";

    if (paymentMethod.toLowerCase().includes("cash")) {
      return "Pending";
    }

    return "Not Verified";
  };

  const getPaymentStyle = (status) => {
    if (status === "Paid") {
      return {
        background: "#e4f1e5",
        color: "#427849",
      };
    }

    if (status === "Failed") {
      return {
        background: "#f8e5e2",
        color: "#b0443c",
      };
    }

    return {
      background: "#f8efdc",
      color: "#9a7130",
    };
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN");
  };

  return (
    <div style={styles.page}>
      <main style={styles.content}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Manage Orders</h1>

            <p style={styles.subtitle}>
              View customer orders and manage delivery status.
            </p>
          </div>

          <div style={styles.orderCount}>
            <Package size={19} />
            {orders.length} Orders
          </div>
        </header>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Order ID</th>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Payment</th>
                <th style={styles.th}>Order Status</th>
                <th style={styles.th}>Details</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.orderNumber}>
                  <td style={styles.td}>
                    <strong>{order.orderNumber}</strong>
                  </td>

                  <td style={styles.td}>
                    {order.customer?.fullName || "Customer"}

                    <div style={styles.smallText}>
                      {order.customer?.email || ""}
                    </div>
                  </td>

                  <td style={styles.td}>{formatDate(order.date)}</td>

                  <td style={styles.td}>
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </td>

                  <td style={styles.td}>
                    <div>{order.customer?.payment || "Not specified"}</div>

                    <span
                      style={{
                        ...styles.paymentBadge,
                        ...getPaymentStyle(getPaymentStatus(order)),
                      }}
                    >
                      {getPaymentStatus(order)}
                    </span>
                  </td>

                  <td style={styles.td}>
                    <select
                      style={{
                        ...styles.statusSelect,
                        ...getStatusStyle(order.status),
                      }}
                      value={order.status || "Order Placed"}
                      onChange={(e) =>
                        updateOrderStatus(order.orderNumber, e.target.value)
                      }
                    >
                      <option>Order Placed</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>

                  <td style={styles.td}>
                    <button
                      style={styles.viewButton}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="7" style={styles.empty}>
                    No orders have been placed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {selectedOrder && (
          <div style={styles.overlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <div>
                  <p style={styles.modalLabel}>ORDER DETAILS</p>
                  <h2>{selectedOrder.orderNumber}</h2>
                </div>

                <button
                  style={styles.closeButton}
                  onClick={() => setSelectedOrder(null)}
                >
                  <X size={21} />
                </button>
              </div>

              <h3 style={styles.sectionHeading}>Customer Details</h3>

              <p>
                <strong>Name:</strong>{" "}
                {selectedOrder.customer?.fullName || "Not available"}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {selectedOrder.customer?.email || "Not available"}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {selectedOrder.customer?.phone || "Not available"}
              </p>

              <p>
                <strong>Address:</strong>{" "}
                {[
                  selectedOrder.customer?.address,
                  selectedOrder.customer?.city,
                  selectedOrder.customer?.state,
                  selectedOrder.customer?.pincode,
                ]
                  .filter(Boolean)
                  .join(", ") || "Not available"}
              </p>

              <h3 style={styles.sectionHeading}>Ordered Products</h3>

              {selectedOrder.items?.map((item, index) => (
                <div key={index} style={styles.itemRow}>
                  <span>
                    {item.name || item.product?.name || "Product"} ×{" "}
                    {item.quantity || 1}
                  </span>

                  <strong>
                    ₹
                    {(
                      Number(item.price || item.product?.price || 0) *
                      Number(item.quantity || 1)
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}

              <div style={styles.totalRow}>
                <span>Order Total</span>

                <strong>
                  ₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}
                </strong>
              </div>

              <h3 style={styles.sectionHeading}>Payment Information</h3>

              <p style={styles.paymentInfo}>
                <strong>Payment Method:</strong>{" "}
                {selectedOrder.customer?.payment || "Not specified"}
              </p>

              <p style={styles.paymentInfo}>
                <strong>Payment Status:</strong>{" "}
                <span
                  style={{
                    ...getPaymentStyle(getPaymentStatus(selectedOrder)),
                    padding: "4px 9px",
                    borderRadius: "4px",
                  }}
                >
                  {getPaymentStatus(selectedOrder)}
                </span>
              </p>

              <h3 style={styles.sectionHeading}>Delivery Status</h3>

              <select
                style={{
                  ...styles.statusSelect,
                  ...getStatusStyle(selectedOrder.status),
                  padding: "10px",
                }}
                value={selectedOrder.status || "Order Placed"}
                onChange={(e) =>
                  updateOrderStatus(selectedOrder.orderNumber, e.target.value)
                }
              >
                <option>Order Placed</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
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
    flexWrap: "wrap",
    gap: "20px",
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
  orderCount: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#fff",
    border: "1px solid #e9e0d5",
    padding: "13px 18px",
    fontSize: "13px",
  },
  tableWrapper: {
    overflowX: "auto",
    background: "#fff",
    border: "1px solid #e9e0d5",
  },
  table: {
    width: "100%",
    minWidth: "950px",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  th: {
    padding: "17px 15px",
    background: "#eee5d9",
    fontSize: "12px",
  },
  td: {
    padding: "15px",
    borderBottom: "1px solid #eee8df",
    fontSize: "13px",
    verticalAlign: "middle",
  },
  smallText: {
    fontSize: "11px",
    color: "#928477",
    marginTop: "5px",
  },
  paymentBadge: {
    display: "inline-block",
    fontSize: "11px",
    marginTop: "6px",
    padding: "4px 8px",
    borderRadius: "4px",
    fontWeight: "600",
  },
  statusSelect: {
    padding: "8px",
    border: "none",
    outline: "none",
    fontSize: "12px",
    cursor: "pointer",
  },
  viewButton: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 12px",
    border: "1px solid #ded3c5",
    background: "#fff",
    color: "#604832",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    padding: "40px",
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
    maxWidth: "550px",
    maxHeight: "85vh",
    overflowY: "auto",
    background: "#fffdf9",
    padding: "28px",
    boxSizing: "border-box",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },
  modalLabel: {
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#9b8065",
  },
  closeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
  sectionHeading: {
    fontSize: "15px",
    borderBottom: "1px solid #e9e0d5",
    paddingBottom: "10px",
    marginTop: "25px",
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    padding: "12px 0",
    borderBottom: "1px solid #eee8df",
    fontSize: "13px",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "18px 0",
    marginTop: "10px",
    borderTop: "1px solid #ded3c5",
  },
  paymentInfo: {
    fontSize: "13px",
    color: "#725c47",
  },
};

export default ManageOrders;
