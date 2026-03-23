export interface OptionGroup {
  type: 'size' | 'pasta_type' | 'dressing' | 'side' | 'sauce' | 'extras';
  label: string;
  required: boolean;
  options: { name: string; priceModifier: number }[];
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  isSpicy: boolean;
  hasOptions: boolean;
  optionGroups?: OptionGroup[];
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  icon: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions: { [key: string]: string };
  totalPrice: number;
}
