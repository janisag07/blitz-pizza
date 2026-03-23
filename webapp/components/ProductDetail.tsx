'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { useCartStore } from '@/store/cart';

interface ProductDetailProps {
  product: MenuItem;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const addItem = useCartStore((state) => state.addItem);

  const totalPrice = useMemo(() => {
    let optionPrice = 0;
    if (product.options) {
      product.options.forEach((option) => {
        const selectedValue = selectedOptions[option.name];
        if (selectedValue) {
          const choice = option.choices.find((c) => c.label === selectedValue);
          if (choice) {
            optionPrice += choice.price;
          }
        }
      });
    }
    return (product.price + optionPrice) * quantity;
  }, [product, selectedOptions, quantity]);

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  const handleAddToCart = () => {
    addItem(product, quantity, selectedOptions);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center"
        style={{ zIndex: 100 }}
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-t-3xl w-full max-w-2xl flex flex-col"
          style={{ maxHeight: '90vh' }}
        >
          {/* Header */}
          <div className="flex-shrink-0 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Artikel anpassen</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {/* Product Info */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2">
                {product.name}
                {product.spicy && <span className="text-spicy text-sm font-normal">scharf</span>}
              </h3>
              <p className="text-muted">{product.description}</p>
              <p className="text-2xl font-bold text-primary mt-3">€{product.price.toFixed(2)}</p>
            </div>

            {/* Options */}
            {product.options && product.options.length > 0 && (
              <div className="space-y-6 mb-8">
                {product.options.map((option) => (
                  <div key={option.name}>
                    <h4 className="font-bold text-lg mb-3">
                      {option.name} {option.required && <span className="text-spicy">*</span>}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {option.choices.map((choice) => {
                        const isSelected = selectedOptions[option.name] === choice.label;
                        return (
                          <button
                            key={choice.label}
                            onClick={() => handleOptionChange(option.name, choice.label)}
                            className={`px-4 py-3 rounded-xl font-semibold transition-all text-sm ${
                              isSelected
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-gray-100 text-text hover:bg-gray-200'
                            }`}
                          >
                            {choice.label}
                            {choice.price > 0 && ` (+€${choice.price.toFixed(2)})`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-4">
              <h4 className="font-bold text-lg mb-3">Menge</h4>
              <div className="flex items-center justify-center gap-6">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 transition-colors"
                >
                  <Minus size={24} />
                </motion.button>
                <span className="text-3xl font-bold w-16 text-center">{quantity}</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold hover:bg-primary/90 transition-colors shadow-md"
                >
                  <Plus size={24} />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Add to Cart Button - FIXED at bottom, always visible */}
          <div className="flex-shrink-0 border-t border-gray-200 px-6 py-4 bg-white" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3"
            >
              <ShoppingCart size={22} />
              <span>In den Warenkorb — €{totalPrice.toFixed(2)}</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
