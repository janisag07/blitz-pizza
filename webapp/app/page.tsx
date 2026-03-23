'use client';

import { useState } from 'react';
import HomePage from '@/components/HomePage';
import MenuPage from '@/components/MenuPage';
import CartPage from '@/components/CartPage';
import CheckoutPage from '@/components/CheckoutPage';
import OrderConfirmation from '@/components/OrderConfirmation';
import OrderTracking from '@/components/OrderTracking';
import BottomNav from '@/components/BottomNav';
import ProductDetail from '@/components/ProductDetail';
import { MenuItem } from '@/types/menu';
import { useCartStore } from '@/store/cart';

type Page = 'home' | 'menu' | 'cart' | 'orders' | 'profile' | 'checkout' | 'confirmation' | 'tracking';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const itemCount = useCartStore((state) => state.getItemCount());

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setSelectedProduct(null);
  };

  const openProductDetail = (product: MenuItem) => {
    setSelectedProduct(product);
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Main Content */}
      {currentPage === 'home' && (
        <HomePage 
          onNavigateToMenu={() => navigateTo('menu')} 
          onOpenProduct={openProductDetail}
        />
      )}
      {currentPage === 'menu' && (
        <MenuPage onOpenProduct={openProductDetail} />
      )}
      {currentPage === 'cart' && (
        <CartPage 
          onNavigateToCheckout={() => navigateTo('checkout')}
          onNavigateToMenu={() => navigateTo('menu')}
        />
      )}
      {currentPage === 'orders' && (
        <OrderTracking onNavigateToHome={() => navigateTo('home')} />
      )}
      {currentPage === 'profile' && (
        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Profil</h1>
          <p className="text-muted">Coming soon...</p>
        </div>
      )}
      {currentPage === 'checkout' && (
        <CheckoutPage 
          onNavigateToCart={() => navigateTo('cart')}
          onOrderComplete={() => navigateTo('confirmation')}
        />
      )}
      {currentPage === 'confirmation' && (
        <OrderConfirmation onNavigateToTracking={() => navigateTo('tracking')} />
      )}
      {currentPage === 'tracking' && (
        <OrderTracking onNavigateToHome={() => navigateTo('home')} />
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={closeProductDetail}
        />
      )}

      {/* Bottom Navigation */}
      <BottomNav 
        currentPage={currentPage} 
        onNavigate={navigateTo}
        cartItemCount={itemCount}
      />
    </div>
  );
}
