'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Phone, MapPin, Star, Tag, ChevronRight, X, Map, Navigation } from 'lucide-react';
import { menuItems } from '@/data/menu';
import { MenuItem } from '@/types/menu';

interface HomePageProps {
  onNavigateToMenu: () => void;
  onOpenProduct: (product: MenuItem) => void;
}

export default function HomePage({ onNavigateToMenu, onOpenProduct }: HomePageProps) {
  const [showMapsModal, setShowMapsModal] = useState(false);
  const popularItems = [
    menuItems.find((item) => item.id === 'pizza-margherita'),
    menuItems.find((item) => item.id === 'pizza-art-des-hauses'),
    menuItems.find((item) => item.id === 'burger-menu-spezial-blitz'),
    menuItems.find((item) => item.id === 'pasta-carbonara'),
    menuItems.find((item) => item.id === 'indian-butter-chicken'),
    menuItems.find((item) => item.id === 'salad-blitz'),
  ].filter(Boolean) as MenuItem[];

  const offers = [
    menuItems.find((item) => item.id === 'offer-family-pizza'),
    menuItems.find((item) => item.id === 'offer-party-pizza'),
    menuItems.find((item) => item.id === 'offer-single-pizza'),
  ].filter(Boolean) as MenuItem[];

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-orange-teal text-white px-6 py-16 text-center relative overflow-hidden"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-black mb-2 tracking-tight">
            DER NEUE BLITZ
          </h1>
          <div className="text-5xl mb-3">⚡</div>
          <p className="text-lg mb-8 opacity-90">
            Pizza · Pasta · Burger · Indisch
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNavigateToMenu}
            className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg shadow-lg"
          >
            Jetzt bestellen
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Popular Items */}
      <div className="px-6 py-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Star size={22} className="text-primary" /> Beliebt bei unseren Gästen
        </h2>
        <div className="overflow-x-auto hide-scrollbar -mx-6 px-6">
          <div className="flex gap-3 pb-4">
            {popularItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onOpenProduct(item)}
                className="bg-white rounded-2xl p-4 min-w-[160px] cursor-pointer shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold text-sm mb-2">{item.name}</h3>
                <p className="text-xs text-muted mb-2 line-clamp-1">{item.description}</p>
                <p className="text-primary font-bold">€{item.price.toFixed(2)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Offers */}
      <div className="px-6 py-8 bg-white">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Tag size={22} className="text-primary" /> Unsere Angebote
        </h2>
        <div className="space-y-3">
          {offers.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenProduct(item)}
              className="rounded-2xl p-5 border-2 border-primary/10 cursor-pointer hover:border-primary/30 transition-colors bg-gray-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 mr-4">
                  <h3 className="font-bold text-base mb-1">{item.name}</h3>
                  <p className="text-sm text-muted line-clamp-2">{item.description}</p>
                </div>
                <p className="text-2xl font-bold text-primary flex-shrink-0">€{item.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Opening Hours */}
      <div className="px-6 py-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Clock className="text-primary" size={22} /> Öffnungszeiten
        </h2>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Mo – So</span>
            <span className="text-primary font-bold">11:00 – 23:00 Uhr</span>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="px-6 py-8 bg-white">
        <h2 className="text-xl font-bold mb-4">Kontakt</h2>
        <div className="space-y-3">
          <button
            onClick={() => setShowMapsModal(true)}
            className="w-full bg-gray-50 rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-100 transition-colors active:scale-[0.98] text-left"
          >
            <MapPin className="text-primary flex-shrink-0" size={22} />
            <div className="flex-1">
              <p className="font-semibold">Der Neue Blitz</p>
              <p className="text-sm text-muted">Nürnberger Straße 2, 91560 Heilsbronn</p>
            </div>
            <ChevronRight className="text-muted flex-shrink-0" size={18} />
          </button>
          <a
            href="tel:+499087293873"
            className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-100 transition-colors active:scale-[0.98]"
          >
            <Phone className="text-primary flex-shrink-0" size={22} />
            <div className="flex-1">
              <p className="font-semibold">Jetzt anrufen</p>
              <p className="text-sm text-muted">09872 93873</p>
            </div>
            <ChevronRight className="text-muted flex-shrink-0" size={18} />
          </a>
        </div>
      </div>
      {/* Maps Choice Modal */}
      <AnimatePresence>
        {showMapsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMapsModal(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center"
            style={{ zIndex: 200 }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-w-lg"
              style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
            >
              <div className="px-6 pt-6 pb-2">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-bold">Navigation öffnen</h3>
                  <button
                    onClick={() => setShowMapsModal(false)}
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <X size={20} />
                  </button>
                </div>
                <p className="text-sm text-muted">Nürnberger Straße 2, 91560 Heilsbronn</p>
              </div>

              <div className="px-6 py-4 space-y-3">
                <button
                  onClick={() => {
                    window.open('https://maps.apple.com/?q=Der+Neue+Blitz&address=N%C3%BCrnberger+Stra%C3%9Fe+2,+91560+Heilsbronn');
                    setShowMapsModal(false);
                  }}
                  className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors active:scale-[0.98]"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white">
                    <Map size={24} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-bold">Apple Karten</p>
                    <p className="text-sm text-muted">In Apple Maps öffnen</p>
                  </div>
                  <ChevronRight className="text-muted" size={18} />
                </button>

                <button
                  onClick={() => {
                    window.open('https://www.google.com/maps/search/?api=1&query=Der+Neue+Blitz+N%C3%BCrnberger+Stra%C3%9Fe+2+91560+Heilsbronn');
                    setShowMapsModal(false);
                  }}
                  className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors active:scale-[0.98]"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white">
                    <Navigation size={24} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-bold">Google Maps</p>
                    <p className="text-sm text-muted">In Google Maps öffnen</p>
                  </div>
                  <ChevronRight className="text-muted" size={18} />
                </button>
              </div>

              <div className="px-6">
                <button
                  onClick={() => setShowMapsModal(false)}
                  className="w-full py-3 text-center text-muted font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Abbrechen
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
