'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, CreditCard, Wallet } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { CustomerInfo } from '@/types/menu';

interface CheckoutPageProps {
  onNavigateToCart: () => void;
  onOrderComplete: () => void;
}

export default function CheckoutPage({ onNavigateToCart, onOrderComplete }: CheckoutPageProps) {
  const { items, getTotalPrice, createOrder } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    phone: '',
    street: '',
    zipCode: '',
    city: '',
    floor: '',
    notes: '',
  });

  // Load saved customer info from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('blitz-customer-info');
    if (saved) {
      try {
        setCustomerInfo(JSON.parse(saved));
      } catch (e) {
        // Ignore
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save customer info to localStorage
    localStorage.setItem('blitz-customer-info', JSON.stringify(customerInfo));
    
    // Create order
    createOrder(customerInfo, paymentMethod);
    
    // Navigate to confirmation
    onOrderComplete();
  };

  const isFormValid =
    customerInfo.name.trim() &&
    customerInfo.phone.trim() &&
    customerInfo.street.trim() &&
    customerInfo.zipCode.trim() &&
    customerInfo.city.trim();

  const total = getTotalPrice();

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-orange-teal text-white px-6 py-8">
        <button
          onClick={onNavigateToCart}
          className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
        >
          <ChevronLeft size={24} />
          <span>Zurück</span>
        </button>
        <h1 className="text-3xl font-black">Kasse</h1>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-8">
        {/* Customer Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">Lieferadresse</h2>
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                required
                className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer"
                placeholder=" "
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                Name *
              </label>
            </div>

            <div className="relative">
              <input
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                required
                className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer"
                placeholder=" "
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                Telefon *
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                value={customerInfo.street}
                onChange={(e) => setCustomerInfo({ ...customerInfo, street: e.target.value })}
                required
                className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer"
                placeholder=" "
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                Straße + Nr. *
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  value={customerInfo.zipCode}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, zipCode: e.target.value })}
                  required
                  className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer"
                  placeholder=" "
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  PLZ *
                </label>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={customerInfo.city}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                  required
                  className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer"
                  placeholder=" "
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  Ort *
                </label>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                value={customerInfo.floor}
                onChange={(e) => setCustomerInfo({ ...customerInfo, floor: e.target.value })}
                className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer"
                placeholder=" "
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                Etage / Tür
              </label>
            </div>

            <div className="relative">
              <textarea
                value={customerInfo.notes}
                onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                rows={3}
                className="w-full px-4 pt-6 pb-2 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none peer resize-none"
                placeholder=" "
              />
              <label className="absolute left-4 top-6 text-muted transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                Bemerkungen (z.B. Klingel kaputt)
              </label>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h2 className="text-xl font-bold mb-4">Zahlungsmethode</h2>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('cash')}
              className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                paymentMethod === 'cash'
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-2xl">
                💵
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold">Bar bei Lieferung</p>
                <p className="text-sm text-muted">Zahlung beim Fahrer</p>
              </div>
            </button>

            <button
              type="button"
              disabled
              className="w-full p-4 rounded-xl border-2 border-gray-200 opacity-50 cursor-not-allowed flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                <CreditCard size={24} className="text-gray-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold">Kreditkarte</p>
                <p className="text-sm text-muted">Coming soon</p>
              </div>
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={isFormValid ? { scale: 1.02 } : {}}
          whileTap={isFormValid ? { scale: 0.98 } : {}}
          type="submit"
          disabled={!isFormValid}
          className={`w-full py-4 rounded-full font-bold text-lg shadow-lg transition-colors ${
            isFormValid
              ? 'bg-primary text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Jetzt bestellen — €{total.toFixed(2)}
        </motion.button>
      </form>
    </div>
  );
}
