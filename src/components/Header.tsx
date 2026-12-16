import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Search, ShoppingBag, Menu, X, Clock, MapPin, Building2 } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/products';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartItemCount,
  onOpenCart,
  onOpenSearch,
  activeSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const generalWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Olá! Vim pelo site do Atacadão da Construção e gostaria de falar com um especialista sobre orçamento.')}`;

  const navLinks = [
    { label: 'Início', href: '#hero' },
    { label: 'Produtos', href: '#produtos' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Localização & Contato', href: '#contato' }
  ];

  return (
    <header className={`absolute top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#efefff]/95 py-2 border-b border-[#3947df]/10`}>
      {/* Top Announcement Bar */}
      <div className="hidden lg:block bg-[#0a1138] text-white text-xs py-1.5 px-4 mb-2">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Parcelamos em até 12x
            </span>
            <span className="flex items-center gap-1.5 text-gray-300">
              <Clock className="w-3.5 h-3.5 text-[#3947df]" />
              Segunda a Sexta: 07:30 às 17:30 | Sábado: 07:30 às 12:00
            </span>
            <span className="flex items-center gap-1.5 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#3947df]" />
              Goiânia e Região - GO
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-400">Televendas & Atacado:</span>
            <a href={`tel:+5562999791155`} className="font-semibold text-white hover:text-[#3947df] transition-colors">
              (62) 99979-1155
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#hero" className="flex items-center group py-0.5 shrink-0 ml-3 sm:ml-0">
            <img 
              src="https://lh3.googleusercontent.com/d/1FOPvL4DFy0iknkTeE25ZJ2uEEbhbV_cL" 
              alt="Atacadão da Construção" 
              referrerPolicy="no-referrer"
              className="h-28 sm:h-28 md:h-36 lg:h-44 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-[#1a1a1a] hover:text-[#3947df] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3947df] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              aria-label="Buscar produtos"
              className="p-2.5 rounded-lg text-[#1a1a1a] hover:bg-[#3947df]/10 hover:text-[#3947df] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Quote Cart Button */}
            <button
              onClick={onOpenCart}
              aria-label="Ver orçamento acumulado"
              className="relative p-2.5 rounded-lg text-[#1a1a1a] hover:bg-[#3947df]/10 hover:text-[#3947df] transition-colors flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">
                Lista
              </span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#3947df] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* CTA WhatsApp Button */}
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#3947df] hover:bg-[#2833a6] text-white text-xs sm:text-sm font-bold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 h-[44px]"
            >
              <img
                src="https://lh3.googleusercontent.com/d/1ijCQe4QZbHZjC7jx4HlPObKUK5PAKU_o"
                alt="Logo Atacadão"
                className="w-5 h-5 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span>Falar com Especialista</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-lg text-[#1a1a1a] hover:bg-[#3947df]/10 transition-colors h-[48px] w-[48px] flex items-center justify-center"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#3947df]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Navegação Rápida
            </span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              Loja Aberta até 17:30
            </span>
          </div>
          
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 text-base font-semibold text-gray-800 hover:bg-[#efefff] hover:text-[#3947df] rounded-lg transition-colors min-h-[48px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 space-y-2.5 border-t border-gray-100">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#3947df] text-white font-bold py-3 px-4 rounded-xl shadow-md min-h-[48px] text-sm"
            >
              <img
                src="https://lh3.googleusercontent.com/d/1ijCQe4QZbHZjC7jx4HlPObKUK5PAKU_o"
                alt="Logo Atacadão"
                className="w-5 h-5 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span>Orçamento Rápido pelo WhatsApp</span>
            </a>
            
            <div className="flex items-center justify-between px-3 text-xs text-gray-500 pt-2">
              <span>Atendimento em Goiânia e Região</span>
              <a href="tel:+5562999791155" className="font-bold text-[#3947df]">
                (62) 99979-1155
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
