/**
 * ============================================================================
 * RESPIRA VALENÇA — SCRIPT PRINCIPAL UNIFICADO (script.js)
 * Contém: Catálogo de Lugares, Galeria de Campo, Recomendador, Países do Mercosul,
 * Gráficos SVG da Pesquisa (n=30), Planejador de Folga e Microinterações.
 * ============================================================================
 */

/* 1. FOTOGRAFIAS DE CAMPO EXTRAÍDAS DO PDF DO PROJETO */
const VALENCA_FIELD_PHOTOS = [
  { id: 'foto-01', src: 'valenca-foto-01.jpg', title: 'Canteiros e Gramado — Jardim Velho', placeName: 'Praça Ademar Braga Guimarães', description: 'Gramado sombreado e canteiros circulares no Centro de Valença-BA.' },
  { id: 'foto-02', src: 'valenca-foto-02.jpg', title: 'Árvores Centenárias e Câmara Municipal', placeName: 'Praça Ademar Braga Guimarães', description: 'Sombra ampla sobre pedras portuguesas, com a Câmara Municipal ao fundo.' },
  { id: 'foto-03', src: 'valenca-foto-03.jpg', title: 'Pergolado de Madeira e Bancos', placeName: 'Praça da República (Jardim Novo)', description: 'Área requalificada com pergolado, bancos novos e parque infantil.' },
  { id: 'foto-04', src: 'valenca-foto-04.jpg', title: 'Monumento Histórico (Estátua de Ceres)', placeName: 'Praça Ademar Braga Guimarães', description: 'Estátua clássica do século XIX em frente ao casarão histórico verde.' },
  { id: 'foto-05', src: 'valenca-foto-05.jpg', title: 'Palmeiras e Sombra Natural', placeName: 'Praça Ademar Braga Guimarães', description: 'Jardins arborizados onde moradores descansam durante o dia.' },
  { id: 'foto-06', src: 'valenca-foto-06.jpg', title: 'Alameda Central e Ipê Florido', placeName: 'Praça Ademar Braga Guimarães', description: 'Passeio central pavimentado com ciclistas e vista para o casario histórico.' },
  { id: 'foto-07', src: 'valenca-foto-07.jpg', title: 'Movimento Cotidiano no Entorno', placeName: 'Centro de Valença', description: 'Bicicletas e árvores sombreadas nas bordas da praça central.' },
  { id: 'foto-08', src: 'valenca-foto-08.jpg', title: 'Gramado e Casarão Histórico Verde', placeName: 'Praça Ademar Braga Guimarães', description: 'Área verde com árvores frondosas em frente à arquitetura tradicional.' },
  { id: 'foto-09', src: 'valenca-foto-09.jpg', title: 'Calçadas de Pedra Portuguesa', placeName: 'Acesso Central às Praças', description: 'Calçada tradicional com mosaico português no centro comercial.' },
  { id: 'foto-10', src: 'valenca-foto-10.jpg', title: 'Mirante do Pescador e Marco Histórico', placeName: 'Mirante do Pescador (Orla)', description: 'Monumento aos pescadores artesanais, canoa e placa da Rota da Independência.' },
  { id: 'foto-11', src: 'valenca-foto-11.jpg', title: 'Vista dos Canteiros e Ipê Rosa', placeName: 'Praça Ademar Braga Guimarães', description: 'Desenho geométrico dos canteiros brancos e ipê florido no centro.' },
  { id: 'foto-12', src: 'valenca-foto-12.jpg', title: 'Orla Fluvial do Rio Una e Barcos', placeName: 'Orla do Rio Una / Cais', description: 'Vista contemplativa do Rio Una com barcos regionais e bicicletas.' }
];

