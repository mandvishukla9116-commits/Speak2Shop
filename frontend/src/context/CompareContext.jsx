import { createContext, useEffect, useState } from "react";

/* eslint-disable react-refresh/only-export-components */

export const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState(() => JSON.parse(localStorage.getItem("compareList") || "[]"));
  useEffect(() => localStorage.setItem("compareList", JSON.stringify(compareList)), [compareList]);

  const addToCompare = (product) => {
    setCompareList((current) =>
      current.some((item) => (item._id || item.id) === (product._id || product.id))
        ? current
        : [...current, product]
    );
  };

  const removeFromCompare = (id) => {
    setCompareList((current) => current.filter((item) => (item._id || item.id) !== id));
  };

  const clearCompare = () => setCompareList([]);

  return (
    <CompareContext.Provider
      value={{ compareList, addToCompare, removeFromCompare, clearCompare }}
    >
      {children}
    </CompareContext.Provider>
  );
}
