import React from 'react';
import { MessageSquare, Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { getWhatsAppProductUrl } from '../data/products';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  isInCart
}) => {
  const whatsappUrl = getWhatsAppProductUrl(product.name);

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-200/90 shadow-md hover:shadow-xl transition-all duration-300 p-3 sm:p-5 flex flex-col justify-between items-center text-center h-full hover:-translate-y-1">
      
      {/* Top Right +Lista / Cart Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
        className={`absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center gap-1 z-10 ${
          isInCart 
            ? 'bg-emerald-600 text-white' 
            : 'bg-gray-100 hover:bg-[#3947df] text-gray-600 hover:text-white border border-gray-200'
        }`}
        title={isInCart ? 'Adicionado à lista de orçamento' : 'Adicionar à lista de orçamento'}
      >
        {isInCart ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        <span className="hidden sm:inline text-[10px] pr-0.5">{isInCart ? 'Na Lista' : '+ Lista'}</span>
      </button>

      {/* Product Image Container (Centered, clean white, no overlay specs) */}
      <div className="w-full h-32 sm:h-44 md:h-48 flex items-center justify-center p-2 mb-2 bg-white rounded-xl overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Name / Title */}
      <div className="flex-1 flex flex-col justify-center items-center w-full my-2 px-1">
        <h3 className="font-syne font-bold text-xs sm:text-sm md:text-base text-[#0a1138] leading-tight text-center group-hover:text-[#3947df] transition-colors whitespace-pre-line">
          {product.name}
        </h3>
      </div>

      {/* Bottom Green WhatsApp Button "Consulte Valores" */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-[#22a038] hover:bg-[#1a832c] text-white font-extrabold py-2.5 sm:py-3 px-1.5 sm:px-3 rounded-lg shadow-md flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95 shrink-0 min-h-[42px]"
      >
        <img
          src="https://lh3.googleusercontent.com/d/1ijCQe4QZbHZjC7jx4HlPObKUK5PAKU_o"
          alt="Logo Atacadão"
          className="w-5 h-5 object-contain shrink-0"
          referrerPolicy="no-referrer"
        />
        <span className="whitespace-nowrap text-center">Consulte Valores</span>
      </a>

    </div>
  );
};

