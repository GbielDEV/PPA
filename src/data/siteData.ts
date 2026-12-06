export interface FieldPhoto {
  id: string;
  src: string;
  title: string;
  placeName: string;
  description: string;
}

export interface ValencaPlace {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  image: string;
  gallery: string[];
  categories: string[];
  description: string;
  address: string;
  activities: string[];
  environmentCharacteristics: string;
  accessCost: string;
  accessibilityInfo: string;
  photoCredit: string;
  mapsUrl: string;
  tags: {
    tempo: string[];
    atividade: string[];
    custo: string[];
    periodoIdeal: string;
  };
}

export interface MercosulCountry {
  id: 'brasil' | 'argentina' | 'uruguai' | 'paraguai' | 'bolivia';
  code: string;
  name: string;
  capital: string;
  status: string;
  limit: string;
  rest: string;
  accent: string;
  marco: string;
  setores: string;
  reforma: string;
}

export interface TipItem {
  number: string;
  title: string;
  description: string;
}

export const VALENCA_FIELD_PHOTOS: FieldPhoto[] = [
  { id: 'foto-01', src: './images/valenca-foto-01.jpg', title: 'Canteiros e Gramado — Jardim Velho', placeName: 'Praça Ademar Braga Guimarães', description: 'Gramado sombreado e canteiros circulares no Centro de Valença-BA.' },
  { id: 'foto-02', src: './images/valenca-foto-02.jpg', title: 'Árvores Centenárias e Câmara Municipal', placeName: 'Praça Ademar Braga Guimarães', description: 'Sombra ampla sobre pedras portuguesas, com a Câmara Municipal ao fundo.' },
  { id: 'foto-03', src: './images/valenca-foto-03.jpg', title: 'Pergolado de Madeira e Bancos', placeName: 'Praça da República (Jardim Novo)', description: 'Área requalificada com pergolado, bancos novos e parque infantil.' },
  { id: 'foto-04', src: './images/valenca-foto-04.jpg', title: 'Monumento Histórico (Estátua de Ceres)', placeName: 'Praça Ademar Braga Guimarães', description: 'Estátua clássica do século XIX em frente ao casarão histórico verde.' },
  { id: 'foto-05', src: './images/valenca-foto-05.jpg', title: 'Palmeiras e Sombra Natural', placeName: 'Praça Ademar Braga Guimarães', description: 'Jardins arborizados onde moradores descansam durante o dia.' },
  { id: 'foto-06', src: './images/valenca-foto-06.jpg', title: 'Alameda Central e Ipê Florido', placeName: 'Praça Ademar Braga Guimarães', description: 'Passeio central pavimentado com ciclistas e vista para o casario histórico.' },
  { id: 'foto-07', src: './images/valenca-foto-07.jpg', title: 'Movimento Cotidiano no Entorno', placeName: 'Centro de Valença', description: 'Bicicletas e árvores sombreadas nas bordas da praça central.' },
  { id: 'foto-08', src: './images/valenca-foto-08.jpg', title: 'Gramado e Casarão Histórico Verde', placeName: 'Praça Ademar Braga Guimarães', description: 'Área verde com árvores frondosas em frente à arquitetura tradicional.' },
  { id: 'foto-09', src: './images/valenca-foto-09.jpg', title: 'Calçadas de Pedra Portuguesa', placeName: 'Acesso Central às Praças', description: 'Calçada tradicional com mosaico português no centro comercial.' },
  { id: 'foto-10', src: './images/valenca-foto-10.jpg', title: 'Mirante do Pescador e Marco Histórico', placeName: 'Mirante do Pescador (Orla)', description: 'Monumento aos pescadores artesanais, canoa e placa da Rota da Independência.' },
  { id: 'foto-11', src: './images/valenca-foto-11.jpg', title: 'Vista dos Canteiros e Ipê Rosa', placeName: 'Praça Ademar Braga Guimarães', description: 'Desenho geométrico dos canteiros brancos e ipê florido no centro.' },
  { id: 'foto-12', src: './images/valenca-foto-12.jpg', title: 'Orla Fluvial do Rio Una e Barcos', placeName: 'Orla do Rio Una / Cais', description: 'Vista contemplativa do Rio Una com barcos regionais e bicicletas.' },
];