/* 2. CATÁLOGO DE LUGARES DE LAZER EM VALENÇA-BA */
const VALENCA_PLACES = [
  {
    id: 'jardim-velho',
    name: 'Praça Ademar Braga Guimarães (Jardim Velho)',
    shortName: 'Jardim Velho',
    image: 'valenca-foto-06.jpg',
    gallery: ['valenca-foto-06.jpg', 'valenca-foto-02.jpg', 'valenca-foto-04.jpg', 'valenca-foto-01.jpg', 'valenca-foto-05.jpg', 'valenca-foto-08.jpg', 'valenca-foto-11.jpg'],
    categories: ['Praças e espaços públicos', 'Descanso e contemplação', 'Natureza', 'Cultura e turismo'],
    description: 'Praça histórica mais arborizada do centro de Valença, com sombra abundante, estátua oitocentista de Ceres e brisa do Rio Una.',
    address: 'Praça Ademar Braga Guimarães, Centro, Valença - BA',
    activities: ['Descanso na sombra', 'Leitura', 'Conversa ao ar livre', 'Passeio histórico'],
    environmentCharacteristics: 'Árvores frondosas, canteiros elevados e proximidade com o cais fluvial.',
    accessCost: '100% Gratuito',
    accessibilityInfo: 'Passeios planos no entorno e escadarias/desníveis entre patamares internos.',
    photoCredit: 'Acervo de Campo — Turma 83631 (IFBA)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+Ademar+Braga+Guimar%C3%A3es+Valen%C3%A7a+Bahia',
    tags: { tempo: ['ate_1h', '1_a_3h'], atividade: ['descansar', 'natureza', 'passear', 'socializar'], custo: ['gratuito', 'pouco', 'sem_preferencia'], periodoIdeal: 'Manhã ou fim de tarde (08h às 17h30)' }
  },
  {
    id: 'praca-da-republica',
    name: 'Praça da República (Jardim Novo)',
    shortName: 'Praça da República',
    image: 'valenca-foto-03.jpg',
    gallery: ['valenca-foto-03.jpg', 'valenca-foto-09.jpg'],
    categories: ['Praças e espaços públicos', 'Atividades ao ar livre', 'Descanso e contemplação'],
    description: 'Principal ponto de convivência do centro, requalificada com pergolados de madeira, bancos novos, iluminação LED e parque infantil.',
    address: 'Praça da República, Centro, Valença - BA',
    activities: ['Descanso no pergolado', 'Passeio em família', 'Lazer infantil', 'Encontro com amigos'],
    environmentCharacteristics: 'Piso nivelado, bancos modernos sob pergolado e lanchonetes no entorno.',
    accessCost: 'Gratuito (consumo opcional no entorno)',
    accessibilityInfo: 'Piso plano e requalificado nas áreas dos pergolados e calçadas.',
    photoCredit: 'Acervo de Campo — Turma 83631 (IFBA)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+da+Rep%C3%BAblica+Valen%C3%A7a+Bahia',
    tags: { tempo: ['ate_1h', '1_a_3h'], atividade: ['descansar', 'socializar', 'passear', 'caminhar'], custo: ['gratuito', 'pouco', 'sem_preferencia'], periodoIdeal: 'Manhã ou tarde (08h30 às 18h30)' }
  },
  {
    id: 'mirante-do-pescador',
    name: 'Mirante do Pescador (Cais do Rio Una)',
    shortName: 'Mirante do Pescador',
    image: 'valenca-foto-10.jpg',
    gallery: ['valenca-foto-10.jpg', 'valenca-foto-12.jpg'],
    categories: ['Cultura e turismo', 'Descanso e contemplação', 'Praças e espaços públicos'],
    description: 'Novo cartão-postal às margens do Rio Una com escultura em homenagem aos pescadores artesanais, canoa e quiosques gastronômicos.',
    address: 'Orla do Rio Una (em frente ao Jardim Velho), Centro, Valença - BA',
    activities: ['Contemplar o Rio Una', 'Fotografia', 'Lanche nos quiosques', 'Ver o pôr do sol'],
    environmentCharacteristics: 'Deck à beira-rio com guarda-corpo de madeira, brisa fresca e quiosques.',
    accessCost: 'Gratuito (quiosques pagos opcionais)',
    accessibilityInfo: 'Acesso plano pela calçada da orla central.',
    photoCredit: 'Acervo de Campo — Turma 83631 (IFBA)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mirante+do+Pescador+Pra%C3%A7a+Ademar+Braga+Guimar%C3%A3es+Valen%C3%A7a+Bahia',
    tags: { tempo: ['ate_1h', '1_a_3h'], atividade: ['descansar', 'passear', 'socializar', 'natureza'], custo: ['gratuito', 'pouco', 'sem_preferencia'], periodoIdeal: 'Fim de tarde (15h30 às 18h00)' }
  },
  {
    id: 'orla-rio-una',
    name: 'Orla Fluvial do Rio Una (Calçadão)',
    shortName: 'Orla do Rio Una',
    image: 'valenca-foto-12.jpg',
    gallery: ['valenca-foto-12.jpg', 'valenca-rio-una-ponte.jpg', 'valenca-camara.jpg'],
    categories: ['Atividades ao ar livre', 'Natureza', 'Descanso e contemplação'],
    description: 'Percurso ribeirinho que margeia o Rio Una, ligando o cais de barcos, casarões históricos e a ponte central. Ideal para caminhar e pedalar.',
    address: 'Rua Comendador Madureira e Av. Maçônica, Centro, Valença - BA',
    activities: ['Caminhada e corrida', 'Passeio de bicicleta', 'Alongamento', 'Contemplar os barcos'],
    environmentCharacteristics: 'Paisagem aberta à beira-rio com ventilação constante e vista histórica.',
    accessCost: '100% Gratuito',
    accessibilityInfo: 'Calçadão linear ao longo da margem fluvial.',
    photoCredit: 'Acervo de Campo (IFBA) & MandacaruFlor (Wikimedia Commons)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Orla+Rio+Una+Centro+Valen%C3%A7a+Bahia',
    tags: { tempo: ['ate_1h', '1_a_3h'], atividade: ['caminhar', 'natureza', 'descansar', 'passear'], custo: ['gratuito', 'pouco', 'sem_preferencia'], periodoIdeal: 'Manhã (06h30–08h30) ou tarde (16h–18h)' }
  },
  {
    id: 'mirante-do-amparo',
    name: 'Igreja e Mirante de Nossa Senhora do Amparo',
    shortName: 'Mirante do Amparo',
    image: 'valenca-amparo.jpg',
    gallery: ['valenca-amparo.jpg', 'valenca-mirante-amparo.jpg'],
    categories: ['Cultura e turismo', 'Descanso e contemplação', 'Natureza'],
    description: 'Marco histórico de 1801 no topo da colina do Amparo, oferecendo a vista panorâmica mais ampla de Valença, do Rio Una e dos manguezais.',
    address: 'Largo do Amparo, Bairro do Amparo, Valença - BA',
    activities: ['Vista panorâmica', 'Pôr do sol', 'Momento de silêncio', 'Turismo histórico'],
    environmentCharacteristics: 'Pátio elevado silencioso com bancos e vista em 180° da cidade.',
    accessCost: '100% Gratuito',
    accessibilityInfo: 'Topo de colina íngreme (acesso por veículo ou ladeira/escadaria); pátio superior plano.',
    photoCredit: 'Jcornelius & Swell73 (Wikimedia Commons, CC BY-SA 4.0)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Igreja+de+Nossa+Senhora+do+Amparo+Valen%C3%A7a+Bahia',
    tags: { tempo: ['1_a_3h', 'ate_1h'], atividade: ['passear', 'descansar', 'natureza'], custo: ['gratuito', 'pouco', 'sem_preferencia'], periodoIdeal: 'Tarde e pôr do sol (15h30 às 17h45)' }
  },
  {
    id: 'centro-cultura-olivia-barradas',
    name: 'Centro de Cultura Olívia Barradas e Biblioteca',
    shortName: 'Centro de Cultura',
    image: 'valenca-centro-cultura.jpg',
    gallery: ['valenca-centro-cultura.jpg'],
    categories: ['Cultura e turismo', 'Descanso e contemplação'],
    description: 'Principal espaço cultural público de Valença, abrigando teatro, oficinas artísticas, exposições e a Biblioteca Rui Barbosa.',
    address: 'Rua Maestro Barrinha, s/n, Bairro da Graça, Valença - BA',
    activities: ['Leitura na biblioteca', 'Teatro, música e dança', 'Oficinas e exposições'],
    environmentCharacteristics: 'Equipamento cultural arborizado com auditório e biblioteca pública.',
    accessCost: 'Biblioteca gratuita; eventos gratuitos ou a preços populares',
    accessibilityInfo: 'Edifício térreo com áreas amplas de circulação.',
    photoCredit: 'MandacaruFlor (Wikimedia Commons, CC BY-SA 4.0)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centro+de+Cultura+Ol%C3%ADvia+Barradas+Valen%C3%A7a+Bahia',
    tags: { tempo: ['1_a_3h', 'mais_3h'], atividade: ['passear', 'descansar', 'socializar'], custo: ['gratuito', 'pouco', 'sem_preferencia'], periodoIdeal: 'Horário comercial e agenda vespertina' }
  },
  {
    id: 'praia-do-guaibim',
    name: 'Praia do Guaibim (Litoral de Valença)',
    shortName: 'Praia do Guaibim',
    image: 'valenca-litoral-aereo.jpg',
    gallery: ['valenca-litoral-aereo.jpg'],
    categories: ['Natureza', 'Atividades ao ar livre', 'Descanso e contemplação'],
    description: 'Principal praia de Valença (a 17 km do centro pela BA-887), com extensa faixa de areia, mar aberto, coqueirais e a Praça São José.',
    address: 'Distrito do Guaibim (Rodovia BA-887), Valença - BA',
    activities: ['Banho de mar', 'Caminhada na areia', 'Folga em família', 'Lazer na Praça São José'],
    environmentCharacteristics: 'Orla marítima de 14 km, brisa oceânica, barracas e praça com pergolado.',
    accessCost: 'Praia gratuita (considerar transporte/consumo opcional)',
    accessibilityInfo: 'Calçadão e praça planos; faixa de areia apresenta barreiras para mobilidade reduzida.',
    photoCredit: 'Andrevruas (Wikimedia Commons, CC BY-SA 3.0)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Praia+do+Guaibim+Valen%C3%A7a+Bahia',
    tags: { tempo: ['mais_3h', '1_a_3h'], atividade: ['natureza', 'descansar', 'caminhar', 'socializar', 'passear'], custo: ['pouco', 'gratuito', 'sem_preferencia'], periodoIdeal: 'Dia de folga (08h00 às 16h30)' }
  }
];

