import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item._id === product._id && item.selectedSize === product.selectedSize
      );

      if (existing) {
        return prev.map((item) =>
          item._id === product._id && item.selectedSize === product.selectedSize
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, product];
    });
  };

  const increaseQty = (product) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === product._id && item.selectedSize === product.selectedSize
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  const decreaseQty = (product) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === product._id &&
        item.selectedSize === product.selectedSize &&
        item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const deleteProduct = (product) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item._id === product._id &&
            item.selectedSize === product.selectedSize
          )
      )
    );
  };

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        deleteProduct,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
