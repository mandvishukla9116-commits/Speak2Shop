import { createContext, useEffect, useState } from "react";

/* eslint-disable react-refresh/only-export-components */

export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("wishlist") || "[]"));
  useEffect(() => localStorage.setItem("wishlist", JSON.stringify(wishlist)), [wishlist]);
  const toggleWishlist = (product) => setWishlist((items) => {
    const id = product._id || product.id;
    return items.some((item) => (item._id || item.id) === id)
      ? items.filter((item) => (item._id || item.id) !== id)
      : [...items, product];
  });
  return <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>{children}</WishlistContext.Provider>;
}
