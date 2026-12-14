const PRODUCTS_KEY = "scentstudio-products";

export const getProducts = (defaultProducts) => {
  try {
    const savedProducts = localStorage.getItem(PRODUCTS_KEY);

    if (!savedProducts) {
      return defaultProducts;
    }

    const parsedProducts = JSON.parse(savedProducts);

    return Array.isArray(parsedProducts) ? parsedProducts : defaultProducts;
  } catch {
    return defaultProducts;
  }
};

export const saveProducts = (products) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};
