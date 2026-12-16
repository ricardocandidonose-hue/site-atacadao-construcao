import React from 'react';
import { MessageSquare } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/products';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Olá! Vim pelo site do Atacadão da Construção e gostaria de solicitar um orçamento.')}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 animate-pulse-gentle hover:scale-110 active:scale-95 group border-2 border-white/30"
    >
      <img
        src="https://lh3.googleusercontent.com/d/1ijCQe4QZbHZjC7jx4HlPObKUK5PAKU_o"
        alt="WhatsApp Atacadão"
        className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
        referrerPolicy="no-referrer"
      />
    </a>
  );
};