/* 3. DADOS DOS PAÍSES DO MERCOSUL (BASE: PROTÓTIPO PPA 631) */
const MERCOSUL_COUNTRIES = [
  {
    id: 'brasil',
    name: 'Brasil',
    status: 'Estado Parte • Em reforma legislativa',
    limit: '8h/dia • 44h/sem',
    rest: '24h consecutivas (DSR)',
    flagSvg: `<svg viewBox="0 0 600 320" class="country-flag-art" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="320" fill="#1B6B3A"/>
      <polygon points="300,32 540,160 300,288 60,160" fill="#F3C623"/>
      <circle cx="300" cy="160" r="78" fill="#183B7A"/>
      <path d="M225 148 Q300 120 375 168" stroke="#FFFFFF" stroke-width="11" fill="none"/>
    </svg>`,
    marco: 'Constituição Federal de 1988 (Art. 7º, XIII) e CLT (Art. 67). Intervalo mínimo de 11h entre jornadas.',
    setores: 'Comércio varejista, supermercados, hotéis, restaurantes, limpeza e telemarketing (exceção 12x36 na saúde/portaria).',
    reforma: 'PEC nº 221/2019 aprovada na CCJ do Senado (02/09/2026) propondo transição para 40h semanais e 2 dias de folga, além da nova NR-1.'
  },
  {
    id: 'argentina',
    name: 'Argentina',
    status: 'Estado Parte • Reforma 2026',
    limit: '8h/dia • 48h/sem',
    rest: '35h contínuas (Sáb 13h–Dom)',
    flagSvg: `<svg viewBox="0 0 600 320" class="country-flag-art" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="107" fill="#68A8D8"/>
      <rect y="107" width="600" height="106" fill="#FFFFFF"/>
      <rect y="213" width="600" height="107" fill="#68A8D8"/>
      <circle cx="300" cy="160" r="28" fill="#E8A825"/>
    </svg>`,
    marco: 'Ley nº 11.544 e Ley de Contrato de Trabajo nº 20.744 (intervalo de 12h entre jornadas).',
    setores: 'Comércio e gastronomia (CCT 130/75 com franco compensatório); call center possui teto reduzido de 36h semanais.',
    reforma: 'Ley nº 27.802 (Modernización Laboral de 2026) ampliou banco de horas voluntário, mantendo o limite semanal e 35h de descanso.'
  },
  {
    id: 'uruguai',
    name: 'Uruguai',
    status: 'Estado Parte • Sistema Dual',
    limit: '44h (Comércio) • 48h (Indústria)',
    rest: '24h a 36h (Semana Inglesa)',
    flagSvg: `<svg viewBox="0 0 600 320" class="country-flag-art" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="320" fill="#FFFFFF"/>
      <rect y="35" width="600" height="35" fill="#1F5CA9"/>
      <rect y="105" width="600" height="35" fill="#1F5CA9"/>
      <rect y="175" width="600" height="35" fill="#1F5CA9"/>
      <rect y="245" width="600" height="35" fill="#1F5CA9"/>
      <rect width="210" height="175" fill="#FFFFFF"/>
      <circle cx="105" cy="88" r="36" fill="#E8A825"/>
    </svg>`,
    marco: 'Ley 5.350/1915 (Indústria: 48h e 24h de descanso) e Decreto-Ley 14.320/1974 (Comércio e Serviços: 44h e 36h de descanso).',
    setores: 'Alta cobertura sindical (~95% via Consejos de Salarios); comércio alterna folgas para garantir domingos livres ou 48h contínuas.',
    reforma: 'Sindicatos (FUECYS) e categorias discutem redução gradual para 40h semanais e regimes alternados.'
  },
  {
    id: 'paraguai',
    name: 'Paraguai',
    status: 'Estado Parte • Alta Informalidade',
    limit: '8h/dia • 48h/sem (Diurno)',
    rest: '24h consecutivas',
    flagSvg: `<svg viewBox="0 0 600 320" class="country-flag-art" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="107" fill="#C8322B"/>
      <rect y="107" width="600" height="106" fill="#FFFFFF"/>
      <rect y="213" width="600" height="107" fill="#1C4796"/>
      <circle cx="300" cy="160" r="28" fill="none" stroke="#2D6A4F" stroke-width="6"/>
      <circle cx="300" cy="160" r="9" fill="#E8A825"/>
    </svg>`,
    marco: 'Código del Trabajo (Ley nº 213/1993). Jornada noturna limitada a 7h/dia (42h/sem) e mista a 7,5h/dia (45h/sem).',
    setores: 'Comércio, gastronomia, transporte e delivery (onde há sobrejornadas de 12h a 16h).',
    reforma: 'Cerca de 7 em cada 10 trabalhadores na informalidade (OIT) e média real de 52h semanais; projetos de 40h seguem paralisados.'
  },
  {
    id: 'bolivia',
    name: 'Bolívia',
    status: 'Estado Parte Recente',
    limit: '48h (Homens) • 40h (Mulheres)',
    rest: '1 dia completo (Domingo)',
    flagSvg: `<svg viewBox="0 0 600 320" class="country-flag-art" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="107" fill="#C8322B"/>
      <rect y="107" width="600" height="106" fill="#F2C824"/>
      <rect y="213" width="600" height="107" fill="#1E7A3B"/>
    </svg>`,
    marco: 'Ley General del Trabajo (Art. 46, de 1942). Jornada noturna máxima de 7h/dia e teto histórico de 40h diurnas para mulheres e menores.',
    setores: 'Gastronomia, hotelaria, saúde, transporte público e vigilância (com descanso compensatório na semana).',
    reforma: 'Forte informalidade (~85% em 2023), dificultando na prática a fiscalização do limite legal e o pagamento de horas extras.'
  }
];

