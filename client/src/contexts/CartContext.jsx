import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

function loadCart() {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem('cart', JSON.stringify(items));
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  const addItem = useCallback((menu) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.menuId === menu.id);
      let next;
      if (existing) {
        next = prev.map((i) => i.menuId === menu.id ? { ...i, quantity: i.quantity + 1 } : i);
      } else {
        next = [...prev, { menuId: menu.id, menuName: menu.name, price: menu.price, quantity: 1, imageUrl: menu.imageUrl }];
      }
      saveCart(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((menuId) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.menuId !== menuId);
      saveCart(next);
      return next;
    });
  }, []);

  const updateQuantity = useCallback((menuId, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) {
        const next = prev.filter((i) => i.menuId !== menuId);
        saveCart(next);
        return next;
      }
      const next = prev.map((i) => i.menuId === menuId ? { ...i, quantity } : i);
      saveCart(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    localStorage.removeItem('cart');
  }, []);

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalAmount, totalCount, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
