import { products } from "../pages/Shop";

const STOCK_KEY = "scentstudio-stock";

export const getStock = () => {
  const savedStock = localStorage.getItem(STOCK_KEY);

  if (savedStock) {
    return JSON.parse(savedStock);
  }

  const initialStock = {};

  for (let id = 1; id <= 12; id++) {
    initialStock[id] = 20;
  }

  localStorage.setItem(STOCK_KEY, JSON.stringify(initialStock));

  return initialStock;
};

export const updateStock = (productId, quantity) => {
  const stock = getStock();

  if (
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    quantity > (stock[productId] ?? 0)
  ) {
    return false;
  }

  stock[productId] -= quantity;

  localStorage.setItem(STOCK_KEY, JSON.stringify(stock));

  return true;
};

export const setProductStock = (productId, quantity) => {
  if (!Number.isInteger(quantity) || quantity < 0) {
    return false;
  }

  const stock = getStock();

  stock[productId] = quantity;

  localStorage.setItem(STOCK_KEY, JSON.stringify(stock));

  return true;
};