export const PLACE_CATEGORIES = [
  'todos',
  'Praças e espaços públicos',
  'Natureza',
  'Cultura e turismo',
  'Atividades ao ar livre',
  'Descanso e contemplação',
] as const;

export const VALENCA_PLACES: ValencaPlace[] = [
  {
    id: 'orla-rio-una',
    name: 'Orla Fluvial do Rio Una (Calçadão)',
    shortName: 'Orla do Rio Una',
    eyebrow: 'Centro Fluvial • Valença, Bahia',
    image: './images/valenca-foto-12.jpg',
    gallery: [
      './images/valenca-foto-12.jpg',
      './images/valenca-rio-una-ponte.jpg',
      './images/valenca-camara.jpg',
    ],
    categories: ['Atividades ao ar livre', 'Natureza', 'Descanso e contemplação'],
    description:
      'Percurso ribeirinho que margeia o Rio Una, ligando o cais de barcos, casarões históricos e a ponte central. Ideal para caminhar e pedalar.',
    address: 'Rua Comendador Madureira e Av. Maçônica, Centro, Valença - BA',
    activities: ['Caminhada e corrida', 'Passeio de bicicleta', 'Alongamento', 'Contemplar os barcos'],
    environmentCharacteristics: 'Paisagem aberta à beira-rio com ventilação constante e vista histórica.',
    accessCost: '100% Gratuito',
    accessibilityInfo: 'Calçadão linear ao longo da margem fluvial.',
    photoCredit: 'Acervo de Campo (IFBA) & MandacaruFlor (Wikimedia Commons)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Orla+Rio+Una+Centro+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['ate_1h', '1_a_3h'],
      atividade: ['caminhar', 'natureza', 'descansar', 'passear'],
      custo: ['gratuito', 'pouco', 'sem_preferencia'],
      periodoIdeal: 'Manhã (06h30–08h30) ou tarde (16h–18h)',
    },
  },
  {
    id: 'mirante-do-amparo',
    name: 'Igreja e Mirante de Nossa Senhora do Amparo',
    shortName: 'Mirante do Amparo',
    eyebrow: 'Colina Histórica • 1801',
    image: './images/valenca-amparo.jpg',
    gallery: ['./images/valenca-amparo.jpg', './images/valenca-mirante-amparo.jpg'],
    categories: ['Cultura e turismo', 'Descanso e contemplação', 'Natureza'],
    description:
      'Marco histórico de 1801 no topo da colina do Amparo, oferecendo a vista panorâmica mais ampla de Valença, do Rio Una e dos manguezais.',
    address: 'Largo do Amparo, Bairro do Amparo, Valença - BA',
    activities: ['Vista panorâmica', 'Pôr do sol', 'Momento de silêncio', 'Turismo histórico'],
    environmentCharacteristics: 'Pátio elevado silencioso com bancos e vista em 180° da cidade.',
    accessCost: '100% Gratuito',
    accessibilityInfo: 'Topo de colina íngreme (acesso por veículo ou ladeira/escadaria); pátio superior plano.',
    photoCredit: 'Jcornelius & Swell73 (Wikimedia Commons, CC BY-SA 4.0)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Igreja+de+Nossa+Senhora+do+Amparo+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['1_a_3h', 'ate_1h'],
      atividade: ['passear', 'descansar', 'natureza'],
      custo: ['gratuito', 'pouco', 'sem_preferencia'],
      periodoIdeal: 'Tarde e pôr do sol (15h30 às 17h45)',
    },
  },
  {
    id: 'jardim-velho',
    name: 'Praça Ademar Braga Guimarães (Jardim Velho)',
    shortName: 'Jardim Velho',
    eyebrow: 'Praça Histórica • Centro',
    image: './images/valenca-foto-06.jpg',
    gallery: [
      './images/valenca-foto-06.jpg',
      './images/valenca-foto-02.jpg',
      './images/valenca-foto-04.jpg',
      './images/valenca-foto-01.jpg',
      './images/valenca-foto-05.jpg',
      './images/valenca-foto-08.jpg',
      './images/valenca-foto-11.jpg',
    ],
    categories: ['Praças e espaços públicos', 'Descanso e contemplação', 'Natureza', 'Cultura e turismo'],
    description:
      'Praça histórica mais arborizada do centro de Valença, com sombra abundante, estátua oitocentista de Ceres e brisa do Rio Una.',
    address: 'Praça Ademar Braga Guimarães, Centro, Valença - BA',
    activities: ['Descanso na sombra', 'Leitura', 'Conversa ao ar livre', 'Passeio histórico'],
    environmentCharacteristics: 'Árvores frondosas, canteiros elevados e proximidade com o cais fluvial.',
    accessCost: '100% Gratuito',
    accessibilityInfo: 'Passeios planos no entorno e escadarias/desníveis entre patamares internos.',
    photoCredit: 'Acervo de Campo — Turma 83631 (IFBA)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+Ademar+Braga+Guimar%C3%A3es+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['ate_1h', '1_a_3h'],
      atividade: ['descansar', 'natureza', 'passear', 'socializar'],
      custo: ['gratuito', 'pouco', 'sem_preferencia'],
      periodoIdeal: 'Manhã ou fim de tarde (08h às 17h30)',
    },
  },
  {
    id: 'mirante-do-pescador',
    name: 'Mirante do Pescador (Cais do Rio Una)',
    shortName: 'Mirante do Pescador',
    eyebrow: 'Cartão-Postal • Cais Central',
    image: './images/valenca-foto-10.jpg',
    gallery: ['./images/valenca-foto-10.jpg', './images/valenca-foto-12.jpg'],
    categories: ['Cultura e turismo', 'Descanso e contemplação', 'Praças e espaços públicos'],
    description:
      'Novo cartão-postal às margens do Rio Una com escultura em homenagem aos pescadores artesanais, canoa e quiosques gastronômicos.',
    address: 'Orla do Rio Una (em frente ao Jardim Velho), Centro, Valença - BA',
    activities: ['Contemplar o Rio Una', 'Fotografia', 'Lanche nos quiosques', 'Ver o pôr do sol'],
    environmentCharacteristics: 'Deck à beira-rio com guarda-corpo de madeira, brisa fresca e quiosques.',
    accessCost: 'Gratuito (quiosques pagos opcionais)',
    accessibilityInfo: 'Acesso plano pela calçada da orla central.',
    photoCredit: 'Acervo de Campo — Turma 83631 (IFBA)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mirante+do+Pescador+Pra%C3%A7a+Ademar+Braga+Guimar%C3%A3es+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['ate_1h', '1_a_3h'],
      atividade: ['descansar', 'passear', 'socializar', 'natureza'],
      custo: ['gratuito', 'pouco', 'sem_preferencia'],
      periodoIdeal: 'Fim de tarde (15h30 às 18h00)',
    },
  },
  {
    id: 'praia-do-guaibim',
    name: 'Praia do Guaibim (Litoral de Valença)',
    shortName: 'Praia do Guaibim',
    eyebrow: 'Litoral • 14 km de Orla',
    image: './images/valenca-litoral-aereo.jpg',
    gallery: ['./images/valenca-litoral-aereo.jpg'],
    categories: ['Natureza', 'Atividades ao ar livre', 'Descanso e contemplação'],
    description:
      'Principal praia de Valença (a 17 km do centro pela BA-887), com extensa faixa de areia, mar aberto, coqueirais e a Praça São José.',
    address: 'Distrito do Guaibim (Rodovia BA-887), Valença - BA',
    activities: ['Banho de mar', 'Caminhada na areia', 'Folga em família', 'Lazer na Praça São José'],
    environmentCharacteristics: 'Orla marítima de 14 km, brisa oceânica, barracas e praça com pergolado.',
    accessCost: 'Praia gratuita (considerar transporte/consumo opcional)',
    accessibilityInfo: 'Calçadão e praça planos; faixa de areia apresenta barreiras para mobilidade reduzida.',
    photoCredit: 'Andrevruas (Wikimedia Commons, CC BY-SA 3.0)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Praia+do+Guaibim+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['mais_3h', '1_a_3h'],
      atividade: ['natureza', 'descansar', 'caminhar', 'socializar', 'passear'],
      custo: ['pouco', 'gratuito', 'sem_preferencia'],
      periodoIdeal: 'Dia de folga (08h00 às 16h30)',
    },
  },
  {
    id: 'praca-da-republica',
    name: 'Praça da República (Jardim Novo)',
    shortName: 'Praça da República',
    eyebrow: 'Convivência • Centro',
    image: './images/valenca-foto-03.jpg',
    gallery: ['./images/valenca-foto-03.jpg', './images/valenca-foto-09.jpg'],
    categories: ['Praças e espaços públicos', 'Atividades ao ar livre', 'Descanso e contemplação'],
    description:
      'Principal ponto de convivência do centro, requalificada com pergolados de madeira, bancos novos, iluminação LED e parque infantil.',
    address: 'Praça da República, Centro, Valença - BA',
    activities: ['Descanso no pergolado', 'Passeio em família', 'Lazer infantil', 'Encontro com amigos'],
    environmentCharacteristics: 'Piso nivelado, bancos modernos sob pergolado e lanchonetes no entorno.',
    accessCost: 'Gratuito (consumo opcional no entorno)',
    accessibilityInfo: 'Piso plano e requalificado nas áreas dos pergolados e calçadas.',
    photoCredit: 'Acervo de Campo — Turma 83631 (IFBA)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+da+Rep%C3%BAblica+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['ate_1h', '1_a_3h'],
      atividade: ['descansar', 'socializar', 'passear', 'caminhar'],
      custo: ['gratuito', 'pouco', 'sem_preferencia'],
      periodoIdeal: 'Manhã ou tarde (08h30 às 18h30)',
    },
  },
  {
    id: 'centro-cultura-olivia-barradas',
    name: 'Centro de Cultura Olívia Barradas e Biblioteca',
    shortName: 'Centro de Cultura',
    eyebrow: 'Arte & Leitura • Bairro da Graça',
    image: './images/valenca-centro-cultura.jpg',
    gallery: ['./images/valenca-centro-cultura.jpg'],
    categories: ['Cultura e turismo', 'Descanso e contemplação'],
    description:
      'Principal espaço cultural público de Valença, abrigando teatro, oficinas artísticas, exposições e a Biblioteca Rui Barbosa.',
    address: 'Rua Maestro Barrinha, s/n, Bairro da Graça, Valença - BA',
    activities: ['Leitura na biblioteca', 'Teatro, música e dança', 'Oficinas e exposições'],
    environmentCharacteristics: 'Equipamento cultural arborizado com auditório e biblioteca pública.',
    accessCost: 'Biblioteca gratuita; eventos gratuitos ou a preços populares',
    accessibilityInfo: 'Edifício térreo com áreas amplas de circulação.',
    photoCredit: 'MandacaruFlor (Wikimedia Commons, CC BY-SA 4.0)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centro+de+Cultura+Ol%C3%ADvia+Barradas+Valen%C3%A7a+Bahia',
    tags: {
      tempo: ['1_a_3h', 'mais_3h'],
      atividade: ['passear', 'descansar', 'socializar'],
      custo: ['gratuito', 'pouco', 'sem_preferencia'],
      periodoIdeal: 'Horário comercial e agenda vespertina',
    },
  },
];

