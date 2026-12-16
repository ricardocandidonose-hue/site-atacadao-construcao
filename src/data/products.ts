import { Product } from '../types';

export const WHATSAPP_PHONE = '5562999791155';

export function getWhatsAppProductUrl(productName: string): string {
  const message = `Olá, vi o ${productName} no site do Atacadão da Construção e gostaria de um orçamento especial!`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: Product[] = [
  // 1. TINTAS & VERNIZE
  {
    id: 'textura-leinertex-acrilica-premium',
    name: 'Textura Leinertex\nacrílica premium',
    categoryId: 'tintas',
    categoryName: 'Tintas & Vernizes',
    description: 'Textura acrílica premium Leinertex para acabamentos decorativos sofisticados e alta resistência.',
    specs: ['Linha Premium Leinertex', 'Alta Aderência e Hidrorrepelência', 'Acabamento Decorativo'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Mais Vendido',
    isPopular: true,
    image: 'https://lh3.googleusercontent.com/d/1-itYCOPv8yob1UPNVKDWGmQlr5E1GWCg',
    inStock: true,
    unit: 'Lata / Barrica'
  },
  {
    id: 'tinta-vivacor-lata-18l-todas-as-cores',
    name: 'Tinta vivacor lata 18L\nTodas as cores',
    categoryId: 'tintas',
    categoryName: 'Tintas & Vernizes',
    description: 'Tinta acrílica Vivacor lata 18L com excelente rendimento e cobertura em todas as cores.',
    specs: ['Lata 18 Litros', 'Todas as Cores Disponíveis', 'Excelente Rendimento'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1vzcdAGlxDbBY8mZ6J21jF5eoDuV1VzBE',
    inStock: true,
    unit: 'Lata 18L'
  },
  {
    id: 'tinta-cerrado-18l-todas-as-cores',
    name: 'Tinta cerrado 18L\nTodas as cores',
    categoryId: 'tintas',
    categoryName: 'Tintas & Vernizes',
    description: 'Tinta Cerrado 18L de alta durabilidade e rendimento garantido para ambientes internos e externos. Todas as cores.',
    specs: ['Lata 18 Litros', 'Todas as Cores', 'Uso Interno e Externo'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1Ejya81xIwkLmYsdzCDOwQ1_0DycpQU9f',
    inStock: true,
    unit: 'Lata 18L'
  },
  {
    id: 'rolo-anti-gota-brasileirinho-atlas',
    name: 'Rolo anti gota\nBrasileirinho Atlas',
    categoryId: 'tintas',
    categoryName: 'Tintas & Vernizes',
    description: 'Rolo de pintura anti gota Brasileirinho Atlas para aplicação limpa e uniforme de tintas.',
    specs: ['Tecnologia Anti Gota', 'Marca Atlas Brasileirinho', 'Maior Retenção de Tinta'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Essencial Obra',
    image: 'https://lh3.googleusercontent.com/d/1z34fsi2ajGtJvS-E9dS327Hd75TaLSB9',
    inStock: true,
    unit: 'Unidade'
  },

  // 2. ELÉTRICA
  {
    id: 'cabo-flexivel-sil-2-5mm',
    name: 'Cabo flexível Sil 750V\nTodas as cores e bitolas',
    categoryId: 'eletrica',
    categoryName: 'Elétrica',
    description: 'Fio elétrico condutor de cobre puro de alta condutibilidade para instalações residenciais e comerciais.',
    specs: ['Cobre NBR NM 247-3', 'Isolamento PVC Antichama', 'Classificação 750V', 'Todas as cores e bitolas'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Norma NBR',
    isPopular: true,
    image: 'https://lh3.googleusercontent.com/d/1YlDgDxd8heoIEg77qyOVJzrBAHGsyJ12',
    inStock: true,
    unit: 'Rolo / Metro'
  },
  {
    id: 'quadro-distribuicao-pvc-tigre',
    name: 'Quadro de distribuição\nPVC Tigre',
    categoryId: 'eletrica',
    categoryName: 'Elétrica',
    description: 'Quadro de distribuição de embutir/sobrepor em PVC Tigre com tampa opaca/translúcida.',
    specs: ['Material PVC Antichama', 'Padrão Tigre ISO 9001', 'Suporte para Disjuntores DIN/NEMA'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1-WZ-TKQrAPwRS2AiRgw8dW1YPxLGW95T',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'painel-led-sobrepor-embutir',
    name: 'Painel led sobrepor/embutir\nTodas as medidas',
    categoryId: 'eletrica',
    categoryName: 'Elétrica',
    description: 'Painel e Plafon LED para iluminação técnica de sobrepor e embutir em diversas medidas.',
    specs: ['Bivolt Automático', 'Economia de energia LED', 'Diversas potências e tamanhos'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Economia 85%',
    image: 'https://lh3.googleusercontent.com/d/1tQMYAM3iCSeRjfDKkM0JsbGnXsX3yF0H',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'cabos-1kv-flexivel-semi-rigido',
    name: 'Cabos 1kv flexível/semi rígido\nTodas as medidas e cores',
    categoryId: 'eletrica',
    categoryName: 'Elétrica',
    description: 'Cabos 0,6/1kV para alta isolação elétrica flexível e semi rígido.',
    specs: ['Isolação 1kV', 'Condutor em Cobre', 'Todas as medidas e cores'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1AWJexJHDjAwocReN9-IuNQ4TakVnqA4I',
    inStock: true,
    unit: 'Rolo / Metro'
  },

  // 3. HIDRÁULICA
  {
    id: 'tubo-pvc-esgoto-tigre-100mm',
    name: 'Tubo 100 Esgoto\nTodas as medidas esgoto',
    categoryId: 'hidraulica',
    categoryName: 'Hidráulica',
    description: 'Tubo reforçado para condução de efluentes residenciais e águas pluviais.',
    specs: ['Série Normal / Reforçada', 'Marca Líder Nacional', 'Todas as medidas de esgoto'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Esgoto',
    isPopular: true,
    image: 'https://lh3.googleusercontent.com/d/1WXPgNT3PlK3cspaMW2hDRwZaUrZz-SIa',
    inStock: true,
    unit: 'Barra / Unidade'
  },
  {
    id: 'tubo-soldavel-agua-tigre',
    name: 'Tubo 50 soldável\nTodas as medidas água',
    categoryId: 'hidraulica',
    categoryName: 'Hidráulica',
    description: 'Tubo soldável em PVC para condução de água fria residencial e predial.',
    specs: ['Pressão PN 75', 'Todas as medidas de água', 'Conexão por adesivo plástico'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1qtdRaqIzh5wiRfchkeVw5-pB4YEm9D-j',
    inStock: true,
    unit: 'Barra / Unidade'
  },
  {
    id: 'bacia-acoplada-completa',
    name: 'Bacia acoplada\nVaso acoplado completo',
    categoryId: 'hidraulica',
    categoryName: 'Hidráulica',
    description: 'Bacia acoplada e vaso acoplado completo com caixa e acessórios.',
    specs: ['Acionamento duplo ou simples', 'Cerâmica de alta durabilidade', 'Vaso completo com kit de fixação'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1PbHj8UbrgkegButY15LHfyIs3U2205E4',
    inStock: true,
    unit: 'Conjunto / Unidade'
  },
  {
    id: 'caixa-dagua-fortlev-500l-hidraulica',
    name: 'Caixa 500 litros \nFortlev todos os tamanhos',
    categoryId: 'hidraulica',
    categoryName: 'Hidráulica',
    description: 'Caixa d\'água Fortlev 500 litros e opções em todos os tamanhos. Reservatório resistente, atóxico e fácil de instalar.',
    specs: ['Polietileno de Alta Densidade', 'Proteção UV e Tampa com Trava', 'Capacidades variadas'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1yyDcOAbqwYdXFGAjt1jPlRUz3N6acZZq',
    inStock: true,
    unit: 'Unidade'
  },

  // 4. ALVENARIA
  {
    id: 'argamassa-ac3-sika-branca-portokoll',
    name: 'Argamassa ac-3 SIKA premium branca Portokoll',
    categoryId: 'loucas',
    categoryName: 'Alvenaria',
    description: 'Argamassa colante AC-III Sika Portokoll na cor branca para grandes formatos e assentamentos especiais.',
    specs: ['Tipo AC-III Alto Desempenho', 'Cor Branca', 'Marca Sika Portokoll'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Premium',
    isPopular: true,
    image: 'https://lh3.googleusercontent.com/d/1QtaCCZxgm7qq0SmZGHLKXZdMVnTvTVKz',
    inStock: true,
    unit: 'Saco 20kg'
  },
  {
    id: 'argamassa-ac3-sika-cinza-portokoll',
    name: 'Argamassa ac-3 SIKA premium cinza Portokoll',
    categoryId: 'loucas',
    categoryName: 'Alvenaria',
    description: 'Argamassa colante AC-III Sika Portokoll na cor cinza de altíssima aderência para interiores e exteriores.',
    specs: ['Tipo AC-III Alto Desempenho', 'Cor Cinza', 'Marca Sika Portokoll'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1flTrI2BSv5qKPWrg5ACl8g_DiLrY6gEe',
    inStock: true,
    unit: 'Saco 20kg'
  },
  {
    id: 'argamassa-colante-ac1-precon',
    name: 'Argamassa colante ac-1 Precon',
    categoryId: 'loucas',
    categoryName: 'Alvenaria',
    description: 'Argamassa colante AC-I Precon ideal para assentamento de placas cerâmicas em áreas internas.',
    specs: ['Tipo AC-I Interno', 'Alto Rendimento', 'Marca Precon'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1vAIlETLYz5XIhZlfEhuDIQ0f7M3LlHsV',
    inStock: true,
    unit: 'Saco 20kg'
  },
  {
    id: 'sikagrout-250-super-graute-25kg',
    name: 'SikaGrout - 250\nSuper graute 25Kg',
    categoryId: 'loucas',
    categoryName: 'Alvenaria',
    description: 'Graute pré-misturado de alta resistência para ancoragens, pilares e reparos estruturais.',
    specs: ['SikaGrout - 250', 'Super Graute 25kg', 'Marca Sika'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1xP3W9MBQMXEcOJ8bvS1ujMZDpcMGfanw',
    inStock: true,
    unit: 'Saco 25kg'
  },
  {
    id: 'argamassa-polimerica-sikatop-107-cinza',
    name: 'Argamassa polimérica\nSikaTop - 107 Cinza',
    categoryId: 'loucas',
    categoryName: 'Alvenaria',
    description: 'Argamassa polimérica impermeabilizante bicomponente para caixas d\'água, reservatórios e banheiros.',
    specs: ['SikaTop - 107 Cinza', 'Impermeabilizante Bicomponente', 'Marca Sika'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1UYczj05T8MMi02mP-oF2uYb3lCeqTnKD',
    inStock: true,
    unit: 'Caixa / Kit'
  },
  {
    id: 'telha-plan-pvc-afort-medidas-cores',
    name: 'Telha plan pvc AFORT\ntodas as medidas e cores',
    categoryId: 'loucas',
    categoryName: 'Alvenaria',
    description: 'Telha plan em PVC AFORT leve, durável e com isolamento em diversas medidas e cores.',
    specs: ['Modelo Plan PVC', 'Marca AFORT', 'Todas as medidas e cores'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1Q2oqfKT_pi5KMZPcNxGQaxXfkYoSVaYs',
    inStock: true,
    unit: 'Unidade / Telha'
  },

  // 5. ESQUADRIAS
  {
    id: 'porta-madeira-com-portal-aco',
    name: 'Porta madeira C/\nportal aço completa',
    categoryId: 'impermeabilizacao',
    categoryName: 'Esquadrias',
    description: 'Porta de madeira completa com portal em aço reforçado e acessórios para instalação rápida.',
    specs: ['Porta em Madeira Tratada', 'Portal em Aço Reforçado', 'Conjunto Completo'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Completa',
    isPopular: true,
    image: 'https://lh3.googleusercontent.com/d/1n8DtnisB6xDp0BEQCTe8wLMDYtq4a68U',
    inStock: true,
    unit: 'Conjunto / Unidade'
  },
  {
    id: 'porta-aco-veneziana-economica',
    name: 'Porta aço veneziana\neconômica',
    categoryId: 'impermeabilizacao',
    categoryName: 'Esquadrias',
    description: 'Porta em aço com lamelas venezianas modelo econômico com excelente ventilação e segurança.',
    specs: ['Aço Galvanizado', 'Modelo Veneziana Econômica', 'Resistente e Durável'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1lK6_yvI8fFnoiqJJeyXOsZiIoW0os9-9',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'janela-aco-veneziana-slim-com-grade',
    name: 'Janela aço veneziana slim c/ grade',
    categoryId: 'impermeabilizacao',
    categoryName: 'Esquadrias',
    description: 'Janela de aço linha Slim veneziana com grade de proteção integrada.',
    specs: ['Linha Slim Reforçada', 'Grade de Proteção Integrada', 'Excelente Ventilação'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1G_tCa1u1HtvdIXB2PJ6-PGf1uPq06qWL',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'porta-madeira-portal-alisar-fechadura-completa',
    name: 'Porta de madeira, portal, alisar e fechadura completa',
    categoryId: 'impermeabilizacao',
    categoryName: 'Esquadrias',
    description: 'Porta de madeira completa com portal, alisar e fechadura inclusos.',
    specs: ['Porta de Madeira', 'Portal e Alisar Inclusos', 'Fechadura Completa'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/15LKfSmUg8b_X5PVB1K5SAWk5Upb0GcKY',
    inStock: true,
    unit: 'Conjunto / Unidade'
  },
  {
    id: 'janela-vidro-aluminio-medidas',
    name: 'Janela de vidro alumínio\nTodas as medidas',
    categoryId: 'impermeabilizacao',
    categoryName: 'Esquadrias',
    description: 'Janela em alumínio com folhas de vidro temperado em diversas medidas.',
    specs: ['Alumínio Pintura Eletrostática', 'Vidro de Alta Qualidade', 'Todas as medidas disponíveis'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/15_qtqjRti9UtBc6KM_PewaigZlSNaI2u',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'porta-aluminio-todas-as-medidas',
    name: 'Porta de alumínio\nTodas as medidas',
    categoryId: 'impermeabilizacao',
    categoryName: 'Esquadrias',
    description: 'Porta de alumínio reforçada de alta qualidade disponível em todas as medidas.',
    specs: ['Estrutura em Alumínio Premium', 'Resistente à corrosão e intempéries', 'Todas as medidas disponíveis'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1gvtoLxMkjwEf9o4jtV_aLdn9qn5_p22V',
    inStock: true,
    unit: 'Unidade'
  },

  // 6. DIVERSIDADES
  {
    id: 'carrinho-de-mao-tramontina',
    name: 'Carrinho de mão\nTramontina reforçado',
    categoryId: 'ferramentas',
    categoryName: 'Diversidades',
    description: 'Carrinho de mão Tramontina reforçado de alta capacidade para movimentação prática de materiais de construção na obra.',
    specs: ['Caçamba de Aço Reforçada', 'Pneu e Câmara de Ar Resistentes', 'Estrutura Ergonômica e Robusta'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Alta Resistência',
    isPopular: true,
    image: 'https://lh3.googleusercontent.com/d/1cgSB5HuVo4P6dSQH0hF-wnQarX7iVeFc',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'caixa-500-litros-fortlev',
    name: 'Caixa 500 litros Fortlev todos os tamanhos',
    categoryId: 'ferramentas',
    categoryName: 'Diversidades',
    description: 'Caixa d\'água Fortlev 500 litros e opções em todos os tamanhos. Vedação total, fácil instalação e durabilidade garantida.',
    specs: ['Polietileno de Alta Densidade', 'Tampa com Trava Rápida', 'Todas as capacidades disponíveis'],
    priceFormatted: 'Sob Orçamento Atacadão',
    badge: 'Líder em Vendas',
    image: 'https://lh3.googleusercontent.com/d/1tHiV_WcsAO-iTHcPb5q80o1JebP_D0R2',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'enxada-tramontina-cabo',
    name: 'Enxada Tramontina\nC/ cabo',
    categoryId: 'ferramentas',
    categoryName: 'Diversidades',
    description: 'Enxada Tramontina temperada completa com cabo de madeira reforçado para preparação de massas, escavação e jardinagem.',
    specs: ['Aço Carbono Especial Temperado', 'Cabo de Madeira de Reflorestamento', 'Excelente Fio e Balanceamento'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/1CkCmz7DIoSCX7Jf6X1YgirufWLzgbR0r',
    inStock: true,
    unit: 'Unidade'
  },
  {
    id: 'epis-em-geral',
    name: "Epi's em geral",
    categoryId: 'ferramentas',
    categoryName: 'Diversidades',
    description: 'Linha completa de Equipamentos de Proteção Individual (EPIs) para obras: capacetes, luvas, óculos de proteção, abafadores e botas.',
    specs: ['Certificado de Aprovação (CA)', 'Máxima Segurança na Obra', 'Diversos Tamanhos e Modelos'],
    priceFormatted: 'Sob Orçamento Atacadão',
    image: 'https://lh3.googleusercontent.com/d/18cpHckmllZcFo9LdrKgL2YhENp_Lhm_n',
    inStock: true,
    unit: 'Variados'
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Construindo Sonhos com Solidez.',
    highlight: 'Estrutura & Alicerce',
    description: 'A fundação da sua obra exige máxima procedência. Cimento, aço, tubagens e impermeabilização com condições direto do atacadão para Goiânia e região.',
    badge: 'ESSENCIAIS PARA SUA OBRA',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Explorar Produtos',
    categoryLink: 'hidraulica' as const
  },
  {
    id: 2,
    title: 'Do Alicerce ao Acabamento.',
    highlight: 'Qualidade & Economia',
    description: 'Encontre opções para todos os detalhes da sua casa, incluindo louças sanitárias, torneiras, iluminação LED e tintas, com variedade de produtos para diferentes projetos e necessidades.',
    badge: 'QUALIDADE & DIVERSIDADE',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Explorar Produtos',
    categoryLink: 'loucas' as const
  },
  {
    id: 3,
    title: 'As Melhores Marcas, o Melhor Preço.',
    highlight: 'Preço Direto de Atacado',
    description: 'Trabalhamos com diversas marcas de materias de construção. Atendimento especializado com frete agilizado para Goiânia e região metropolitana.',
    badge: 'PARCELAMOS EM ATÉ 12X',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Explorar Produtos',
    categoryLink: 'tintas' as const
  }
];

export const BRANDS = [
  { name: 'Tigre', logoText: 'TIGRE', category: 'Tubos & Conexões' },
  { name: 'Suvinil', logoText: 'SUVINIL', category: 'Tintas Premium' },
  { name: 'Bosch', logoText: 'BOSCH', category: 'Ferramentas Laser' },
  { name: 'Deca', logoText: 'DECA', category: 'Louças & Metais' },
  { name: 'Vedacit', logoText: 'VEDACIT', category: 'Impermeabilização' },
  { name: 'SIL', logoText: 'SIL', category: 'Fios & Cabos' },
  { name: 'Docol', logoText: 'DOCOL', category: 'Metais Gourmet' },
  { name: 'Tramontina', logoText: 'TRAMONTINA PRO', category: 'Ferramentas' },
  { name: 'Quartzolit', logoText: 'QUARTZOLIT', category: 'Argamassas & Vedações' }
];
