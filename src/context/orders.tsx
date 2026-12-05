import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CartItem } from './cart';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type OrderType = 'collection' | 'dine-in';
export type PaymentMethod = 'cash' | 'card';

export interface Order {
  id: string;
  userId: string;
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
}
