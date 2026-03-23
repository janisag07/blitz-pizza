import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem, Order, CustomerInfo } from '@/types/menu';

interface CartStore {
  items: CartItem[];
  orders: Order[];
  currentOrder: Order | null;
  
  // Cart actions
  addItem: (menuItem: MenuItem, quantity: number, selectedOptions: Record<string, string>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
  
  // Order actions
  createOrder: (customerInfo: CustomerInfo, paymentMethod: string) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  setCurrentOrder: (order: Order | null) => void;
}

const DELIVERY_FEE = 2.5;
const MIN_ORDER = 10.0;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      orders: [],
      currentOrder: null,

      addItem: (menuItem, quantity, selectedOptions) => {
        const { items } = get();
        
        // Calculate price with options
        let optionPrice = 0;
        if (menuItem.options) {
          menuItem.options.forEach((option) => {
            const selectedValue = selectedOptions[option.name];
            if (selectedValue) {
              const choice = option.choices.find((c) => c.label === selectedValue);
              if (choice) {
                optionPrice += choice.price;
              }
            }
          });
        }
        
        const totalPrice = (menuItem.price + optionPrice) * quantity;
        const itemId = `${menuItem.id}-${JSON.stringify(selectedOptions)}`;
        
        // Check if item with same options exists
        const existingItemIndex = items.findIndex((item) => item.id === itemId);
        
        if (existingItemIndex > -1) {
          // Update quantity
          const newItems = [...items];
          newItems[existingItemIndex].quantity += quantity;
          newItems[existingItemIndex].totalPrice += totalPrice;
          set({ items: newItems });
        } else {
          // Add new item
          const newItem: CartItem = {
            id: itemId,
            menuItem,
            quantity,
            selectedOptions,
            totalPrice,
          };
          set({ items: [...items, newItem] });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        
        const newItems = get().items.map((item) => {
          if (item.id === id) {
            // Recalculate total price
            let optionPrice = 0;
            if (item.menuItem.options) {
              item.menuItem.options.forEach((option) => {
                const selectedValue = item.selectedOptions[option.name];
                if (selectedValue) {
                  const choice = option.choices.find((c) => c.label === selectedValue);
                  if (choice) {
                    optionPrice += choice.price;
                  }
                }
              });
            }
            const totalPrice = (item.menuItem.price + optionPrice) * quantity;
            
            return { ...item, quantity, totalPrice };
          }
          return item;
        });
        
        set({ items: newItems });
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalPrice: () => {
        const subtotal = get().items.reduce((sum, item) => sum + item.totalPrice, 0);
        return subtotal + DELIVERY_FEE;
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      createOrder: (customerInfo, paymentMethod) => {
        const { items } = get();
        const total = get().getTotalPrice();
        
        const order: Order = {
          id: `BLZ-${Date.now().toString(36).toUpperCase()}`,
          items: [...items],
          customerInfo,
          paymentMethod,
          total,
          status: 'confirmed',
          timestamp: Date.now(),
        };
        
        set({
          orders: [...get().orders, order],
          currentOrder: order,
          items: [], // Clear cart
        });
        
        return order;
      },

      updateOrderStatus: (orderId, status) => {
        const newOrders = get().orders.map((order) =>
          order.id === orderId ? { ...order, status } : order
        );
        set({ orders: newOrders });
        
        // Update current order if it matches
        if (get().currentOrder?.id === orderId) {
          set({ currentOrder: { ...get().currentOrder!, status } });
        }
      },

      setCurrentOrder: (order) => {
        set({ currentOrder: order });
      },
    }),
    {
      name: 'blitz-pizza-cart',
    }
  )
);

export const MIN_ORDER_VALUE = MIN_ORDER;
export const DELIVERY_FEE_AMOUNT = DELIVERY_FEE;
