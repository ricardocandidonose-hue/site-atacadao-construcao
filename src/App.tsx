import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoriesSection } from './components/CategoriesSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductQuickView } from './components/ProductQuickView';
import { QuoteCartDrawer } from './components/QuoteCartDrawer';
import { SearchModal } from './components/SearchModal';
import { LegalModal } from './components/LegalModal';
import { Product, CartItem } from './types';

export default function App() {
  
  useEffect(() => {
    const handleWhatsAppClick = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest('a[href]');

      if (!(link instanceof HTMLAnchorElement)) return;

      let url: URL;

      try {
        url = new URL(link.href);
      } catch {
        return;
      }

      const isWhatsApp =
        url.hostname === 'wa.me' ||
        url.hostname === 'api.whatsapp.com' ||
        url.hostname === 'web.whatsapp.com';

      if (!isWhatsApp) return;

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          send_to: 'AW-17389069330/LNkuCLuVhYAdEJLI4ONA',
        });
      }
    };

    document.addEventListener('click', handleWhatsAppClick, true);

    return () => {
      document.removeEventListener('click', handleWhatsAppClick, true);
    };
  }, []);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [legalModalState, setLegalModalState] = useState<{
    isOpen: boolean;
    tab: 'privacy' | 'terms';
  }>({
    isOpen: false,
    tab: 'privacy'
  });

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#efefff] text-[#1a1a1a] flex flex-col font-sans selection:bg-[#3947df] selection:text-white">
      {/* Header Navigation */}
      <Header
        cartItemCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeSection="hero"
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Slider */}
        <HeroSlider />

        {/* 2. Product Catalog Grid by Category */}
        <CategoriesSection
          onAddToCart={handleAddToCart}
          onQuickView={(product) => setSelectedProduct(product)}
          cartProductIds={cartItems.map(item => item.product.id)}
        />

        {/* 3. Company Story & Wholesale Value */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={(tab) => setLegalModalState({ isOpen: true, tab })}
      />

      {/* Floating Action WhatsApp */}
      <FloatingWhatsApp />

      {/* Drawers & Modals */}
      <QuoteCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isInCart={selectedProduct ? cartItems.some(i => i.product.id === selectedProduct.id) : false}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onQuickView={(p) => setSelectedProduct(p)}
      />

      <LegalModal
        isOpen={legalModalState.isOpen}
        onClose={() => setLegalModalState(prev => ({ ...prev, isOpen: false }))}
        initialTab={legalModalState.tab}
      />
    </div>
  );
}
