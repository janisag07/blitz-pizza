'use client';

import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, AlertCircle } from 'lucide-react';
import { useCartStore, MIN_ORDER_VALUE, DELIVERY_FEE_AMOUNT } from '@/store/cart';

interface CartPageProps {
  onNavigateToCheckout: () => void;
  onNavigateToMenu: () => void;
}

export default function CartPage({ onNavigateToCheckout, onNavigateToMenu }: CartPageProps) {
  const { items, removeItem, updateQuantity } = useCartStore();
  
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const total = subtotal + DELIVERY_FEE_AMOUNT;
  const canCheckout = subtotal >= MIN_ORDER_VALUE;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 pb-24">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-8xl mb-6"
        >
          🛒
        </motion.div>
        <h2 className="text-2xl font-bold mb-2">Dein Warenkorb ist leer</h2>
        <p className="text-muted mb-8 text-center">
          Füge leckere Gerichte hinzu und starte deine Bestellung!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNavigateToMenu}
          className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg"
        >
          Menü entdecken
        </motion.button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <div className="bg-gradient-orange-teal text-white px-6 py-8">
        <h1 className="text-3xl font-black">Warenkorb</h1>
        <p className="opacity-90 mt-1">{items.length} Artikel</p>
      </div>

      {/* Items List */}
      <div className="px-6 py-6 space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-start gap-4">
              {/* Emoji */}
              <div className="text-4xl flex-shrink-0">{item.menuItem.emoji}</div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold mb-1">{item.menuItem.name}</h3>
                
                {/* Selected Options */}
                {Object.keys(item.selectedOptions).length > 0 && (
                  <div className="text-xs text-muted mb-2">
                    {Object.entries(item.selectedOptions).map(([key, value]) => (
                      <div key={key}>
                        {key}: {value}
                      </div>
                    ))}
                  </div>
                )}

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-3">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <Minus size={16} />
                  </motion.button>
                  <span className="font-bold w-8 text-center">{item.quantity}</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center"
                  >
                    <Plus size={16} />
                  </motion.button>
                </div>
              </div>

              {/* Price & Delete */}
              <div className="flex flex-col items-end gap-2">
                <span className="font-bold text-lg text-primary">
                  €{item.totalPrice.toFixed(2)}
                </span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeItem(item.id)}
                  className="w-9 h-9 rounded-full bg-red-50 text-spicy flex items-center justify-center hover:bg-red-100 transition-colors"
                >
                  <Trash2 size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary - Fixed at bottom */}
      <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg safe-area-bottom">
        <div className="max-w-2xl mx-auto">
          {/* Price Breakdown */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span>Zwischensumme</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Liefergebühr</span>
              <span>€{DELIVERY_FEE_AMOUNT.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Gesamt</span>
              <span className="text-primary">€{total.toFixed(2)}</span>
            </div>
          </div>

          {/* Minimum Order Warning */}
          {!canCheckout && (
            <div className="flex items-center gap-2 bg-amber-50 text-amber-800 px-4 py-3 rounded-lg mb-4 text-sm">
              <AlertCircle size={20} />
              <span>
                Mindestbestellwert: €{MIN_ORDER_VALUE.toFixed(2)} 
                (noch €{(MIN_ORDER_VALUE - subtotal).toFixed(2)})
              </span>
            </div>
          )}

          {/* Checkout Button */}
          <motion.button
            whileHover={canCheckout ? { scale: 1.02 } : {}}
            whileTap={canCheckout ? { scale: 0.98 } : {}}
            onClick={canCheckout ? onNavigateToCheckout : undefined}
            disabled={!canCheckout}
            className={`w-full py-4 rounded-full font-bold text-lg shadow-lg transition-colors ${
              canCheckout
                ? 'bg-primary text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Zur Kasse — €{total.toFixed(2)}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
