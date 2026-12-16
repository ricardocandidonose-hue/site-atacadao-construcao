import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Clock, 
  MessageSquare, 
  Instagram, 
  Mail, 
  ArrowUp,
  ShieldCheck,
  Navigation
} from 'lucide-react';

import { WHATSAPP_PHONE } from '../data/products';

interface FooterProps {
  onOpenLegal?: (page: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Olá! Vim pelo rodapé do site do Atacadão da Construção e gostaria de informações.')}`;

  return (
    <footer id="contato" className="bg-[#0a1138] text-white pt-16 pb-12 border-t-4 border-[#3947df] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Location, Map & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/15">
          
          {/* Company & Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Company Title */}
            <div>
              <span className="font-syne font-extrabold text-xl sm:text-2xl text-white tracking-tight block">
                ATACADÃO <span className="text-[#60a5fa]">DA CONSTRUÇÃO</span>
              </span>
              <span className="text-xs text-blue-200 font-semibold uppercase tracking-widest block mt-0.5">
                Goiânia e Região • Materiais para Construção
              </span>
            </div>

            <p className="text-blue-100 text-sm leading-relaxed max-w-md">
              Mais do que oferecer materiais essenciais e tintas, buscamos proporcionar boas opções para sua obra, com produtos de diferentes categorias e condições comerciais competitivas para compras no atacado.
            </p>

            {/* Address Box */}
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-3 shadow-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#60a5fa] shrink-0 mt-0.5" />
                <div className="text-xs text-blue-100 leading-relaxed">
                  <strong className="block text-white text-sm font-bold mb-0.5">Endereço Principal:</strong>
                  Av. Dr. Afrânio Rassi c, R. Belo Horizonte, Qd.73 - Lt.01<br />
                  Residencial Goiânia Sul 2 - GO, CEP 75345-000
                </div>
              </div>

              <a
                href="https://www.google.com/maps/dir//ATACAD%C3%83O+DA+CONSTRU%C3%87%C3%83O,+Av.+Dr.+Afr%C3%A2nio+Rassi+c,+R.+Belo+Horizonte,+Qd.73+-+Lt.01+-+Residencial+Goi%C3%A2nia+Sul+2,-+GO,+75345-000/@-16.8056769,-49.4036756,15z"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#60a5fa] hover:text-white font-bold transition-colors pt-1"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Abrir rota no Google Maps</span>
              </a>
            </div>

            {/* Hours & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  <Clock className="w-4 h-4 text-[#60a5fa]" />
                  <span>Horário de Atendimento</span>
                </div>
                <p className="text-blue-100">Seg a Sex: 07:30 às 17:30</p>
                <p className="text-blue-100">Sábado: 07:30 às 12:00</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  <Phone className="w-4 h-4 text-[#60a5fa]" />
                  <span>Central de Vendas</span>
                </div>
                <a href="tel:+5562999791155" className="text-white hover:text-[#60a5fa] font-bold block">
                  (62) 99979-1155
                </a>
                <span className="text-emerald-400 font-bold block text-[11px] mt-0.5">
                  WhatsApp Disponível
                </span>
              </div>
            </div>

          </div>

          {/* Interactive Map Iframe Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-syne font-bold text-base text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#60a5fa]" />
                <span>Localização Estratégica</span>
              </h4>
              <span className="text-xs text-blue-200 font-medium">Atendimento a toda Grande Goiânia</span>
            </div>

            {/* Google Maps Iframe */}
            <div className="w-full h-[320px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl relative bg-[#070d2b]">
              <iframe
                title="Mapa de Localização do Atacadão da Construção"
                src="https://maps.google.com/maps?q=-16.8056769,-49.4036756&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

        {/* Navigation & Social Row */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/15 text-xs text-blue-100">
          
          <div className="flex flex-wrap items-center gap-6 font-semibold">
            <a href="#hero" className="hover:text-white transition-colors">Início</a>
            <a href="#produtos" className="hover:text-white transition-colors">Produtos</a>
            <a href="#sobre" className="hover:text-white transition-colors">Sobre o Atacadão</a>
            <a href="#contato" className="hover:text-white transition-colors">Contato</a>
{/* No menu de navegação do footer: */}
{onOpenLegal && (
  <>
    <button 
      onClick={() => onOpenLegal('privacy')} 
      className="hover:text-white transition-colors text-left font-semibold cursor-pointer"
    >
      Política de Privacidade
    </button>
    <button 
      onClick={() => onOpenLegal('terms')} 
      className="hover:text-white transition-colors text-left font-semibold cursor-pointer"
    >
      Termos de Uso
    </button>
  </>
)}
            
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/atacadaodaconstruc?igsh=MTN4MWNoM2R1N2p0"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-[#3947df] text-white transition-colors border border-white/15"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-sm"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/25 text-white transition-colors border border-white/15"
              title="Voltar ao topo"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>

        </div>

       {/* Bottom Rights */}
<div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-200 gap-3 text-center sm:text-left">
  <div className="space-y-1">
    <p className="font-semibold text-white">
      CONSTRUCAO ATACADAO LTDA • CNPJ: 57.724.525/0001-97
    </p>
    <p className="text-blue-300">
      © {new Date().getFullYear()} Atacadão da Construção. Todos os direitos reservados.
    </p>
  </div>
</div>

      </div>
    </footer>
  );
};
