import React, { useState } from 'react';
import { Calculator, Paintbrush, Layers, ShieldCheck, ArrowRight, MessageSquare, RefreshCw } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/products';

export const MaterialCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'paint' | 'flooring' | 'waterproof'>('paint');

  // Paint state
  const [paintWidth, setPaintWidth] = useState<number>(10);
  const [paintHeight, setPaintHeight] = useState<number>(2.8);
  const [paintCoats, setPaintCoats] = useState<number>(2);

  // Flooring state
  const [floorArea, setFloorArea] = useState<number>(35);
  const [wasteMargin, setWasteMargin] = useState<number>(10); // 10% margin

  // Waterproof state
  const [waterproofArea, setWaterproofArea] = useState<number>(50);

  // Calculations
  const paintTotalArea = paintWidth * paintHeight * 4; // 4 walls estimate
  const paintLitersNeeded = Math.ceil((paintTotalArea * paintCoats) / 10); // ~10m²/L per coat
  const paintLata18L = Math.ceil(paintLitersNeeded / 18);

  const floorRealArea = floorArea * (1 + wasteMargin / 100);
  const mortarBags = Math.ceil(floorRealArea / 4); // ~4m² per 20kg bag

  const waterproofRolls = Math.ceil(waterproofArea / 9); // ~9m² effective coverage per 10m² roll
  const vedacitLiters = Math.ceil(waterproofArea * 0.8);

  const getCalcWhatsAppUrl = () => {
    let msg = `*CÁLCULO RÁPIDO DE MATERIAIS PARA OBRA*\n`;
    if (activeTab === 'paint') {
      msg += `• Tipo: Pintura Residencial/Comercial\n`;
      msg += `• Área estimada: ${paintTotalArea.toFixed(1)} m² (${paintCoats} demãos)\n`;
      msg += `• Recomendado: ~${paintLitersNeeded}L de tinta (${paintLata18L} lata(s) de 18L)\n`;
    } else if (activeTab === 'flooring') {
      msg += `• Tipo: Revestimento & Piso\n`;
      msg += `• Área total (+${wasteMargin}% margem): ${floorRealArea.toFixed(1)} m²\n`;
      msg += `• Estimativa de Argamassa: ~${mortarBags} saco(s) de 20kg\n`;
    } else {
      msg += `• Tipo: Impermeabilização de Laje/Fundação\n`;
      msg += `• Área total: ${waterproofArea} m²\n`;
      msg += `• Estimativa: ~${waterproofRolls} rolo(s) de Manta Asfáltica 10m² ou ~${vedacitLiters}L de impermeabilizante\n`;
    }
    msg += `\nGostaria de cotar estes materiais no Atacadão da Construção!`;

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="calculadora" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3947df]/10 text-[#3947df] text-xs font-extrabold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Ferramenta Interativa de Engenharia</span>
          </div>

          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-[#1a1a1a]">
            Calculadora de Materiais da Obra
          </h2>

          <p className="text-gray-600 text-sm sm:text-base">
            Evite desperdícios de dinheiro e faltas no canteiro de obras. Calcule a estimativa exata para sua reforma.
          </p>
        </div>

        {/* Main Calculator Box */}
        <div className="max-w-4xl mx-auto bg-[#efefff]/60 rounded-3xl p-6 sm:p-10 border border-[#3947df]/15 shadow-xl">
          
          {/* Tabs Navigation */}
          <div className="grid grid-cols-3 gap-2 mb-8 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-xs">
            <button
              onClick={() => setActiveTab('paint')}
              className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                activeTab === 'paint'
                  ? 'bg-[#3947df] text-white shadow-md'
                  : 'text-gray-600 hover:text-[#3947df]'
              }`}
            >
              <Paintbrush className="w-4 h-4" />
              <span>Pintura & Tintas</span>
            </button>

            <button
              onClick={() => setActiveTab('flooring')}
              className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                activeTab === 'flooring'
                  ? 'bg-[#3947df] text-white shadow-md'
                  : 'text-gray-600 hover:text-[#3947df]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Piso & Argamassa</span>
            </button>

            <button
              onClick={() => setActiveTab('waterproof')}
              className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                activeTab === 'waterproof'
                  ? 'bg-[#3947df] text-white shadow-md'
                  : 'text-gray-600 hover:text-[#3947df]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Impermeabilização</span>
            </button>
          </div>

          {/* Tab 1: Paint Calculator */}
          {activeTab === 'paint' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h4 className="font-syne font-bold text-lg text-[#1a1a1a]">Dimensões do Ambiente</h4>
                
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Comprimento das Paredes (metros): {paintWidth}m
                  </label>
                  <input
                    type="range"
                    min="3"
                    max="30"
                    step="1"
                    value={paintWidth}
                    onChange={(e) => setPaintWidth(Number(e.target.value))}
                    className="w-full accent-[#3947df]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Pé Direito / Altura da Parede: {paintHeight}m
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="6"
                    step="0.1"
                    value={paintHeight}
                    onChange={(e) => setPaintHeight(Number(e.target.value))}
                    className="w-full accent-[#3947df]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Número de Demãos Recomendadas: {paintCoats}
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((c) => (
                      <button
                        key={c}
                        onClick={() => setPaintCoats(c)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                          paintCoats === c
                            ? 'bg-[#3947df] text-white border-[#3947df]'
                            : 'bg-white text-gray-700 border-gray-200'
                        }`}
                      >
                        {c} {c === 1 ? 'Demão' : 'Demãos'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Result Box */}
              <div className="bg-white p-6 rounded-2xl border border-[#3947df]/20 shadow-md space-y-4 text-center md:text-left">
                <span className="text-xs font-bold text-[#3947df] uppercase tracking-wider block">
                  Resultado Estimado
                </span>

                <div className="space-y-1">
                  <div className="text-3xl font-syne font-extrabold text-[#1a1a1a]">
                    ~{paintLitersNeeded} Litros
                  </div>
                  <p className="text-xs text-gray-500">
                    Área total a ser pintada: <strong>{paintTotalArea.toFixed(1)} m²</strong>
                  </p>
                </div>

                <div className="p-3 bg-[#efefff] rounded-xl text-xs text-gray-700 space-y-1">
                  <p className="font-bold text-[#3947df]">
                    Sugestão de compra no Atacadão:
                  </p>
                  <p>• {paintLata18L} Lata(s) de 18 Litros (ex: Suvinil Toque de Seda)</p>
                  <p>• 1 Selador Acrílico 18L + Kit Rolo Antigota</p>
                </div>

                <a
                  href={getCalcWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#3947df] text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs hover:bg-[#2833a6] transition-colors min-h-[48px]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Cotar Tintas com Este Cálculo no WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          {/* Tab 2: Flooring Calculator */}
          {activeTab === 'flooring' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h4 className="font-syne font-bold text-lg text-[#1a1a1a]">Área do Piso / Revestimento</h4>
                
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Área Bruta do Cômodo: {floorArea} m²
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="5"
                    value={floorArea}
                    onChange={(e) => setFloorArea(Number(e.target.value))}
                    className="w-full accent-[#3947df]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Margem de Segurança (Perdas e Cortes): {wasteMargin}%
                  </label>
                  <div className="flex gap-2">
                    {[5, 10, 15].map((m) => (
                      <button
                        key={m}
                        onClick={() => setWasteMargin(m)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                          wasteMargin === m
                            ? 'bg-[#3947df] text-white border-[#3947df]'
                            : 'bg-white text-gray-700 border-gray-200'
                        }`}
                      >
                        +{m}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Result Box */}
              <div className="bg-white p-6 rounded-2xl border border-[#3947df]/20 shadow-md space-y-4 text-center md:text-left">
                <span className="text-xs font-bold text-[#3947df] uppercase tracking-wider block">
                  Resultado Estimado
                </span>

                <div className="space-y-1">
                  <div className="text-3xl font-syne font-extrabold text-[#1a1a1a]">
                    {floorRealArea.toFixed(1)} m² de Piso
                  </div>
                  <p className="text-xs text-gray-500">
                    Sacos de Argamassa necessários: <strong>~{mortarBags} sacos (20kg)</strong>
                  </p>
                </div>

                <div className="p-3 bg-[#efefff] rounded-xl text-xs text-gray-700 space-y-1">
                  <p className="font-bold text-[#3947df]">
                    Sugestão de compra no Atacadão:
                  </p>
                  <p>• ~{mortarBags} Sacos de Argamassa Quartzolit AC-III</p>
                  <p>• Rejunte flexível impermeável (2 sacos de 1kg)</p>
                </div>

                <a
                  href={getCalcWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#3947df] text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs hover:bg-[#2833a6] transition-colors min-h-[48px]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Cotar Argamassa e Piso no WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          {/* Tab 3: Waterproof Calculator */}
          {activeTab === 'waterproof' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h4 className="font-syne font-bold text-lg text-[#1a1a1a]">Área de Laje / Baldrame</h4>
                
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Área Total a Impermeabilizar: {waterproofArea} m²
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="10"
                    value={waterproofArea}
                    onChange={(e) => setWaterproofArea(Number(e.target.value))}
                    className="w-full accent-[#3947df]"
                  />
                </div>
              </div>

              {/* Result Box */}
              <div className="bg-white p-6 rounded-2xl border border-[#3947df]/20 shadow-md space-y-4 text-center md:text-left">
                <span className="text-xs font-bold text-[#3947df] uppercase tracking-wider block">
                  Resultado Estimado
                </span>

                <div className="space-y-1">
                  <div className="text-3xl font-syne font-extrabold text-[#1a1a1a]">
                    ~{waterproofRolls} Rolos de Manta
                  </div>
                  <p className="text-xs text-gray-500">
                    Ou ~{vedacitLiters} Litros de Vedacit / Aditivo de Baldrame
                  </p>
                </div>

                <div className="p-3 bg-[#efefff] rounded-xl text-xs text-gray-700 space-y-1">
                  <p className="font-bold text-[#3947df]">
                    Sugestão de compra no Atacadão:
                  </p>
                  <p>• Manta Asfáltica Viapol 4mm Aluminizada (10m²)</p>
                  <p>• Asfalto a frio Primer para aderência prévia</p>
                </div>

                <a
                  href={getCalcWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#3947df] text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs hover:bg-[#2833a6] transition-colors min-h-[48px]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Cotar Impermeabilização no WhatsApp</span>
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
