'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, ChefHat, Bike, Package } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { Order } from '@/types/menu';

interface OrderTrackingProps {
  onNavigateToHome: () => void;
}

const steps = [
  { id: 'confirmed', label: 'Bestätigt', icon: CheckCircle, status: 'confirmed' as const },
  { id: 'preparing', label: 'In Zubereitung', icon: ChefHat, status: 'preparing' as const },
  { id: 'delivering', label: 'Unterwegs', icon: Bike, status: 'delivering' as const },
  { id: 'delivered', label: 'Geliefert', icon: Package, status: 'delivered' as const },
];

export default function OrderTracking({ onNavigateToHome }: OrderTrackingProps) {
  const { currentOrder, updateOrderStatus, orders } = useCartStore();
  const [activeStep, setActiveStep] = useState(0);

  // Demo mode: auto-advance status every 8 seconds
  useEffect(() => {
    if (!currentOrder) return;

    const currentStepIndex = steps.findIndex((step) => step.status === currentOrder.status);
    setActiveStep(currentStepIndex);

    if (currentOrder.status !== 'delivered') {
      const timer = setInterval(() => {
        const nextStepIndex = currentStepIndex + 1;
        if (nextStepIndex < steps.length) {
          updateOrderStatus(currentOrder.id, steps[nextStepIndex].status);
          setActiveStep(nextStepIndex);
        }
      }, 8000);

      return () => clearInterval(timer);
    }
  }, [currentOrder, updateOrderStatus]);

  if (!currentOrder) {
    // Show latest order if no current order
    const latestOrder = orders[orders.length - 1];
    if (!latestOrder) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 pb-24">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold mb-2">Keine Bestellungen</h2>
          <p className="text-muted mb-8 text-center">
            Du hast noch keine Bestellung aufgegeben.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNavigateToHome}
            className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg"
          >
            Jetzt bestellen
          </motion.button>
        </div>
      );
    }
  }

  const order = currentOrder || orders[orders.length - 1];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-orange-teal text-white px-6 py-8">
        <h1 className="text-3xl font-black mb-2">Bestellung verfolgen</h1>
        <p className="opacity-90">#{order.id}</p>
      </div>

      {/* Stepper */}
      <div className="px-6 py-12">
        <div className="max-w-md mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;
            const isFuture = index > activeStep;

            return (
              <div key={step.id} className="flex gap-4 relative">
                {/* Vertical Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-6 top-14 w-0.5 h-16 bg-gray-200">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{
                        height: isCompleted ? '100%' : isActive ? '50%' : 0,
                      }}
                      transition={{ duration: 1 }}
                      className="bg-success w-full"
                    />
                  </div>
                )}

                {/* Icon Circle */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                    isCompleted
                      ? 'bg-success text-white'
                      : isActive
                      ? 'bg-primary text-white pulse-animation'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  <Icon size={24} />
                </motion.div>

                {/* Label */}
                <div className="flex-1 pb-16">
                  <motion.h3
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 + 0.1 }}
                    className={`text-lg font-bold mb-1 ${
                      isCompleted || isActive ? 'text-text' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.2 }}
                    className="text-sm text-muted"
                  >
                    {isCompleted && '✓ Abgeschlossen'}
                    {isActive && '⏱ In Bearbeitung...'}
                    {isFuture && 'Ausstehend'}
                  </motion.p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details */}
      <div className="px-6 pb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Bestelldetails</h3>
          
          <div className="space-y-3 mb-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span>{item.menuItem.emoji}</span>
                  <span className="text-sm">
                    {item.quantity}x {item.menuItem.name}
                  </span>
                </div>
                <span className="text-sm font-semibold">
                  €{item.totalPrice.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t pt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Gesamt</span>
              <span className="font-bold text-primary">€{order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t pt-3 mt-3">
            <p className="text-sm text-muted mb-1">Lieferadresse</p>
            <p className="font-semibold">
              {order.customerInfo.name}
            </p>
            <p className="text-sm">
              {order.customerInfo.street}, {order.customerInfo.zipCode} {order.customerInfo.city}
            </p>
            {order.customerInfo.floor && (
              <p className="text-sm text-muted">Etage: {order.customerInfo.floor}</p>
            )}
          </div>
        </div>
      </div>

      {/* Back to Home Button */}
      {order.status === 'delivered' && (
        <div className="px-6 pb-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNavigateToHome}
            className="w-full bg-primary text-white py-4 rounded-full font-bold shadow-lg"
          >
            Zurück zur Startseite
          </motion.button>
        </div>
      )}
    </div>
  );
}
