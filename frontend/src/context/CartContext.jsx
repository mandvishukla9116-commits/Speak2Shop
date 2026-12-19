import { createContext, useEffect, useState } from "react";

/* eslint-disable react-refresh/only-export-components */

export const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);

  const productId = (product) => product._id || product.id;

  const addToCart = (product) => {

    setCart(prev => {

      const existing = prev.find(
        item => productId(item) === productId(product)
      );

      if (existing) {

        return prev.map(item =>
          productId(item) === productId(product)
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        );

      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          id: productId(product)
        }
      ];

    });

  };


  const removeFromCart = (id) => {

    setCart(prev =>
      prev.filter(item => productId(item) !== id)
    );

  };

  const clearCart = () => setCart([]);


  const updateQuantity = (id, quantity) => {

    setCart(prev =>
      prev.map(item =>
        productId(item) === id
          ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
          : item
      )
    );

  };


  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );


  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
