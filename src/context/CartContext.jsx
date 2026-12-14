import { createContext, useContext, useEffect, useState } from "react";
import { getStock } from "../data/stockManager";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("scentstudio-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("scentstudio-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productId) => {
    const stock = getStock();
    const availableStock = stock[productId] ?? 0;

    const existingProduct = cart.find((item) => item.productId === productId);

    const currentQuantity = existingProduct ? existingProduct.quantity : 0;

    if (availableStock <= currentQuantity) {
      return {
        success: false,
        message:
          availableStock === 0
            ? "This product is out of stock."
            : `Only ${availableStock} units are available.`,
      };
    }

    setCart((previous) => {
      const existing = previous.find((item) => item.productId === productId);

      if (existing) {
        return previous.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...previous, { productId, quantity: 1 }];
    });

    return { success: true };
  };

  const updateQuantity = (productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return false;

    const stock = getStock();
    const availableStock = stock[productId] ?? 0;

    if (quantity > availableStock) {
      return false;
    }

    setCart((previous) =>
      previous.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );

    return true;
  };

  const removeFromCart = (productId) => {
    setCart((previous) =>
      previous.filter((item) => item.productId !== productId),
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
