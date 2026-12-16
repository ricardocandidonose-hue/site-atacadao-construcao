import React, { useState } from 'react';
import { X, Shield, FileText, Building2, Phone, CheckCircle2 } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'privacy' | 'terms';
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy'
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>(initialTab);

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fade-in">
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-[#0a1138] text-white flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#3947df]/30 text-[#60a5fa] border border-[#3947df]/40">
              {activeTab === 'privacy' ? (
                <Shield className="w-6 h-6" />
              ) : (
                <FileText className="w-6 h-6" />
              )}
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-syne text-white">
                {activeTab === 'privacy' ? 'Política de Privacidade' : 'Termos de Uso'}
              </h3>
              <p className="text-xs text-blue-200">
                CONSTRUCAO ATACADAO LTDA • CNPJ: 57.724.525/0001-97
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 sm:px-6 pt-2 shrink-0">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center gap-2 py-3 px-4 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'privacy'
                ? 'border-[#3947df] text-[#3947df] bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Política de Privacidade (LGPD)</span>
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`flex items-center gap-2 py-3 px-4 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'terms'
                ? 'border-[#3947df] text-[#3947df] bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Termos de Uso e Vendas</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed font-sans">
          {activeTab === 'privacy' ? (
            /* POLÍTICA DE PRIVACIDADE */
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-blue-900 text-xs sm:text-sm">
                <strong>Última atualização:</strong> 24 de Agosto de 2026.<br />
                Esta Política de Privacidade foi elaborada em conformidade com a <strong>Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018)</strong> e o <strong>Marco Civil da Internet (Lei nº 12.965/2014)</strong>.
              </div>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#3947df]" />
                  1. Identificação do Controlador dos Dados
                </h4>
                <p>
                  O controlador responsável pelo tratamento de seus dados pessoais nesta plataforma é:
                </p>
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 text-xs space-y-1">
                  <p><strong>Razão Social:</strong> CONSTRUCAO ATACADAO LTDA</p>
                  <p><strong>Nome Fantasia:</strong> Atacadão da Construção</p>
                  <p><strong>CNPJ:</strong> 57.724.525/0001-97</p>
                  <p><strong>Endereço:</strong> Av. Dr. Afrânio Rassi c, R. Belo Horizonte, Qd.73 - Lt.01, Residencial Goiânia Sul 2 - GO, CEP 75345-000</p>
                  <p><strong>Canal de Atendimento:</strong> (62) 99979-1155</p>
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">2. Quais dados coletamos e como?</h4>
                <p>Coletamos apenas os dados essenciais para o fornecimento de orçamentos e venda de materiais de construção:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li><strong>Dados de Contato e Identificação:</strong> Nome, telefone/WhatsApp, e-mail, CPF ou CNPJ quando fornecidos voluntariamente para solicitação de orçamento ou compra.</li>
                  <li><strong>Dados de Entrega/Logística:</strong> Endereço da obra ou residência para cálculo de frete e descarregamento de materiais pesados.</li>
                  <li><strong>Dados de Navegação:</strong> Informações técnicas anônimas para aprimoramento da performance do site.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">3. Finalidade do Tratamento de Dados</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex gap-2 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Emissão de cotações personalizadas e orçamentos via WhatsApp.</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex gap-2 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Logística e entrega de materiais pesados no endereço da sua obra.</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex gap-2 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Faturamento, emissão de Nota Fiscal e cumprimento fiscal.</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex gap-2 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Atendimento pós-venda, suporte técnico e garantias de fábrica.</span>
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">4. Compartilhamento de Dados</h4>
                <p>
                  A <strong>CONSTRUCAO ATACADAO LTDA</strong> não comercializa seus dados com terceiros. O compartilhamento ocorre estritamente com transportadoras parceiras e órgãos fiscais para emissão de Nota Fiscal.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">5. Seus Direitos como Titular (LGPD)</h4>
                <p>Você pode solicitar a qualquer momento a confirmação, correção ou exclusão de seus dados através do nosso canal de atendimento.</p>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">6. Contato com o Encarregado (DPO)</h4>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp de Privacidade: <strong>(62) 99979-1155</strong></span>
                </div>
              </section>
            </div>
          ) : (
            /* TERMOS DE USO */
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-blue-900 text-xs sm:text-sm">
                <strong>Termos Gerais de Uso e Condições Comerciais:</strong> Ao navegar e solicitar orçamentos no site do <strong>Atacadão da Construção</strong>, você concorda com os termos abaixo.
              </div>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">1. Objetivo da Plataforma</h4>
                <p>
                  Este site funciona como um catálogo digital e plataforma de cotação online de materiais de construção oferecidos pela <strong>CONSTRUCAO ATACADAO LTDA</strong>.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">2. Orçamentos e Preços</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>Os produtos estão sujeitos à confirmação de estoque no momento do atendimento.</li>
                  <li>Os orçamentos via WhatsApp possuem prazo de validade especificado na cotação.</li>
                  <li>O carrinho online gera uma solicitação de orçamento oficial sem cobrança automática.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">3. Logística e Entrega</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>Entregamos em Goiânia, Abadia de Goiás, Aparecida de Goiânia e municípios adjacentes.</li>
                  <li>O local da obra deve oferecer condições seguras de acesso e descarga para caminhões.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">4. Garantias e Devoluções</h4>
                <p>
                  Cumprimos integralmente o <strong>Código de Defesa do Consumidor (Lei nº 8.078/1990)</strong> e as garantias dos fabricantes parceiros.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">5. Foro e Legislação</h4>
                <p>
                  Fica eleito o Foro da Comarca de Goiânia / Abadia de Goiás - GO para dirimir quaisquer dúvidas oriundas deste serviço.
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="text-xs text-slate-500 hidden sm:block">
            CONSTRUCAO ATACADAO LTDA • CNPJ: 57.724.525/0001-97
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#3947df] hover:bg-[#2e3bb8] text-white font-bold rounded-xl transition-colors text-sm shadow-md cursor-pointer"
          >
            Entendido e Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