/* 4. DADOS CONSOLIDADOS DA PESQUISA DE CAMPO (n = 30 — CAMPO PPA 631) */
const PESQUISA_VALENCA_DATA = {
  amostraTotal: 30,
  faixaEtaria: [
    { label: 'Menos de 18 anos', count: 1, pct: 3.3, color: '#68B0C6' },
    { label: '18 a 29 anos', count: 13, pct: 43.3, color: '#1B4332' },
    { label: '30 a 44 anos', count: 5, pct: 16.7, color: '#2D6A4F' },
    { label: '45 a 59 anos', count: 7, pct: 23.3, color: '#52B788' },
    { label: '60 anos ou mais', count: 4, pct: 13.3, color: '#D89B3C' }
  ],
  frequenciaUtilizacao: [
    { label: 'Todos os dias', count: 0, pct: 0.0, color: '#84C39E' },
    { label: 'Algumas vezes/semana', fullLabel: 'Algumas vezes por semana', count: 3, pct: 10.0, color: '#40916C' },
    { label: 'Finais de semana', fullLabel: 'Aos finais de semana', count: 9, pct: 30.0, color: '#2A8FB4' },
    { label: 'Algumas vezes/mês', fullLabel: 'Algumas vezes por mês', count: 2, pct: 6.7, color: '#D89B3C' },
    { label: 'Raramente', fullLabel: 'Raramente', count: 14, pct: 46.7, color: '#C87D20' },
    { label: 'Nunca', fullLabel: 'Nunca', count: 2, pct: 6.7, color: '#B84233' }
  ],
  utilizacaoEspacos: [
    { label: 'Sim', count: 10, pct: 33.3, color: '#2D6A4F' },
    { label: 'Não', count: 20, pct: 66.7, color: '#B84233' }
  ],
  dificuldadesAcessoBinario: [
    { label: 'Sim, enfrenta dificuldades', count: 18, pct: 60.0, color: '#C87D20' },
    { label: 'Não enfrenta', count: 12, pct: 40.0, color: '#2D6A4F' }
  ],
  principaisDificuldadesMencoes: [
    { label: 'Falta de segurança', mentions: 11, color: '#B84233' },
    { label: 'Falta de estrutura ou equipamentos', mentions: 8, color: '#C87D20' },
    { label: 'Cansaço após trabalho ou estudos', mentions: 8, color: '#1B4332' },
    { label: 'Falta de tempo', mentions: 5, color: '#2A8FB4' },
    { label: 'Falta de transporte / deslocamento', mentions: 4, color: '#40916C' },
    { label: 'Distância da residência', mentions: 2, color: '#62786D' },
    { label: 'Falta de acessibilidade', mentions: 2, color: '#62786D' },
    { label: 'Horários incompatíveis', mentions: 2, color: '#62786D' },
    { label: 'Não enfrenta dificuldades', mentions: 2, color: '#84C39E' }
  ],
  atendimentoNecessidades: [
    { label: 'Sim, totalmente', count: 1, pct: 3.3, color: '#2D6A4F' },
    { label: 'Sim, parcialmente', count: 14, pct: 46.7, color: '#D89B3C' },
    { label: 'Não', count: 13, pct: 43.3, color: '#B84233' },
    { label: 'Não sabe responder', count: 2, pct: 6.7, color: '#8A9A90' }
  ],
  avaliacaoEstrutura: [
    { aspecto: 'Iluminação', ruim: 9, regular: 7, bom: 9, otimo: 1, naoSeAplica: 4 },
    { aspecto: 'Limpeza', ruim: 8, regular: 8, bom: 10, otimo: 1, naoSeAplica: 3 },
    { aspecto: 'Bancos', ruim: 10, regular: 6, bom: 10, otimo: 1, naoSeAplica: 3 },
    { aspecto: 'Banheiros', ruim: 15, regular: 4, bom: 4, otimo: 1, naoSeAplica: 6 },
    { aspecto: 'Equipamentos de lazer', ruim: 12, regular: 7, bom: 6, otimo: 1, naoSeAplica: 4 }
  ],
  segurancaComparativo: {
    dia: [
      { label: 'Sim', count: 8, pct: 26.7, color: '#2D6A4F' },
      { label: 'Parcialmente', count: 12, pct: 40.0, color: '#D89B3C' },
      { label: 'Não', count: 10, pct: 33.3, color: '#B84233' }
    ],
    noite: [
      { label: 'Sim', count: 2, pct: 6.7, color: '#2D6A4F' },
      { label: 'Parcialmente', count: 5, pct: 16.7, color: '#D89B3C' },
      { label: 'Não', count: 23, pct: 76.7, color: '#B84233' }
    ]
  },
  fatoresDecisivosMencoes: [
    { label: 'Sensação de segurança', mentions: 17, color: '#1B4332' },
    { label: 'Proximidade / transporte fácil', mentions: 12, color: '#2D6A4F' },
    { label: 'Áreas verdes, sombra e natureza', mentions: 12, color: '#40916C' },
    { label: 'Gratuidade ou baixo custo', mentions: 5, color: '#2A8FB4' },
    { label: 'Acessibilidade', mentions: 4, color: '#D89B3C' },
    { label: 'Atividades físicas e esportivas', mentions: 1, color: '#62786D' },
    { label: 'Outro — venda de alimentos', mentions: 1, color: '#8A9A90' }
  ],
  formasDescobertaMencoes: [
    { label: 'Mapa com pontos próximos', mentions: 11, color: '#1B4332' },
    { label: 'Sugestões diárias ou semanais', mentions: 11, color: '#2A8FB4' },
    { label: 'Filtros por categoria', mentions: 9, color: '#40916C' },
    { label: 'Indicação após perguntas', mentions: 2, color: '#D89B3C' },
    { label: 'Outro', mentions: 0, color: '#8A9A90' }
  ]
};

/* ============================================================================
   MÓDULO 1: LUGARES, FILTROS, FAVORITOS E MODAL
   ============================================================================ */
const FAVORITES_STORAGE_KEY = 'respira_valenca_favorites_v1';
let placesState = {
  selectedCategory: 'todos',
  searchQuery: '',
  onlyFavorites: false,
  viewMode: 'grid',
  favorites: loadFavorites()
};

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(placesState.favorites));
  } catch (e) { }
  updateFavoriteCounters();
}

function toggleFavorite(placeId) {
  const idx = placesState.favorites.indexOf(placeId);
  if (idx === -1) placesState.favorites.push(placeId);
  else placesState.favorites.splice(idx, 1);
  saveFavorites();
  renderPlaces();
}

function updateFavoriteCounters() {
  const count = placesState.favorites.length;
  const badge = document.getElementById('favCountBadge');
  const filterCount = document.getElementById('filterFavCount');
  const filterFavBtn = document.getElementById('filterFavoritesBtn');
  if (badge) badge.textContent = String(count);
  if (filterCount) filterCount.textContent = `(${count})`;
  if (filterFavBtn) {
    filterFavBtn.classList.toggle('active', placesState.onlyFavorites);
    filterFavBtn.setAttribute('aria-pressed', placesState.onlyFavorites ? 'true' : 'false');
  }
}

