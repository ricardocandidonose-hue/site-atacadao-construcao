import React from 'react';
import { Building2, MapPin, Award, CheckCircle2, Phone, Clock, Truck, ShieldAlert } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/products';

export const AboutSection: React.FC = () => {
  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre as condições de atacado e logística de entrega do Atacadão da Construção.')}`;

  return (
    <section id="sobre" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      {/* Decorative Blueprint Lines */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3947df]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/50 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Image Composition */}
          <div className="lg:col-span-5 relative">
            {/* Title Above Image */}
            <div className="mb-3 text-center">
              <h3 className="font-syne font-extrabold text-xl sm:text-2xl lg:text-2xl xl:text-3xl tracking-tight text-[#0a1138] uppercase whitespace-nowrap">
                ATACADÃO <span className="text-[#3947df]">DA CONSTRUÇÃO</span>
              </h3>
              <span className="text-xs text-[#3947df] font-semibold uppercase tracking-widest block mt-0.5">
                Qualidade & Preço Baixo
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 group">
              <img
                src="https://lh3.googleusercontent.com/d/1th_jjUHCtThYzyvWkbjLy5fbEeg3Qu3A"
                alt="Atacadão da Construção"
                className="w-full h-[420px] sm:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1138]/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-xl bg-[#0a1138]/70 backdrop-blur-md border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#3947df] rounded-lg text-white font-bold">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Atendimento em Goiânia e Região</h4>
                    <p className="text-xs text-gray-200">Residencial Goiânia Sul 2 • Localização Estratégica</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Text & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3947df]/10 text-[#3947df] text-xs font-extrabold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>Autoridade & Tradição no Setor</span>
            </div>

            <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight leading-tight">
              Grandes projetos começam com grandes escolhas.
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              No <strong className="text-[#1a1a1a]">Atacadão da Construção</strong>, você encontra materiais para diferentes etapas da sua obra, do alicerce ao acabamento. Trabalhamos com opções para construção e condições de atendimento no atacado, conforme disponibilidade e região de entrega.
            </p>
              
            <p className="text-gray-600 text-base leading-relaxed">
              Atendemos diferentes tipos de projetos, desde reformas residenciais até obras comerciais e condomínios em Goiânia e região metropolitana. Nossa equipe está disponível para auxiliar na escolha de materiais de construção, incluindo tintas, materiais elétricos, hidráulicos e opções de acabamento, de acordo com as necessidades de cada projeto e a disponibilidade dos produtos.
            </p>

            {/* Key Differentiators Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#efefff]/60 border border-[#3947df]/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#3947df] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#1a1a1a]">Compras no Atacado</h4>
                  <p className="text-xs text-gray-600">Condições especiais para compras no atacado.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#efefff]/60 border border-[#3947df]/10 flex items-start gap-3">
                <Award className="w-5 h-5 text-[#3947df] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#1a1a1a]">Consultoria Técnica Grátis</h4>
                  <p className="text-xs text-gray-600">Especialistas prontos para ler sua lista de materiais.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#efefff]/60 border border-[#3947df]/10 flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#3947df] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#1a1a1a]">Logística Agilizada</h4>
                  <p className="text-xs text-gray-600">Frota própria preparada para descarregamento rápido na obra.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#efefff]/60 border border-[#3947df]/10 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#3947df] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#1a1a1a]">Produtos conforme especificações</h4>
                  <p className="text-xs text-gray-600">Trabalhamos com produtos de diferentes fabricantes e categorias, conforme disponibilidade.</p>
                </div>
              </div>
            </div>

            {/* Action & Contact Info */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#3947df] hover:bg-[#2833a6] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm min-h-[48px]"
              >
                <Phone className="w-4 h-4" />
                <span>Conversar com Consultor</span>
              </a>

              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-600">
                <Clock className="w-4 h-4 text-[#3947df]" />
                <div>
                  <span className="font-bold block text-gray-800">Horário de Funcionamento:</span>
                  <span>Segunda a Sexta até 17:30h</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