export const MERCOSUL_COUNTRIES: MercosulCountry[] = [
  {
    id: 'brasil',
    code: 'BR',
    name: 'Brasil',
    capital: 'Brasília',
    status: 'Estado Parte • Em reforma legislativa',
    limit: '8h/dia • 44h/sem',
    rest: '24h consecutivas (DSR)',
    accent: '#2A9D8F',
    marco: 'Constituição Federal de 1988 (Art. 7º, XIII) e CLT (Art. 67). Intervalo mínimo de 11h entre jornadas.',
    setores: 'Comércio varejista, supermercados, hotéis, restaurantes, limpeza e telemarketing (exceção 12x36 na saúde/portaria).',
    reforma: 'PEC nº 221/2019 aprovada na CCJ do Senado (02/09/2026) propondo transição para 40h semanais e 2 dias de folga, além da nova NR-1.',
  },
  {
    id: 'argentina',
    code: 'AR',
    name: 'Argentina',
    capital: 'Buenos Aires',
    status: 'Estado Parte • Reforma 2026',
    limit: '8h/dia • 48h/sem',
    rest: '35h contínuas (Sáb 13h–Dom)',
    accent: '#3E8EC4',
    marco: 'Ley nº 11.544 e Ley de Contrato de Trabajo nº 20.744 (intervalo de 12h entre jornadas).',
    setores: 'Comércio e gastronomia (CCT 130/75 com franco compensatório); call center possui teto reduzido de 36h semanais.',
    reforma: 'Ley nº 27.802 (Modernización Laboral de 2026) ampliou banco de horas voluntário, mantendo o limite semanal e 35h de descanso.',
  },
  {
    id: 'uruguai',
    code: 'UY',
    name: 'Uruguai',
    capital: 'Montevidéu',
    status: 'Estado Parte • Sistema Dual',
    limit: '44h (Comércio) • 48h (Indústria)',
    rest: '24h a 36h (Semana Inglesa)',
    accent: '#1F5CA9',
    marco: 'Ley 5.350/1915 (Indústria: 48h e 24h de descanso) e Decreto-Ley 14.320/1974 (Comércio e Serviços: 44h e 36h de descanso).',
    setores: 'Alta cobertura sindical (~95% via Consejos de Salarios); comércio alterna folgas para garantir domingos livres ou 48h contínuas.',
    reforma: 'Sindicatos (FUECYS) e categorias discutem redução gradual para 40h semanais e regimes alternados.',
  },
  {
    id: 'paraguai',
    code: 'PY',
    name: 'Paraguai',
    capital: 'Assunção',
    status: 'Estado Parte • Alta Informalidade',
    limit: '8h/dia • 48h/sem (Diurno)',
    rest: '24h consecutivas',
    accent: '#C8322B',
    marco: 'Código del Trabajo (Ley nº 213/1993). Jornada noturna limitada a 7h/dia (42h/sem) e mista a 7,5h/dia (45h/sem).',
    setores: 'Comércio, gastronomia, transporte e delivery (onde há sobrejornadas de 12h a 16h).',
    reforma: 'Cerca de 7 em cada 10 trabalhadores na informalidade (OIT) e média real de 52h semanais; projetos de 40h seguem paralisados.',
  },
  {
    id: 'bolivia',
    code: 'BO',
    name: 'Bolívia',
    capital: 'Sucre (Constitucional) • La Paz (Sede)',
    status: 'Estado Parte Recente',
    limit: '48h (Homens) • 40h (Mulheres)',
    rest: '1 dia completo (Domingo)',
    accent: '#2A9D8F',
    marco: 'Ley General del Trabajo (Art. 46, de 1942). Jornada noturna máxima de 7h/dia e teto histórico de 40h diurnas para mulheres e menores.',
    setores: 'Gastronomia, hotelaria, saúde, transporte público e vigilância (com descanso compensatório na semana).',
    reforma: 'Forte informalidade (~85% em 2023), dificultando na prática a fiscalização do limite legal e o pagamento de horas extras.',
  },
];

