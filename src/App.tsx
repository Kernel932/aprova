/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Header } from '@/src/components/Header.tsx';
import { Hero } from '@/src/components/Hero.tsx';
import { CatalogSection } from '@/src/components/CatalogSection.tsx';
import { MethodologyPreview } from '@/src/components/MethodologyPreview.tsx';
import { ProofAndFaq } from '@/src/components/ProofAndFaq.tsx';
import { Footer } from '@/src/components/Footer.tsx';
import { ProductModal } from '@/src/components/ProductModal.tsx';
import { CartDrawer, CartEntry } from '@/src/components/CartDrawer.tsx';
import { PRODUCTS, ProductItem } from '@/src/data/catalog.ts';
import { CheckCircle2 } from 'lucide-react';

const CART_STORAGE_KEY = 'aprova_cart_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed: { id: string; quantity: number }[] = JSON.parse(saved);
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((x): x is CartEntry => x !== null);
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [showPromoBanner, setShowPromoBanner] = useState(true);
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  useEffect(() => {
    try {
      const serializable = cartItems.map((entry) => ({
        id: entry.product.id,
        quantity: entry.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [cartItems]);

  const handleAddToCart = (product: ProductItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToastProduct(product.title);
    window.setTimeout(() => {
      setToastProduct((current) => (current === product.title ? null : current));
    }, 3500);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#D9D3CC] text-[#2B1C33]">
      <Header
        showPromoBanner={showPromoBanner}
        onDismissPromo={() => setShowPromoBanner(false)}
      />

      <main className="flex-1">
        <Hero
          onExploreCatalog={() => scrollToSection('catalogo')}
          onExploreMethodology={() => scrollToSection('metodologia')}
        />

        <CatalogSection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={handleAddToCart}
        />

        <MethodologyPreview />

        <ProofAndFaq />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Non-intrusive cart feedback toast */}
      {toastProduct && !cartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#2B1C33] text-[#D9D3CC] px-4 py-3 rounded-xl shadow-lg border border-[#FF8C12]/40 flex items-center gap-3 max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#FF8C12] shrink-0" aria-hidden="true" />
          <div className="text-xs leading-snug flex-1 min-w-0">
            <p className="font-semibold truncate text-[#D9D3CC]">{toastProduct}</p>
            <p className="text-[#D9D3CC]/80">Adicionado à sacola</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastProduct(null);
              setCartOpen(true);
            }}
            className="text-xs font-semibold text-[#FF8C12] underline underline-offset-2 hover:text-[#D9D3CC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver sacola
          </button>
        </div>
      )}
    </div>
  );
}