function normalizeText(str) {
  return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function renderPlaces() {
  const container = document.getElementById('placesContainer');
  const countText = document.getElementById('placesCountText');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  if (!container) return;

  const query = normalizeText(placesState.searchQuery.trim());
  const filtered = VALENCA_PLACES.filter((p) => {
    if (placesState.onlyFavorites && !placesState.favorites.includes(p.id)) return false;
    if (placesState.selectedCategory !== 'todos' && !p.categories.includes(placesState.selectedCategory)) return false;
    if (query) {
      const hay = normalizeText([p.name, p.description, p.address, p.activities.join(' '), p.categories.join(' ')].join(' '));
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const hasFilter = placesState.selectedCategory !== 'todos' || query !== '' || placesState.onlyFavorites;
  if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', query === '');
  if (resetBtn) resetBtn.classList.toggle('hidden', !hasFilter);
  if (countText) {
    countText.textContent = hasFilter
      ? `Exibindo ${filtered.length} de ${VALENCA_PLACES.length} lugares`
      : `Exibindo todos os ${VALENCA_PLACES.length} espaços de lazer de Valença`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:2.5rem;background:#fff;border-radius:14px;">
        <p style="margin-bottom:0.85rem;color:var(--text-secondary);">Nenhum lugar encontrado para esse filtro.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="emptyResetBtn">Mostrar todos</button>
      </div>
    `;
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);
    return;
  }

  container.innerHTML = filtered.map((place) => {
    const isFav = placesState.favorites.includes(place.id);
    return `
      <article class="place-card">
        <div class="place-card-media">
          <img src="${place.image}" alt="${place.name}" class="place-card-img" loading="lazy">
          <div class="place-card-badges">
            <span class="cost-badge">${place.accessCost}</span>
          </div>
          <button type="button" class="fav-btn ${isFav ? 'is-favorite' : ''}" data-fav-id="${place.id}" aria-label="Favoritar ${place.shortName}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="place-card-body">
          <div class="place-categories-row">
            ${place.categories.slice(0, 2).map((c) => `<span class="cat-tag">${c}</span>`).join('')}
          </div>
          <h3 class="place-card-title">${place.name}</h3>
          <p class="place-location">📍 ${place.address}</p>
          <p class="place-description">${place.description}</p>

          <div class="activities-chips">
            ${place.activities.map((a) => `<span class="activity-pill">${a}</span>`).join('')}
          </div>

          <div class="place-card-footer">
            <a href="${place.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-maps">Ver localização</a>
            <button type="button" class="btn-details" data-open-modal="${place.id}">Detalhes &amp; Fotos</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function resetAllFilters() {
  placesState.selectedCategory = 'todos';
  placesState.searchQuery = '';
  placesState.onlyFavorites = false;
  const searchInput = document.getElementById('placeSearchInput');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('#categoryFilters .category-chip').forEach((chip) => {
    const isAll = chip.getAttribute('data-category') === 'todos';
    chip.classList.toggle('active', isAll);
    chip.setAttribute('aria-selected', isAll ? 'true' : 'false');
  });
  updateFavoriteCounters();
  renderPlaces();
}

function openPlaceModal(placeId) {
  const place = VALENCA_PLACES.find((p) => p.id === placeId);
  const backdrop = document.getElementById('placeModalBackdrop');
  const content = document.getElementById('placeModalContent');
  if (!place || !backdrop || !content) return;

  content.innerHTML = `
    <span class="section-eyebrow">${place.categories.join(' • ')}</span>
    <h2 id="modalPlaceTitle" style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:0.3rem;">${place.name}</h2>
    <p style="font-size:0.86rem;color:var(--color-river-700);font-weight:600;margin-bottom:0.75rem;">${place.address}</p>
    <div class="modal-gallery-strip">
      ${place.gallery.map((src, i) => `<img src="${src}" alt="${place.name} - Foto ${i + 1}" loading="lazy">`).join('')}
    </div>
    <p style="font-size:0.92rem;color:var(--text-secondary);margin-bottom:0.9rem;">${place.description}</p>
    <div style="background:var(--color-sand-50);padding:0.85rem 1rem;border-radius:10px;font-size:0.84rem;margin-bottom:1rem;display:grid;gap:0.35rem;">
      <div><strong>Atividades:</strong> ${place.activities.join(', ')}.</div>
      <div><strong>Ambiente:</strong> ${place.environmentCharacteristics}</div>
      <div><strong>Acesso:</strong> ${place.accessCost}</div>
      <div><strong>Acessibilidade:</strong> ${place.accessibilityInfo}</div>
      <div><strong>Crédito Fotográfico:</strong> ${place.photoCredit}</div>
    </div>
    <a href="${place.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Abrir no Google Maps</a>
  `;
  backdrop.classList.remove('hidden');
}

function closePlaceModal() {
  document.getElementById('placeModalBackdrop')?.classList.add('hidden');
}

function renderFieldGallery() {
  const grid = document.getElementById('fieldGalleryGrid');
  if (!grid) return;
  grid.innerHTML = VALENCA_FIELD_PHOTOS.map((item, idx) => `
    <div class="gallery-thumb-card" data-photo-idx="${idx}">
      <img src="${item.src}" alt="${item.description}" loading="lazy">
      <div class="gallery-thumb-caption">
        <strong>Foto ${String(idx + 1).padStart(2, '0')} — ${item.title}</strong>
        <span>${item.placeName}</span>
      </div>
    </div>
  `).join('');
}

/* ============================================================================
   MÓDULO 2: RENDERIZAÇÃO DOS PAÍSES DO MERCOSUL
   ============================================================================ */
function renderMercosulSection() {
  const grid = document.getElementById('mercosulGrid');
  if (!grid) return;

  grid.innerHTML = MERCOSUL_COUNTRIES.map((c) => `
    <article class="country-card">
      <div class="country-banner">
        ${c.flagSvg}
        <div class="country-banner-overlay"></div>
        <div class="country-banner-content">
          <h3 class="country-title">${c.name}</h3>
          <span class="country-status-tag">${c.status}</span>
        </div>
      </div>
      <div class="country-body">
        <div class="country-metrics">
          <div class="c-metric">
            <span>Jornada Máxima</span>
            <strong>${c.limit}</strong>
          </div>
          <div class="c-metric">
            <span>Descanso Semanal</span>
            <strong>${c.rest}</strong>
          </div>
        </div>
        <div class="country-info-list">
          <p><strong>Marco Legal:</strong> ${c.marco}</p>
          <p><strong>Setores Principais:</strong> ${c.setores}</p>
          <p><strong>Situação e Debate:</strong> ${c.reforma}</p>
        </div>
      </div>
    </article>
  `).join('');
}

/* ============================================================================
   MÓDULO 3: RECOMENDADOR INTERATIVO ("QUAL LAZER COMBINA COM SEU MOMENTO?")
   ============================================================================ */
function renderRecommendationResults(tempo, atividade, custo, shouldScroll = false) {
  const container = document.getElementById('recommendationResults');
  if (!container) return;

  const scored = VALENCA_PLACES.map((place) => {
    let score = 0;
    const reasons = [];
    if (place.tags.tempo.includes(tempo)) {
      score += 40;
      reasons.push('Compatível com seu tempo disponível.');
    }
    const actIdx = place.tags.atividade.indexOf(atividade);
    if (actIdx !== -1) {
      score += actIdx === 0 ? 45 : 35;
      reasons.push('Combina com a atividade escolhida.');
    }
    if (custo === 'gratuito' && place.tags.custo[0] === 'gratuito') {
      score += 20;
      reasons.push('Acesso 100% gratuito.');
    } else if (custo !== 'gratuito') {
      score += 15;
    }
    return { place, score, matchesAct: actIdx !== -1, reasons };
  });

  const results = scored
    .filter((i) => i.matchesAct || i.score >= 55)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  container.innerHTML = `
    <div class="rec-results-box">
      <div class="rec-results-header">
        <h3 style="font-family:var(--font-display);font-size:1.25rem;">Lugares recomendados para seu momento</h3>
        <a href="#planejador" class="btn btn-secondary btn-sm">Montar Roteiro</a>
      </div>
      <div class="rec-results-grid">
        ${results.map((item, idx) => `
          <article class="rec-match-card">
            <div class="rec-match-media">
              <img src="${item.place.image}" alt="${item.place.name}" loading="lazy">
              <span class="match-score-pill">${idx === 0 ? 'Melhor Opção' : `Sugestão #${idx + 1}`}</span>
            </div>
            <div class="rec-match-body">
              <h4 style="font-family:var(--font-display);font-size:1.08rem;">${item.place.name}</h4>
              <div class="rec-match-why">${item.reasons.join(' ')} (${item.place.tags.periodoIdeal})</div>
              <div style="margin-top:auto;display:flex;gap:0.45rem;">
                <a href="${item.place.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-maps">Ver localização</a>
                <button type="button" class="btn-details" data-rec-open="${item.place.id}">Fotos</button>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-rec-open]').forEach((btn) => {
    btn.addEventListener('click', () => openPlaceModal(btn.getAttribute('data-rec-open')));
  });

  if (shouldScroll) container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ============================================================================
   MÓDULO 4: GRÁFICOS INTERATIVOS EM SVG PURO (PESQUISA n = 30)
   ============================================================================ */
let tooltipEl = null;

function formatPct(num) {
  return Number(num).toFixed(1).replace('.0', '').replace('.', ',') + '%';
}

function bindTooltipEvents(container) {
  if (!container) return;
  if (!tooltipEl) tooltipEl = document.getElementById('chartTooltip');
  container.querySelectorAll('[data-tt-title]').forEach((el) => {
    const title = el.getAttribute('data-tt-title');
    const body = el.getAttribute('data-tt-body');
    el.addEventListener('mouseenter', (e) => {
      if (!tooltipEl) return;
      tooltipEl.innerHTML = `<strong>${title}</strong><div>${body}</div>`;
      tooltipEl.classList.remove('hidden');
      tooltipEl.style.left = `${Math.min(window.innerWidth - 250, e.clientX + 14)}px`;
      tooltipEl.style.top = `${Math.max(12, e.clientY - 18)}px`;
    });
    el.addEventListener('mousemove', (e) => {
      if (!tooltipEl) return;
      tooltipEl.style.left = `${Math.min(window.innerWidth - 250, e.clientX + 14)}px`;
      tooltipEl.style.top = `${Math.max(12, e.clientY - 18)}px`;
    });
    el.addEventListener('mouseleave', () => tooltipEl?.classList.add('hidden'));
  });
}

function renderFrequenciaChart() {
  const stage = document.getElementById('chartFrequencia');
  if (!stage) return;
  const items = PESQUISA_VALENCA_DATA.frequenciaUtilizacao;
  const maxPct = 55;
  const svgW = 600, svgH = 250, padL = 38, padR = 14, padT = 24, padB = 50;
  const chartW = svgW - padL - padR, chartH = svgH - padT - padB;
  const slotW = chartW / items.length, barW = Math.min(48, slotW * 0.56);

  const bars = items.map((item, i) => {
    const x = padL + i * slotW + (slotW - barW) / 2;
    const bh = Math.max(4, (item.pct / maxPct) * chartH);
    const y = padT + chartH - bh;
    const parts = item.label.split('/');
    return `
      <g class="chart-bar-interactive" data-tt-title="${item.fullLabel || item.label}" data-tt-body="${item.count} pessoas (${formatPct(item.pct)})">
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="5" fill="${item.color}" />
        <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#172920">${item.count} (${formatPct(item.pct)})</text>
        <text x="${x + barW / 2}" y="${padT + chartH + 16}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3E5449">
          ${parts[0]}${parts[1] ? `<tspan x="${x + barW / 2}" dy="12">/${parts[1]}</tspan>` : ''}
        </text>
      </g>
    `;
  });

  stage.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${svgW} ${svgH}">
      <line x1="${padL}" y1="${padT + chartH}" x2="${svgW - padR}" y2="${padT + chartH}" stroke="#C8B99B" stroke-width="1.5" />
      ${bars.join('')}
    </svg>
  `;
  bindTooltipEvents(stage);
}

function renderDonutChart(mode = 'utilizacao') {
  const stage = document.getElementById('chartDonut');
  const titleEl = document.getElementById('donutChartTitle');
  const subEl = document.getElementById('donutChartSubtitle');
  if (!stage) return;

  let dataset = PESQUISA_VALENCA_DATA.utilizacaoEspacos;
  let centerTop = '66,7%', centerSub = 'Não usam (20)';

  if (mode === 'dificuldade') {
    dataset = PESQUISA_VALENCA_DATA.dificuldadesAcessoBinario;
    centerTop = '60%'; centerSub = 'Com dificuldade (18)';
    if (titleEl) titleEl.textContent = 'Dificuldades de acesso ao lazer';
    if (subEl) subEl.textContent = '3.1. Enfrenta dificuldades para acessar os espaços?';
  } else if (mode === 'atendimento') {
    dataset = PESQUISA_VALENCA_DATA.atendimentoNecessidades;
    centerTop = '46,7%'; centerSub = 'Parcialmente (14)';
    if (titleEl) titleEl.textContent = 'Os espaços atendem à população?';
    if (subEl) subEl.textContent = '3.3. Os espaços públicos atendem às necessidades?';
  } else if (mode === 'perfil') {
    dataset = PESQUISA_VALENCA_DATA.faixaEtaria;
    centerTop = '43,3%'; centerSub = '18 a 29 anos (13)';
    if (titleEl) titleEl.textContent = 'Faixa etária dos entrevistados';
    if (subEl) subEl.textContent = '1.1. Perfil etário dos 30 entrevistados';
  } else {
    if (titleEl) titleEl.textContent = 'Utilização dos espaços públicos';
    if (subEl) subEl.textContent = '2.2. Costuma realizar lazer nos espaços públicos?';
  }

  const r = 64, cx = 95, cy = 95, circ = 2 * Math.PI * r;
  let acc = 0;
  const slices = dataset.map((item) => {
    const frac = item.count / 30;
    const dash = frac * circ;
    const offset = -acc * circ;
    acc += frac;
    return `<circle class="chart-slice-interactive" cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="${item.color}" stroke-width="25" stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${offset}" transform="rotate(-90 ${cx} ${cy})" data-tt-title="${item.label}" data-tt-body="${item.count} pessoas (${formatPct(item.pct)})"/>`;
  });

  const legend = dataset.map((item) => `
    <div style="display:flex;justify-content:space-between;padding:0.28rem 0;border-bottom:1px solid #F0ECE1;font-size:0.8rem;">
      <span style="display:inline-flex;align-items:center;gap:0.4rem;"><i class="legend-swatch" style="background:${item.color}"></i>${item.label}</span>
      <strong>${item.count} (${formatPct(item.pct)})</strong>
    </div>
  `).join('');

  stage.innerHTML = `
    <div style="display:grid;grid-template-columns:175px 1fr;gap:0.85rem;align-items:center;">
      <svg viewBox="0 0 190 190" style="width:100%;max-width:175px;margin:0 auto;">
        ${slices.join('')}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-family="Fraunces, serif" font-size="20" font-weight="700" fill="#172920">${centerTop}</text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10" font-weight="600" fill="#62786D">${centerSub}</text>
      </svg>
      <div>${legend}</div>
    </div>
  `;
  bindTooltipEvents(stage);
}

function renderHorizontalMentionsChart(containerId, items, maxDomain) {
  const stage = document.getElementById(containerId);
  if (!stage) return;
  stage.innerHTML = items.map((item) => {
    const w = maxDomain > 0 ? Math.max(item.mentions > 0 ? 4 : 0, (item.mentions / maxDomain) * 100) : 0;
    return `
      <div class="chart-bar-interactive" style="margin-bottom:0.55rem;" data-tt-title="${item.label}" data-tt-body="${item.mentions} menções registradas">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.18rem;">
          <span>${item.label}</span>
          <strong>${item.mentions} ${item.mentions === 1 ? 'menção' : 'menções'}</strong>
        </div>
        <div style="height:10px;background:#EFECE2;border-radius:999px;overflow:hidden;">
          <div style="height:100%;width:${w}%;background:${item.color};border-radius:999px;"></div>
        </div>
      </div>
    `;
  }).join('');
  bindTooltipEvents(stage);
}

function renderSegurancaComparativo() {
  const stage = document.getElementById('chartSeguranca');
  if (!stage) return;
  const { dia, noite } = PESQUISA_VALENCA_DATA.segurancaComparativo;

  function buildBar(title, arr) {
    return `
      <div style="margin-bottom:1rem;background:#FCFBF7;padding:0.85rem;border-radius:10px;border:1px solid #EDE7D8;">
        <div style="font-weight:700;font-size:0.88rem;margin-bottom:0.4rem;">${title}</div>
        <div style="display:flex;height:30px;border-radius:6px;overflow:hidden;margin-bottom:0.45rem;">
          ${arr.map((i) => `
            <div class="chart-bar-interactive" style="width:${i.pct}%;background:${i.color};color:#fff;font-size:0.74rem;font-weight:700;display:flex;align-items:center;justify-content:center;" data-tt-title="${title}: ${i.label}" data-tt-body="${i.count} pessoas (${formatPct(i.pct)})">
              ${i.pct >= 14 ? `${i.count} (${formatPct(i.pct)})` : ''}
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:0.75rem;font-size:0.76rem;color:#3E5449;">
          ${arr.map((i) => `<span><strong style="color:${i.color}">${i.label}:</strong> ${i.count} (${formatPct(i.pct)})</span>`).join('')}
        </div>
      </div>
    `;
  }

  stage.innerHTML = buildBar('Durante o Dia (5.1)', dia) + buildBar('Durante a Noite (5.2)', noite);
  bindTooltipEvents(stage);
}

function renderEstruturaChart() {
  const stage = document.getElementById('structChartView');
  if (!stage) return;
  const cats = [
    { key: 'ruim', label: 'Ruim', color: '#B84233' },
    { key: 'regular', label: 'Regular', color: '#D89B3C' },
    { key: 'bom', label: 'Bom', color: '#2D6A4F' },
    { key: 'otimo', label: 'Ótimo', color: '#2A8FB4' },
    { key: 'naoSeAplica', label: 'Não se aplica', color: '#9BA8A0' }
  ];
  const rows = PESQUISA_VALENCA_DATA.avaliacaoEstrutura;
  const svgW = 820, svgH = 250, padL = 36, padR = 16, padT = 22, padB = 42;
  const chartW = svgW - padL - padR, chartH = svgH - padT - padB, maxVal = 17;
  const groupW = chartW / rows.length, innerW = groupW * 0.78, barW = innerW / cats.length - 3;

  const groups = rows.map((row, rIdx) => {
    const gStart = padL + rIdx * groupW + (groupW - innerW) / 2;
    const bars = cats.map((c, cIdx) => {
      const val = row[c.key];
      const bh = Math.max(3, (val / maxVal) * chartH);
      const x = gStart + cIdx * (barW + 3), y = padT + chartH - bh;
      return `
        <g class="chart-bar-interactive" data-tt-title="${row.aspecto}: ${c.label}" data-tt-body="${val} de 30 entrevistados">
          <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="${c.color}"/>
          <text x="${x + barW / 2}" y="${y - 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#172920">${val}</text>
        </g>
      `;
    }).join('');
    return `<g>${bars}<text x="${padL + rIdx * groupW + groupW / 2}" y="${padT + chartH + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#172920">${row.aspecto}</text></g>`;
  });

  stage.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${svgW} ${svgH}">
      <line x1="${padL}" y1="${padT + chartH}" x2="${svgW - padR}" y2="${padT + chartH}" stroke="#C8B99B" stroke-width="1.5"/>
      ${groups.join('')}
    </svg>
    <div class="chart-legend-row">
      ${cats.map((c) => `<span class="legend-item"><i class="legend-swatch" style="background:${c.color}"></i><strong>${c.label}</strong></span>`).join('')}
    </div>
  `;
  bindTooltipEvents(stage);
}

/* ============================================================================
   MÓDULO 5: PLANEJADOR "MEU DIA DE FOLGA"
   ============================================================================ */
let itineraryItems = [];

function buildItineraryTemplate(time, style, budget) {
  const slots = [];
  if (style === 'praia') {
    slots.push({ time: '08:30', title: 'Manhã de sol e caminhada na Praia do Guaibim', description: 'Faixa de areia extensa e mar aberto para descompressão.', placeId: 'praia-do-guaibim', meta: 'Acesso gratuito à praia' });
    slots.push({ time: '11:00', title: 'Descanso nos pergolados da Praça São José', description: 'Sombra tranquila na praça revitalizada do Guaibim.', placeId: 'praia-do-guaibim', meta: 'Espaço público gratuito' });
    if (time === 'dia_inteiro') slots.push({ time: '16:15', title: 'Entardecer no Mirante do Pescador', description: 'Pausa final à beira do Rio Una no retorno ao centro.', placeId: 'mirante-do-pescador', meta: 'Orla Central' });
    return slots;
  }

  slots.push({ time: '09:00', title: 'Caminhada leve e brisa na Orla Fluvial do Rio Una', description: 'Movimento suave à beira-rio observando as embarcações.', placeId: 'orla-rio-una', meta: '100% Gratuito' });
  slots.push({ time: '10:30', title: 'Descanso no Jardim Velho ou Praça da República', description: 'Sombra das árvores centenárias ou bancos sob o pergolado.', placeId: style === 'descanso' ? 'jardim-velho' : 'praca-da-republica', meta: 'Praça pública gratuita' });

  if (time !== 'curto') {
    slots.push({ time: '12:00', title: 'Almoço tranquilo e pausa sem pressa', description: budget === 'gratuito' ? 'Refeição em casa sem correria.' : 'Lanche ou almoço nos quiosques do Mirante do Pescador.', placeId: budget === 'gratuito' ? null : 'mirante-do-pescador', meta: budget === 'gratuito' ? 'Sem custo' : 'Gasto baixo opcional' });
    slots.push({ time: '15:00', title: 'Momento de descanso livre e desconexão', description: 'Tempo para cochilo, leitura ou convívio familiar.', placeId: null, meta: 'Recuperação do sono' });
  }
  if (time === 'dia_inteiro') {
    slots.push({ time: '16:30', title: 'Pôr do sol no Mirante de Nossa Senhora do Amparo', description: 'Vista panorâmica de Valença antes do anoitecer.', placeId: 'mirante-do-amparo', meta: 'Mirante gratuito' });
  }
  return slots;
}

function renderTimeline() {
  const timelineEl = document.getElementById('itineraryTimeline');
  if (!timelineEl) return;
  if (itineraryItems.length === 0) {
    timelineEl.innerHTML = `<li style="padding:1.2rem;text-align:center;color:var(--text-muted);">Roteiro vazio. Clique em "Atualizar Roteiro" ao lado.</li>`;
    return;
  }
  timelineEl.innerHTML = itineraryItems.map((item, idx) => {
    const place = item.placeId ? VALENCA_PLACES.find((p) => p.id === item.placeId) : null;
    return `
      <li class="timeline-item">
        <div class="timeline-time">${item.time.replace(':', 'h')}</div>
        <div class="timeline-content">
          <h4>${item.title}</h4>
          <p>${item.description}</p>
          <span class="timeline-meta">${item.meta}${place ? ` • <a href="${place.mapsUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">Mapa</a>` : ''}</span>
        </div>
        <div class="timeline-controls no-print">
          <button type="button" class="slot-action-btn" data-move-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Subir">↑</button>
          <button type="button" class="slot-action-btn" data-move-down="${idx}" ${idx === itineraryItems.length - 1 ? 'disabled' : ''} title="Descer">↓</button>
          <button type="button" class="slot-action-btn" data-remove-slot="${idx}" title="Remover">✕</button>
        </div>
      </li>
    `;
  }).join('');
}

/* ============================================================================
   INICIALIZAÇÃO GERAL DO SITE
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Lugares e Galeria
  updateFavoriteCounters();
  renderPlaces();
  renderFieldGallery();
  renderMercosulSection();

  document.getElementById('placeSearchInput')?.addEventListener('input', (e) => {
    placesState.searchQuery = e.target.value;
    renderPlaces();
  });
  document.getElementById('clearSearchBtn')?.addEventListener('click', () => {
    placesState.searchQuery = '';
    const inp = document.getElementById('placeSearchInput');
    if (inp) inp.value = '';
    renderPlaces();
  });

  document.getElementById('categoryFilters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.category-chip');
    if (!btn) return;
    placesState.selectedCategory = btn.getAttribute('data-category');
    document.querySelectorAll('#categoryFilters .category-chip').forEach((c) => {
      c.classList.toggle('active', c === btn);
      c.setAttribute('aria-selected', c === btn ? 'true' : 'false');
    });
    renderPlaces();
  });

  document.getElementById('filterFavoritesBtn')?.addEventListener('click', () => {
    placesState.onlyFavorites = !placesState.onlyFavorites;
    updateFavoriteCounters();
    renderPlaces();
  });
  document.getElementById('headerFavBtn')?.addEventListener('click', () => {
    placesState.onlyFavorites = true;
    updateFavoriteCounters();
    renderPlaces();
    document.getElementById('lugares')?.scrollIntoView({ behavior: 'smooth' });
  });

  const placesContainer = document.getElementById('placesContainer');
  document.getElementById('viewGridBtn')?.addEventListener('click', () => {
    placesContainer?.classList.add('view-grid');
    placesContainer?.classList.remove('view-list');
    document.getElementById('viewGridBtn')?.classList.add('active');
    document.getElementById('viewListBtn')?.classList.remove('active');
  });
  document.getElementById('viewListBtn')?.addEventListener('click', () => {
    placesContainer?.classList.add('view-list');
    placesContainer?.classList.remove('view-grid');
    document.getElementById('viewListBtn')?.classList.add('active');
    document.getElementById('viewGridBtn')?.classList.remove('active');
  });

  document.getElementById('resetFiltersBtn')?.addEventListener('click', resetAllFilters);

  placesContainer?.addEventListener('click', (e) => {
    const fav = e.target.closest('[data-fav-id]');
    if (fav) return toggleFavorite(fav.getAttribute('data-fav-id'));
    const mod = e.target.closest('[data-open-modal]');
    if (mod) openPlaceModal(mod.getAttribute('data-open-modal'));
  });

  document.getElementById('toggleGalleryBtn')?.addEventListener('click', (e) => {
    const grid = document.getElementById('fieldGalleryGrid');
    if (!grid) return;
    const isCollapsed = grid.classList.toggle('collapsed');
    e.currentTarget.querySelector('span').textContent = isCollapsed ? 'Ver todas as 12 fotos' : 'Ocultar galeria';
  });

  document.getElementById('closePlaceModalBtn')?.addEventListener('click', closePlaceModal);
  document.getElementById('placeModalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'placeModalBackdrop') closePlaceModal();
  });

  // 2. Recomendador
  const recForm = document.getElementById('recommendationForm');
  function triggerRec(scroll) {
    if (!recForm) return;
    const fd = new FormData(recForm);
    renderRecommendationResults(fd.get('tempo') || '1_a_3h', fd.get('atividade') || 'descansar', fd.get('custo') || 'gratuito', scroll);
  }
  triggerRec(false);
  recForm?.addEventListener('submit', (e) => { e.preventDefault(); triggerRec(true); });
  recForm?.addEventListener('change', () => triggerRec(false));

  // 3. Alternador de horas da Escala 6x1
  document.querySelectorAll('.scale-mode-btn[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      document.querySelectorAll('.scale-mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('#weekStrip .day-hours[data-uniforme]').forEach((el) => {
        el.textContent = mode === 'uniforme' ? el.getAttribute('data-uniforme') : el.getAttribute('data-sabado');
      });
    });
  });

  // 4. Gráficos da Pesquisa
  renderFrequenciaChart();
  renderDonutChart('utilizacao');
  renderHorizontalMentionsChart('chartDificuldades', PESQUISA_VALENCA_DATA.principaisDificuldadesMencoes, 12);
  renderSegurancaComparativo();
  renderEstruturaChart();
  renderHorizontalMentionsChart('chartFatores', PESQUISA_VALENCA_DATA.fatoresDecisivosMencoes, 18);
  renderHorizontalMentionsChart('chartDescoberta', PESQUISA_VALENCA_DATA.formasDescobertaMencoes, 12);

  document.querySelectorAll('[data-donut]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-donut]').forEach((b) => b.classList.toggle('active', b === btn));
      renderDonutChart(btn.getAttribute('data-donut'));
    });
  });

  document.querySelectorAll('[data-struct-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-struct-view');
      document.querySelectorAll('[data-struct-view]').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('structChartView')?.classList.toggle('hidden', v !== 'chart');
      document.getElementById('structTableView')?.classList.toggle('hidden', v !== 'table');
    });
  });

  // 5. Planejador de Folga
  const customPlaceSelect = document.getElementById('customSlotPlace');
  if (customPlaceSelect) {
    customPlaceSelect.innerHTML = VALENCA_PLACES.map((p) => `<option value="${p.id}">${p.shortName}</option>`).join('') +
      `<option value="pausa">Pausa de Descanso</option>`;
  }

  function updatePlanner() {
    const t = document.getElementById('plannerTime')?.value || 'meio';
    const s = document.getElementById('plannerStyle')?.value || 'equilibrado';
    const b = document.getElementById('plannerBudget')?.value || 'gratuito';
    itineraryItems = buildItineraryTemplate(t, s, b);
    renderTimeline();
  }
  updatePlanner();
  document.getElementById('plannerForm')?.addEventListener('submit', (e) => { e.preventDefault(); updatePlanner(); });
  document.getElementById('plannerForm')?.addEventListener('change', updatePlanner);

  document.getElementById('itineraryTimeline')?.addEventListener('click', (e) => {
    const up = e.target.closest('[data-move-up]');
    if (up) {
      const i = Number(up.getAttribute('data-move-up'));
      if (i > 0) { [itineraryItems[i - 1], itineraryItems[i]] = [itineraryItems[i], itineraryItems[i - 1]]; renderTimeline(); }
      return;
    }
    const down = e.target.closest('[data-move-down]');
    if (down) {
      const i = Number(down.getAttribute('data-move-down'));
      if (i < itineraryItems.length - 1) { [itineraryItems[i + 1], itineraryItems[i]] = [itineraryItems[i], itineraryItems[i + 1]]; renderTimeline(); }
      return;
    }
    const rm = e.target.closest('[data-remove-slot]');
    if (rm) {
      itineraryItems.splice(Number(rm.getAttribute('data-remove-slot')), 1);
      renderTimeline();
    }
  });

  document.getElementById('addCustomSlotBtn')?.addEventListener('click', () => {
    const timeVal = document.getElementById('customSlotTime')?.value || '16:30';
    const placeVal = document.getElementById('customSlotPlace')?.value;
    if (placeVal === 'pausa') {
      itineraryItems.push({ time: timeVal, title: 'Pausa livre para descanso', description: 'Momento sem obrigações.', placeId: null, meta: 'Autocuidado' });
    } else {
      const p = VALENCA_PLACES.find((x) => x.id === placeVal);
      if (p) itineraryItems.push({ time: timeVal, title: `Visita a ${p.shortName}`, description: p.description, placeId: p.id, meta: p.accessCost });
    }
    renderTimeline();
  });

  document.getElementById('printItineraryBtn')?.addEventListener('click', () => window.print());

  // 6. Scroll, Menu Mobile e Animações
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 40);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressBar.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
    }
    backToTopBtn?.classList.toggle('visible', y > 450);

    let current = 'inicio';
    sections.forEach((sec) => {
      if (y + 180 >= sec.offsetTop && y + 180 < sec.offsetTop + sec.offsetHeight) {
        current = sec.id;
      }
    });
    if (current === 'recomendacao') current = 'lugares';
    if (current === 'planejador') current = 'dicas';
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('data-section') === current));
  }, { passive: true });

  backToTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  mobileToggle?.addEventListener('click', () => {
    const open = mainNav?.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mainNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => mainNav.classList.remove('open')));

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
});

