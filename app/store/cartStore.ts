import { create } from 'zustand';
import { CartItem, Product } from '../data/types';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number, selectedOptions: { [key: string]: string }) => void;
  removeItem: (productId: string, selectedOptions: { [key: string]: string }) => void;
  updateQuantity: (productId: string, selectedOptions: { [key: string]: string }, newQuantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

// Hilfsfunktion: Preis basierend auf gewählten Optionen berechnen
const calculatePriceWithOptions = (
  product: Product,
  selectedOptions: { [key: string]: string }
): number => {
  let totalPrice = product.price;

  if (product.optionGroups) {
    product.optionGroups.forEach((group) => {
      const selectedOptionName = selectedOptions[group.type];
      if (selectedOptionName) {
        const option = group.options.find((opt) => opt.name === selectedOptionName);
        if (option) {
          totalPrice += option.priceModifier;
        }
      }
    });
  }

  return totalPrice;
};

// Hilfsfunktion: Vergleicht selectedOptions
const optionsMatch = (
  options1: { [key: string]: string },
  options2: { [key: string]: string }
): boolean => {
  const keys1 = Object.keys(options1).sort();
  const keys2 = Object.keys(options2).sort();

  if (keys1.length !== keys2.length) return false;

  return keys1.every((key) => options1[key] === options2[key]);
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (product, quantity, selectedOptions) => {
    const totalPrice = calculatePriceWithOptions(product, selectedOptions);
    const existingItem = get().items.find(
      (item) => item.product.id === product.id && optionsMatch(item.selectedOptions, selectedOptions)
    );

    if (existingItem) {
      // Menge erhöhen wenn bereits im Warenkorb
      set({
        items: get().items.map((item) =>
          item.product.id === product.id && optionsMatch(item.selectedOptions, selectedOptions)
            ? { ...item, quantity: item.quantity + quantity, totalPrice: (item.quantity + quantity) * totalPrice }
            : item
        ),
      });
    } else {
      // Neues Item hinzufügen
      set({
        items: [
          ...get().items,
          {
            product,
            quantity,
            selectedOptions,
            totalPrice: quantity * totalPrice,
          },
        ],
      });
    }
  },

  removeItem: (productId, selectedOptions) => {
    set({
      items: get().items.filter(
        (item) => !(item.product.id === productId && optionsMatch(item.selectedOptions, selectedOptions))
      ),
    });
  },

  updateQuantity: (productId, selectedOptions, newQuantity) => {
    if (newQuantity <= 0) {
      get().removeItem(productId, selectedOptions);
      return;
    }

    const item = get().items.find(
      (item) => item.product.id === productId && optionsMatch(item.selectedOptions, selectedOptions)
    );

    if (item) {
      const unitPrice = calculatePriceWithOptions(item.product, selectedOptions);
      set({
        items: get().items.map((item) =>
          item.product.id === productId && optionsMatch(item.selectedOptions, selectedOptions)
            ? { ...item, quantity: newQuantity, totalPrice: newQuantity * unitPrice }
            : item
        ),
      });
    }
  },

  clearCart: () => set({ items: [] }),

  getTotalPrice: () => {
    return get().items.reduce((sum, item) => sum + item.totalPrice, 0);
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));
