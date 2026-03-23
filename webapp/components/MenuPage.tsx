'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Flame } from 'lucide-react';
import { menuItems, categories } from '@/data/menu';
import { MenuItem } from '@/types/menu';

interface MenuPageProps {
  onOpenProduct: (product: MenuItem) => void;
}

export default function MenuPage({ onOpenProduct }: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredItems = useMemo(() => {
    let items = menuItems;

    if (selectedCategory !== 'all') {
      items = items.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    return items;
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-orange-teal text-white px-6 py-8">
        <h1 className="text-3xl font-black mb-4">Menü</h1>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
          <input
            type="text"
            placeholder="Suche nach Gerichten..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-text focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-0 bg-background z-40 overflow-x-auto hide-scrollbar border-b border-gray-200">
        <div className="flex gap-2 px-6 py-4 min-w-max">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-primary text-white'
                : 'bg-white text-text hover:bg-gray-100'
            }`}
          >
            Alle
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-text hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product List */}
      <div className="px-4 py-4 space-y-2">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted text-lg">Keine Gerichte gefunden</p>
          </div>
        ) : (
          filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.03, 0.3) }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenProduct(item)}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base mb-0.5 flex items-center gap-1.5">
                    {item.name}
                    {item.spicy && <Flame size={14} className="text-spicy" />}
                  </h3>
                  <p className="text-sm text-muted line-clamp-1">{item.description}</p>
                </div>

                {/* Price & Add Button */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="font-bold text-primary">
                    €{item.price.toFixed(2)}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProduct(item);
                    }}
                    className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md"
                  >
                    <Plus size={22} strokeWidth={3} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
