import React, { createContext, useContext, useMemo, useState } from 'react';

const ShoppingListContext = createContext(null);
export function ShoppingListProvider({ children }) {
  const [items, setItems] = useState([]);
  const addItem = (item) => setItems((current) => {
    const match = current.find((entry) => entry.name === item.name && entry.store === item.store);
    return match ? current.map((entry) => entry === match ? { ...entry, qty: entry.qty + 1 } : entry) : [...current, { id: `${Date.now()}-${item.name}`, qty: 1, checked: false, price: Number(item.price) || 0, store: item.store || 'Matland Hardware', storeColor: item.storeColor || '#2E7D32', ...item }];
  });
  const toggleItem = (id) => setItems((current) => current.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
  const value = useMemo(() => ({ items, addItem, toggleItem, removeItem }), [items]);
  return <ShoppingListContext.Provider value={value}>{children}</ShoppingListContext.Provider>;
}
export const useShoppingList = () => useContext(ShoppingListContext);
