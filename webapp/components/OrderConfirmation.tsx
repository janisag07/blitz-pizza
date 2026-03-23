'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useCartStore } from '@/store/cart';

interface OrderConfirmationProps {
  onNavigateToTracking: () => void;
}

export default function OrderConfirmation({ onNavigateToTracking }: OrderConfirmationProps) {
  const currentOrder = useCartStore((state) => state.currentOrder);
  const [confettiPieces, setConfettiPieces] = useState<Array<{ id: number; left: number; delay: number; color: string }>>([]);

  useEffect(() => {
    // Generate confetti
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      color: ['#F86600', '#0A3847', '#22C55E', '#EF4444'][Math.floor(Math.random() * 4)],
    }));
    setConfettiPieces(pieces);
  }, []);

  if (!currentOrder) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Keine Bestellung gefunden</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 pb-24 relative overflow-hidden">
      {/* Confetti */}
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
          }}
        />
      ))}

      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 10, stiffness: 200 }}
        className="mb-8"
      >
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-success/20 rounded-full"
          />
          <CheckCircle size={120} className="text-success relative z-10" />
        </div>
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <h1 className="text-4xl font-black mb-4">Bestellung aufgegeben!</h1>
        <p className="text-xl text-muted mb-8">
          Vielen Dank für deine Bestellung!
        </p>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8 max-w-md mx-auto">
          <div className="text-center mb-4">
            <p className="text-sm text-muted">Bestellnummer</p>
            <p className="text-2xl font-bold text-primary">#{currentOrder.id}</p>
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-muted">Artikel</span>
              <span className="font-semibold">{currentOrder.items.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Gesamt</span>
              <span className="font-bold text-lg text-primary">
                €{currentOrder.total.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Zahlungsmethode</span>
              <span className="font-semibold">
                {currentOrder.paymentMethod === 'cash' ? '💵 Bar' : currentOrder.paymentMethod}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <p className="text-sm text-muted text-center">
              Geschätzte Lieferzeit
            </p>
            <p className="text-xl font-bold text-center">30-45 Minuten</p>
          </div>
        </div>

        {/* Track Order Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNavigateToTracking}
          className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg"
        >
          Bestellung verfolgen
        </motion.button>
      </motion.div>
    </div>
  );
}
