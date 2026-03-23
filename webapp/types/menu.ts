export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
  spicy?: boolean;
  options?: MenuOption[];
}

export interface MenuOption {
  name: string;
  type: 'size' | 'pasta' | 'dressing' | 'side' | 'sauce';
  choices: MenuOptionChoice[];
  required?: boolean;
}

export interface MenuOptionChoice {
  label: string;
  price: number;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedOptions: Record<string, string>;
  totalPrice: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: CustomerInfo;
  paymentMethod: string;
  total: number;
  status: 'confirmed' | 'preparing' | 'delivering' | 'delivered';
  timestamp: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  street: string;
  zipCode: string;
  city: string;
  floor?: string;
  notes?: string;
}
