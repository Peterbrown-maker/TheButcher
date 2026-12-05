<<<<<<< HEAD
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { MenuItem } from '@/data/menu';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, quantity: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('butcher_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch {
        localStorage.removeItem('butcher_cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('butcher_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: MenuItem, quantity: number) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((ci) => ci.item.id === item.id);
      if (existingItem) {
        return prevItems.map((ci) =>
          ci.item.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        );
      }
      return [...prevItems, { item, quantity }];
    });
  };

  const removeItem = (itemId: string) => {
    setItems((prevItems) => prevItems.filter((ci) => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
    } else {
      setItems((prevItems) =>
        prevItems.map((ci) =>
          ci.item.id === itemId ? { ...ci, quantity } : ci
        )
      );
    }
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.item.price.replace('R', ''));
    return sum + price * item.quantity;
  }, 0);

  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
=======
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ORDERABLE, type OrderableItem } from "@/lib/menu";
import { load, save } from "@/lib/storage";

export interface CartLine extends OrderableItem {
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  qtyOf: (id: string) => number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

type Stored = { id: string; qty: number }[];

export const MAX_QTY = 20;

export function CartProvider({ children }: { children: ReactNode }) {
  // Only keep ids that still exist on the menu, in case the menu changed since the last visit.
  const [stored, setStored] = useState<Stored>(() => load<Stored>("cart", []).filter((l) => ORDERABLE.has(l.id) && l.qty > 0));
  const [isOpen, setOpen] = useState(false);

  useEffect(() => save("cart", stored), [stored]);

  const setQty = useCallback((id: string, qty: number) => {
    const next = Math.max(0, Math.min(MAX_QTY, Math.floor(qty)));
    setStored((prev) => {
      const rest = prev.filter((l) => l.id !== id);
      if (next === 0) return rest;
      const existing = prev.findIndex((l) => l.id === id);
      if (existing === -1) return [...prev, { id, qty: next }];
      const copy = [...prev];
      copy[existing] = { id, qty: next };
      return copy;
    });
  }, []);

  const add = useCallback(
    (id: string, qty = 1) => {
      if (!ORDERABLE.has(id)) return;
      setStored((prev) => {
        const current = prev.find((l) => l.id === id)?.qty ?? 0;
        const next = Math.min(MAX_QTY, current + qty);
        return current ? prev.map((l) => (l.id === id ? { id, qty: next } : l)) : [...prev, { id, qty: next }];
      });
    },
    [],
  );

  const value = useMemo<CartContextValue>(() => {
    const lines = stored.map((l) => ({ ...ORDERABLE.get(l.id)!, qty: l.qty }));
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.price, 0),
      qtyOf: (id) => stored.find((l) => l.id === id)?.qty ?? 0,
      add,
      setQty,
      clear: () => setStored([]),
      isOpen,
      setOpen,
    };
  }, [stored, add, setQty, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
}
