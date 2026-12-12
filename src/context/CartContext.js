import { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext();

const getId = (p) => p.id ?? p._id;

export function CartProvider({ children }) {
  // each item: { product, qty }
  const [items, setItems] = useState([]);

  const addToCart = (product) => {
    setItems((prev) => {
      const id = getId(product);
      const found = prev.find((i) => getId(i.product) === id);
      if (found) {
        return prev.map((i) =>
          getId(i.product) === id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const increaseQty = (id) =>
    setItems((prev) =>
      prev.map((i) => (getId(i.product) === id ? { ...i, qty: i.qty + 1 } : i))
    );

  const decreaseQty = (id) =>
    setItems((prev) =>
      prev
        .map((i) => (getId(i.product) === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );

  const removeFromCart = (id) =>
    setItems((prev) => prev.filter((i) => getId(i.product) !== id));

  const clearCart = () => setItems([]);

  const count = useMemo(() => items.reduce((n, i) => n + i.qty, 0), [items]);
  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{ items, count, total, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);