import React, { useState } from 'react';
import { Search, X, Tag, ArrowRight } from 'lucide-react';
import { PRODUCTS, getWhatsAppProductUrl } from '../data/products';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickView: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onQuickView
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = query.trim() === '' ? [] : PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(query.toLowerCase()) ||
      p.specs.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Search Header */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#3947df]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="O que sua obra precisa hoje? (ex: Tinta, Cabo, Vaso, Manta)..."
            className="w-full text-base font-semibold text-gray-800 placeholder-gray-400 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-3">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs text-gray-400">
              Digite acima para buscar no nosso estoque.
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-500">
              Nenhum resultado para "{query}". Tente buscar por categorias como <strong className="text-[#3947df]">Elétrica, Hidráulica, Tintas, Ferramentas</strong>.
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onQuickView(product);
                  onClose();
                }}
                className="p-3 rounded-xl hover:bg-[#efefff] cursor-pointer flex items-center justify-between border border-transparent hover:border-[#3947df]/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover bg-gray-100 shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-[#3947df] uppercase tracking-wider block">
                      {product.categoryName}
                    </span>
                    <h4 className="font-bold text-xs text-gray-800 group-hover:text-[#3947df] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 truncate max-w-xs">
                      {product.description}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#3947df] group-hover:translate-x-1 transition-all" />
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
