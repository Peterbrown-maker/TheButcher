<<<<<<< HEAD
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CartItem } from './cart';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type OrderType = 'collection' | 'dine-in';
export type PaymentMethod = 'cash' | 'card';
=======
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { load, newId, save } from "@/lib/storage";

// PROTOTYPE ONLY: orders are saved in this browser and never reach the
// restaurant. Order progress is simulated from the time the order was placed.

export type Fulfilment = { type: "collect" } | { type: "dine-in"; table: string };
export type PaymentMethod = "pay-at-counter" | "card-online";

export interface OrderLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062

export interface Order {
  id: string;
  userId: string;
<<<<<<< HEAD
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderType: OrderType;
  scheduledTime: string;
  createdAt: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}

interface OrdersContextType {
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'createdAt'>) => Order;
  getOrder: (orderId: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getUserOrders: (userId: string) => Order[];
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('butcher_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch {
        localStorage.removeItem('butcher_orders');
      }
    }
  }, []);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('butcher_orders', JSON.stringify(orders));
  }, [orders]);

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `order_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setOrders((prevOrders) => [...prevOrders, newOrder]);

    // Simulate order status progression
    simulateOrderProgress(newOrder.id);

    return newOrder;
  };

  const getOrder = (orderId: string) => {
    return orders.find((order) => order.id === orderId);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const getUserOrders = (userId: string) => {
    return orders.filter((order) => order.userId === userId);
  };

  // Simulate order progress
  const simulateOrderProgress = (orderId: string) => {
    const statuses: OrderStatus[] = ['confirmed', 'preparing', 'ready', 'completed'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < statuses.length) {
        updateOrderStatus(orderId, statuses[currentIndex]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 5000); // Progress every 5 seconds
  };

  return (
    <OrdersContext.Provider value={{ orders, createOrder, getOrder, updateOrderStatus, getUserOrders }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within OrdersProvider');
  }
  return context;
=======
  createdAt: string;
  lines: OrderLine[];
  total: number;
  fulfilment: Fulfilment;
  /** "asap" or an ISO time the customer picked. */
  readyFor: string;
  contact: { name: string; phone: string };
  payment: { method: PaymentMethod; cardLast4?: string };
  notes: string;
  cancelledAt?: string;
}

export const ORDER_STEPS = ["Order received", "Being prepared", "Ready", "Completed"] as const;
export type OrderStep = (typeof ORDER_STEPS)[number] | "Cancelled";

/** Simulated kitchen timing, in seconds after the order is placed (or after the chosen time). */
const STEP_AFTER = [0, 30, 180, 30 * 60];

/** Index into ORDER_STEPS, or -1 if cancelled. */
export function orderStepIndex(order: Order, now = Date.now()) {
  if (order.cancelledAt) return -1;
  const placed = new Date(order.createdAt).getTime();
  // A scheduled order starts cooking 15 minutes before its time.
  const start = order.readyFor === "asap" ? placed : Math.max(placed, new Date(order.readyFor).getTime() - 15 * 60_000);
  const elapsed = (now - start) / 1000;
  let step = 0;
  STEP_AFTER.forEach((after, i) => {
    if (elapsed >= after) step = i;
  });
  return step;
}

export const orderStatus = (order: Order, now = Date.now()): OrderStep => {
  const i = orderStepIndex(order, now);
  return i === -1 ? "Cancelled" : ORDER_STEPS[i];
};

/** Re-render every few seconds so simulated statuses move along on screen. */
export function useNow(intervalMs = 5000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(t);
  }, [intervalMs]);
  return now;
}

interface OrdersContextValue {
  orders: Order[];
  ordersFor: (userId: string) => Order[];
  get: (id: string) => Order | undefined;
  place: (order: Omit<Order, "id" | "createdAt">) => Order;
  cancel: (id: string) => void;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => load<Order[]>("orders", []));
  useEffect(() => save("orders", orders), [orders]);

  const place = useCallback<OrdersContextValue["place"]>((data) => {
    const order: Order = { ...data, id: newId("MN"), createdAt: new Date().toISOString() };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const value = useMemo<OrdersContextValue>(
    () => ({
      orders,
      ordersFor: (userId) => orders.filter((o) => o.userId === userId),
      get: (id) => orders.find((o) => o.id === id),
      place,
      cancel: (id) =>
        setOrders((prev) =>
          prev.map((o) => (o.id === id && orderStepIndex(o) === 0 ? { ...o, cancelledAt: new Date().toISOString() } : o)),
        ),
    }),
    [orders, place],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used inside <OrdersProvider>");
  return ctx;
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
}
