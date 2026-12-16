import React from 'react';
import { Truck } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { PromotionsSection } from './PromotionsSection';

interface CategoriesSectionProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartProductIds: string[];
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onQuickView,
  onAddToCart,
  cartProductIds
}) => {
  return (
    <section id="produtos" className="py-12 sm:py-16 bg-[#efefff] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="space-y-16">
          {CATEGORIES.map((cat) => {
            const catProducts = PRODUCTS.filter(
              (p) => p.categoryId === cat.id
            );

            if (catProducts.length === 0) return null;

            return (
              <div
                key={cat.id}
                id={cat.id}
                className="scroll-mt-28 space-y-6"
              >

                {/* Promoções exibidas antes da categoria Tintas */}
                {cat.id === 'tintas' && (
                  <>
                    <div className="relative left-1/2 -translate-x-1/2 w-screen overflow-hidden bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 py-3.5 shadow-md border-y-2 border-amber-300 select-none mb-8">

                      <div className="animate-marquee flex items-center whitespace-nowrap">

                        {[...Array(2)].map((_, loopIdx) => (
                          <div
                            key={loopIdx}
                            className="flex items-center shrink-0"
                          >
                            {[...Array(5)].map((_, itemIdx) => (
                              <div
                                key={itemIdx}
                                className="flex items-center gap-3.5 px-8"
                              >
                                <div className="bg-amber-950 text-amber-300 p-1.5 rounded-lg shadow-sm">
                                  <Truck className="w-5 h-5 shrink-0" />
                                </div>

                                <span className="font-sans font-black text-amber-950 text-base sm:text-lg tracking-wider uppercase drop-shadow-sm">
                                  Frete Grátis para Goiânia e região
                                </span>

                                <span className="text-amber-800 font-bold text-lg mx-2">
                                  •
                                </span>
                              </div>
                            ))}
                          </div>
                        ))}

                      </div>
                    </div>

                    {/* Seção de promoções */}
                    <PromotionsSection />
                  </>
                )}

                {/* Título da categoria */}
                <div className="bg-[#3947df] rounded-xl p-5 sm:p-6 shadow-md">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {cat.name}
                  </h3>
                </div>

                {/* Produtos da categoria */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">

                  {catProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={onQuickView}
                      onAddToCart={onAddToCart}
                      isInCart={cartProductIds.includes(product.id)}
                    />
                  ))}

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

