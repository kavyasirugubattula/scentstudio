import { useEffect, useState } from "react";
import { Star, Trash2, MessageSquare } from "lucide-react";
import { getReviews, deleteReview } from "../data/reviewManager";

function ManageReviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setReviews(getReviews());
  }, []);

  const handleDelete = (reviewId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmDelete) return;

    const updatedReviews = deleteReview(reviewId);
    setReviews(updatedReviews);
  };

  const filteredReviews = reviews.filter((review) =>
    `${review.productName || ""} ${review.customerName || ""} ${review.comment || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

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
    card: {
      background: "#fff",
      padding: "25px",
      borderRadius: "8px",
      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
    },
    search: {
      width: "100%",
      maxWidth: "400px",
      padding: "12px",
      border: "1px solid #d8cfc5",
      borderRadius: "5px",
      marginBottom: "25px",
      boxSizing: "border-box",
    },
    review: {
      borderBottom: "1px solid #eee8e1",
      padding: "22px 0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "20px",
    },
    deleteButton: {
      background: "#fff0ed",
      color: "#b33b2e",
      border: "none",
      padding: "10px",
      cursor: "pointer",
      borderRadius: "5px",
    },
  };

  return (
    <div style={styles.page}>
      <main style={styles.content}>
        <div style={styles.header}>
          <div>
            <h1 style={{ fontSize: "30px", margin: "0 0 8px" }}>
              Manage Reviews
            </h1>

            <p style={{ color: "#8a786a", margin: 0 }}>
              View and manage customer feedback.
            </p>
          </div>
        </div>

        <div style={styles.card}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "25px",
            }}
          >
            <MessageSquare size={25} color="#89664f" />

            <div>
              <h3 style={{ margin: 0, fontSize: "20px" }}>Customer Feedback</h3>

              <p style={{ margin: "5px 0 0", color: "#8a786a" }}>
                Total reviews: {reviews.length}
              </p>
            </div>
          </div>

          <input
            type="text"
            placeholder="Search by customer, product or review..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />

          {filteredReviews.length > 0 ? (
            filteredReviews.map((review) => (
              <div key={review.id} style={styles.review}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: "0 0 8px" }}>{review.productName}</h3>

                  <p style={{ margin: "5px 0", color: "#725b4b" }}>
                    Customer: {review.customerName}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "3px",
                      color: "#bd9149",
                      margin: "10px 0",
                    }}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={16}
                        fill={index < review.rating ? "currentColor" : "none"}
                      />
                    ))}

                    <span style={{ marginLeft: "7px" }}>{review.rating}/5</span>
                  </div>

                  <p style={{ lineHeight: 1.6 }}>{review.comment}</p>

                  <small style={{ color: "#927d6d" }}>
                    {review.date
                      ? new Date(review.date).toLocaleDateString("en-IN")
                      : "Date unavailable"}
                  </small>
                </div>

                <button
                  style={styles.deleteButton}
                  onClick={() => handleDelete(review.id)}
                  title="Delete review"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))
          ) : (
            <p
              style={{
                textAlign: "center",
                padding: "35px",
                color: "#927d6d",
              }}
            >
              No reviews found.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default ManageReviews;
