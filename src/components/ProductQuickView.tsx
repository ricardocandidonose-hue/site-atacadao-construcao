import React from 'react';
import { X, MessageSquare, Plus, Check, ShieldCheck, Tag, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';
import { getWhatsAppProductUrl } from '../data/products';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onClose,
  onAddToCart,
  isInCart
}) => {
  if (!product) return null;

  const whatsappUrl = getWhatsAppProductUrl(product.name);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#3947df]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#3947df]">
              Ficha Técnica do Produto
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            
            {/* Image */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-[#3947df] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-md uppercase">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Info & Specs */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                  {product.categoryName} • {product.unit}
                </span>
                <h3 className="font-syne font-bold text-xl text-[#1a1a1a] mt-1">
                  {product.name}
                </h3>
                <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 inline" />
                  Em estoque com pronta entrega para Goiânia e região
                </p>
              </div>

              <p className="text-gray-600 text-xs leading-relaxed">
                {product.description}
              </p>

              {/* Technical Specifications */}
              <div className="bg-[#efefff]/60 p-4 rounded-xl border border-[#3947df]/10 space-y-2">
                <h4 className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider">
                  Especificações do Fabricante:
                </h4>
                <ul className="space-y-1.5">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                      <ShieldCheck className="w-4 h-4 text-[#3947df] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  Valor Estimado / Condição Atacadão
                </span>
                <span className="font-syne font-extrabold text-lg text-[#3947df]">
                  {product.priceFormatted}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 px-6 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => onAddToCart(product)}
            className={`w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all min-h-[44px] ${
              isInCart
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Na Lista de Orçamento</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Adicionar à Lista</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 bg-[#3947df] hover:bg-[#2833a6] text-white font-bold py-3 px-5 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs sm:text-sm transition-all min-h-[44px]"
          >
            <img
              src="https://lh3.googleusercontent.com/d/1ijCQe4QZbHZjC7jx4HlPObKUK5PAKU_o"
              alt="Logo Atacadão"
              className="w-5 h-5 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="whitespace-nowrap">Pedir Orçamento Imediato no WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
