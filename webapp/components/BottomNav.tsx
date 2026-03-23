'use client';

import { Home, BookOpen, ShoppingCart, Package, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'menu' | 'cart' | 'orders' | 'profile') => void;
  cartItemCount: number;
}

export default function BottomNav({ currentPage, onNavigate, cartItemCount }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menü', icon: BookOpen },
    { id: 'cart', label: 'Warenkorb', icon: ShoppingCart, badge: cartItemCount },
    { id: 'orders', label: 'Bestellungen', icon: Package },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-200 z-50" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="flex items-center justify-around px-2 py-2 max-w-2xl mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentPage === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id as any)}
              className="flex flex-col items-center justify-center min-w-[60px] relative"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`relative ${isActive ? 'text-primary' : 'text-muted'}`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                {tab.badge && tab.badge > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {tab.badge > 9 ? '9+' : tab.badge}
                  </motion.div>
                )}
              </motion.div>
              <span className={`text-xs mt-1 ${isActive ? 'text-primary font-semibold' : 'text-muted'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
