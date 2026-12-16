import React from 'react';
import { BRANDS } from '../data/products';
import { Award, CheckCircle } from 'lucide-react';

export const BrandsSection: React.FC = () => {
  return (
    <section className="py-12 bg-[#0a1138] text-white border-y border-[#3947df]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-6 border-b border-white/15">
          <div>
            <span className="text-xs font-extrabold text-[#60a5fa] uppercase tracking-widest block mb-1">
              Procedência & Garantia
            </span>
            <h3 className="font-syne font-bold text-xl sm:text-2xl text-white">
              Parceiros Oficiais e Marcas Líderes
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs text-blue-100 bg-white/10 px-4 py-2 rounded-xl border border-white/20 font-medium">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Distribuição Direta de Fábrica com NF e Garantia</span>
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="bg-white/10 hover:bg-white/20 p-4 rounded-xl border border-white/15 flex flex-col items-center justify-center text-center group transition-all duration-300 hover:border-[#60a5fa] hover:scale-105 shadow-sm"
            >
              <span className="font-syne font-extrabold text-sm sm:text-base text-white tracking-tight">
                {brand.logoText}
              </span>
              <span className="text-[10px] text-blue-200 mt-1 truncate max-w-full font-medium">
                {brand.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
