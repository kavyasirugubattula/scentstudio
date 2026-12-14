const REVIEW_KEY = "scentstudio-reviews";

export const getReviews = () => {
  try {
    return JSON.parse(localStorage.getItem(REVIEW_KEY) || "[]");
  } catch {
    return [];
  }
};

export const addReview = (review) => {
  const reviews = getReviews();

  const newReview = {
    id: Date.now(),
    productId: review.productId,
    productName: review.productName,
    customerName: review.customerName,
    rating: review.rating,
    comment: review.comment,
    date: new Date().toISOString(),
  };

  localStorage.setItem(REVIEW_KEY, JSON.stringify([...reviews, newReview]));

  return newReview;
};

export const deleteReview = (reviewId) => {
  const updatedReviews = getReviews().filter(
    (review) => review.id !== reviewId,
  );

  localStorage.setItem(REVIEW_KEY, JSON.stringify(updatedReviews));

  return updatedReviews;
};