/* DADOS EXATOS DA PESQUISA DE CAMPO (n = 30 — CAMPO PPA 631) — PRESERVADOS INTEGRALMENTE */
export const PESQUISA_VALENCA_DATA = {
  amostraTotal: 30,
  faixaEtaria: [
    { label: '18 a 29 anos', count: 13, pct: 43.3, color: '#1D3557' },
    { label: '45 a 59 anos', count: 7, pct: 23.3, color: '#2A9D8F' },
    { label: '30 a 44 anos', count: 5, pct: 16.7, color: '#4DC4B5' },
    { label: '60 anos ou mais', count: 4, pct: 13.3, color: '#2A9D8F' },
    { label: 'Menos de 18 anos', count: 1, pct: 3.3, color: '#2A8FB4' },
  ],
  frequenciaUtilizacao: [
    { label: 'Raramente', count: 14, pct: 46.7, color: '#2A9D8F' },
    { label: 'Aos finais de semana', count: 9, pct: 30.0, color: '#2A8FB4' },
    { label: 'Algumas vezes por semana', count: 3, pct: 10.0, color: '#2A9D8F' },
    { label: 'Algumas vezes por mês', count: 2, pct: 6.7, color: '#2A9D8F' },
    { label: 'Nunca', count: 2, pct: 6.7, color: '#BA3B3B' },
    { label: 'Todos os dias', count: 0, pct: 0.0, color: '#8A9A90' },
  ],
  utilizacaoEspacos: [
    { label: 'Não', count: 20, pct: 66.7, color: '#BA3B3B' },
    { label: 'Sim', count: 10, pct: 33.3, color: '#2A9D8F' },
  ],
  dificuldadesAcessoBinario: [
    { label: 'Sim, enfrenta dificuldades', count: 18, pct: 60.0, color: '#2A9D8F' },
    { label: 'Não enfrenta', count: 12, pct: 40.0, color: '#2A9D8F' },
  ],
  principaisDificuldadesMencoes: [
    { label: 'Falta de segurança', mentions: 11 },
    { label: 'Falta de estrutura ou equipamentos', mentions: 8 },
    { label: 'Cansaço após trabalho ou estudos', mentions: 8 },
    { label: 'Falta de tempo', mentions: 5 },
    { label: 'Falta de transporte / deslocamento', mentions: 4 },
    { label: 'Distância da residência', mentions: 2 },
    { label: 'Falta de acessibilidade', mentions: 2 },
    { label: 'Horários incompatíveis', mentions: 2 },
    { label: 'Não enfrenta dificuldades', mentions: 2 },
  ],
  atendimentoNecessidades: [
    { label: 'Sim, parcialmente', count: 14, pct: 46.7, color: '#2A9D8F' },
    { label: 'Não', count: 13, pct: 43.3, color: '#BA3B3B' },
    { label: 'Não sabe responder', count: 2, pct: 6.7, color: '#8A9A90' },
    { label: 'Sim, totalmente', count: 1, pct: 3.3, color: '#2A9D8F' },
  ],
  avaliacaoEstrutura: [
    { aspecto: 'Banheiros', ruim: 15, regular: 4, bom: 4, otimo: 1, naoSeAplica: 6 },
    { aspecto: 'Equipamentos de lazer', ruim: 12, regular: 7, bom: 6, otimo: 1, naoSeAplica: 4 },
    { aspecto: 'Bancos', ruim: 10, regular: 6, bom: 10, otimo: 1, naoSeAplica: 3 },
    { aspecto: 'Iluminação', ruim: 9, regular: 7, bom: 9, otimo: 1, naoSeAplica: 4 },
    { aspecto: 'Limpeza', ruim: 8, regular: 8, bom: 10, otimo: 1, naoSeAplica: 3 },
  ],
  segurancaComparativo: {
    dia: [
      { label: 'Sim', count: 8, pct: 26.7, color: '#2A9D8F' },
      { label: 'Parcialmente', count: 12, pct: 40.0, color: '#2A9D8F' },
      { label: 'Não', count: 10, pct: 33.3, color: '#BA3B3B' },
    ],
    noite: [
      { label: 'Sim', count: 2, pct: 6.7, color: '#2A9D8F' },
      { label: 'Parcialmente', count: 5, pct: 16.7, color: '#2A9D8F' },
      { label: 'Não', count: 23, pct: 76.7, color: '#BA3B3B' },
    ],
  },
  fatoresDecisivosMencoes: [
    { label: 'Sensação de segurança', mentions: 17 },
    { label: 'Proximidade / transporte fácil', mentions: 12 },
    { label: 'Áreas verdes, sombra e natureza', mentions: 12 },
    { label: 'Gratuidade ou baixo custo', mentions: 5 },
    { label: 'Acessibilidade', mentions: 4 },
    { label: 'Atividades físicas e esportivas', mentions: 1 },
    { label: 'Outro — venda de alimentos', mentions: 1 },
  ],
  formasDescobertaMencoes: [
    { label: 'Mapa com pontos próximos', mentions: 11 },
    { label: 'Sugestões diárias ou semanais', mentions: 11 },
    { label: 'Filtros por categoria', mentions: 9 },
    { label: 'Indicação após perguntas', mentions: 2 },
    { label: 'Outro', mentions: 0 },
  ],
};

