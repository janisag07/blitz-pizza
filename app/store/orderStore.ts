import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Order {
  id: string;
  orderNumber: string;
  items: Array<{
    productName: string;
    quantity: number;
    totalPrice: number;
    selectedOptions: { [key: string]: string };
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryAddress: {
    street: string;
    city: string;
    postalCode: string;
    floor?: string;
  };
  phone: string;
  notes?: string;
  paymentMethod: 'cash' | 'paypal' | 'card';
  status: 'confirmed' | 'preparing' | 'delivering' | 'delivered';
  createdAt: Date;
  statusTimestamps: {
    confirmed?: Date;
    preparing?: Date;
    delivering?: Date;
    delivered?: Date;
  };
}

interface OrderStore {
  orders: Order[];
  currentOrder: Order | null;
  loadOrders: () => Promise<void>;
  addOrder: (order: Order) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  setCurrentOrder: (order: Order | null) => void;
}

const STORAGE_KEY = '@blitz_pizza_orders';

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  currentOrder: null,

  loadOrders: async () => {
    try {
      const ordersJson = await AsyncStorage.getItem(STORAGE_KEY);
      if (ordersJson) {
        const parsedOrders = JSON.parse(ordersJson);
        // Convert date strings back to Date objects
        const orders = parsedOrders.map((order: any) => ({
          ...order,
          createdAt: new Date(order.createdAt),
          statusTimestamps: {
            confirmed: order.statusTimestamps.confirmed
              ? new Date(order.statusTimestamps.confirmed)
              : undefined,
            preparing: order.statusTimestamps.preparing
              ? new Date(order.statusTimestamps.preparing)
              : undefined,
            delivering: order.statusTimestamps.delivering
              ? new Date(order.statusTimestamps.delivering)
              : undefined,
            delivered: order.statusTimestamps.delivered
              ? new Date(order.statusTimestamps.delivered)
              : undefined,
          },
        }));
        set({ orders });
      }
    } catch (error) {
      console.error('Failed to load orders:', error);
    }
  },

  addOrder: async (order: Order) => {
    const newOrders = [order, ...get().orders];
    set({ orders: newOrders });
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newOrders));
    } catch (error) {
      console.error('Failed to save order:', error);
    }
  },

  updateOrderStatus: async (orderId: string, status: Order['status']) => {
    const updatedOrders = get().orders.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          status,
          statusTimestamps: {
            ...order.statusTimestamps,
            [status]: new Date(),
          },
        };
      }
      return order;
    });
    set({ orders: updatedOrders });
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
    } catch (error) {
      console.error('Failed to update order status:', error);
    }

    // Update currentOrder if it's the one being updated
    const currentOrder = get().currentOrder;
    if (currentOrder && currentOrder.id === orderId) {
      const updatedOrder = updatedOrders.find((o) => o.id === orderId);
      if (updatedOrder) {
        set({ currentOrder: updatedOrder });
      }
    }
  },

  setCurrentOrder: (order: Order | null) => {
    set({ currentOrder: order });
  },
}));