export const LEISURE_TIPS: TipItem[] = [
  {
    number: '01',
    title: 'Aproveite poucas horas',
    description:
      'Tem só 1 hora livre? Evite deslocamentos longos. Caminhar 30 minutos na Orla do Rio Una ou sentar sob as árvores do Jardim Velho já ajuda a mente a desligar do trabalho.',
  },
  {
    number: '02',
    title: 'Desconexão digital',
    description:
      'Silencie grupos de trabalho fora do expediente. O descanso físico e mental exige pausas reais para recuperar o sono e prevenir o esgotamento (Burnout).',
  },
  {
    number: '03',
    title: 'Lazer gratuito em Valença',
    description:
      'Mirante do Amparo, Mirante do Pescador, pergolados da Praça da República e Praia do Guaibim oferecem lazer de qualidade sem pesar no orçamento.',
  },
  {
    number: '04',
    title: 'Contato com a natureza',
    description:
      'Áreas verdes e brisa do rio ou mar reduzem o estresse acumulado em ambientes fechados. Priorize horários diurnos com boa sombra e segurança.',
  },
  {
    number: '05',
    title: 'Tempo com família e amigos',
    description:
      'Prefira encontros simples ao ar livre, como uma conversa na praça ou passeio no cais, sem criar novas obrigações cansativas em casa.',
  },
  {
    number: '06',
    title: 'Proteja sua folga',
    description:
      'Dilua pequenas tarefas domésticas na semana e divida responsabilidades em casa para que seu único dia de folga não vire apenas mais um dia de faxina.',
  },
];

export const PROJECT_AUTHORS = [
  'Alessandra Paus Bispo',
  'Ana Clara Rosario Souza',
  'Andrielle Silva Duarte',
  'Christian Cruz dos Santos',
  'Helouise Figueiredo Eliotério',
  'Jackeline Pinho da Assunção',
  'Kaio Vitor C. de Santana',
  'Lorrana Ketellin S. da Silva',
  'Lucas Guimarães S. Nascimento',
  'Maria Clara C. Nascimento',
  'Naiara de Souza Rocha',
  'Priscila Pina dos Santos',
  'Rafaela Gomes Santos',
  'Raissa de Jesus Silva',
  'Tainá Amaral M. da Silva',
  'Vitor Mendes Azevedo',
];
