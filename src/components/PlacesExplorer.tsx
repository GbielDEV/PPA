import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  MapPin,
  ArrowUpRight,
  Compass,
  Sparkles,
  Camera,
  ChevronDown,
  X,
} from 'lucide-react';
import {
  PLACE_CATEGORIES,
  VALENCA_FIELD_PHOTOS,
  VALENCA_PLACES,
  ValencaPlace,
} from '../data/siteData';

interface PlacesExplorerProps {
  favorites: string[];
  onlyFavorites: boolean;
  onSetOnlyFavorites: (val: boolean) => void;
  onToggleFavorite: (id: string) => void;
  onSelectPlaceDetails: (place: ValencaPlace) => void;
}

function normalizeText(str: string): string {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const TIME_OPTIONS = [
  { value: 'ate_1h', label: 'Até 1 hora' },
  { value: '1_a_3h', label: '1 a 3 horas' },
  { value: 'mais_3h', label: 'Mais de 3 horas' },
];

const ACTIVITY_OPTIONS = [
  { value: 'descansar', label: 'Descansar' },
  { value: 'caminhar', label: 'Caminhar' },
  { value: 'natureza', label: 'Natureza' },
  { value: 'passear', label: 'História e Cultura' },
  { value: 'socializar', label: 'Família e Amigos' },
];

const BUDGET_OPTIONS = [
  { value: 'gratuito', label: '100% Gratuito' },
  { value: 'pouco', label: 'Gasto baixo' },
  { value: 'sem_preferencia', label: 'Sem preferência' },
];

export const PlacesExplorer: React.FC<PlacesExplorerProps> = ({
  favorites,
  onlyFavorites,
  onSetOnlyFavorites,
  onToggleFavorite,
  onSelectPlaceDetails,
}) => {
  const [activeTab, setActiveTab] = useState<'catalogo' | 'recomendador'>('catalogo');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<(typeof VALENCA_FIELD_PHOTOS)[number] | null>(
    null
  );

  // Estado do Recomendador Simplificado
  const [recTempo, setRecTempo] = useState('1_a_3h');
  const [recAtividade, setRecAtividade] = useState('descansar');
  const [recCusto, setRecCusto] = useState('gratuito');

  const filteredPlaces = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return VALENCA_PLACES.filter((p) => {
      if (onlyFavorites && !favorites.includes(p.id)) return false;
      if (selectedCategory !== 'todos' && !p.categories.includes(selectedCategory)) return false;
      if (q) {
        const hay = normalizeText(
          [p.name, p.description, p.address, p.activities.join(' '), p.categories.join(' ')].join(
            ' '
          )
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, onlyFavorites, favorites]);

  const recommendations = useMemo(() => {
    return VALENCA_PLACES.map((place) => {
      let score = 0;
      const reasons: string[] = [];
      if (place.tags.tempo.includes(recTempo)) {
        score += 40;
        reasons.push('Compatível com seu tempo');
      }
      const actIdx = place.tags.atividade.indexOf(recAtividade);
      if (actIdx !== -1) {
        score += actIdx === 0 ? 45 : 35;
        reasons.push('Combina com a atividade');
      }
      if (recCusto === 'gratuito' && place.tags.custo[0] === 'gratuito') {
        score += 20;
        reasons.push('Acesso gratuito');
      } else if (recCusto !== 'gratuito') {
        score += 15;
      }
      return { place, score, matchesAct: actIdx !== -1, reasons };
    })
      .filter((i) => i.matchesAct || i.score >= 55)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [recTempo, recAtividade, recCusto]);

  const hasFilters = selectedCategory !== 'todos' || searchQuery.trim() !== '' || onlyFavorites;

  const resetFilters = () => {
    setSelectedCategory('todos');
    setSearchQuery('');
    onSetOnlyFavorites(false);
  };

  return (
    <section
      id="explorar"
      className="relative bg-[#F1FAEE] text-[#1D3557] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Editorial */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#1D3557]/12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2A9D8F] mb-2.5">
              Guia de Valença, Bahia
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#1D3557] leading-[1.02]">
              Lugares de Lazer em Valença
            </h2>
          </div>

          {/* Alternador Slim: Catálogo vs Recomendação Rápida */}
          <div
            className="inline-flex rounded-full bg-[#D5E8E7]/80 p-1 self-start md:self-auto"
            role="tablist"
            aria-label="Modo de exploração"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'catalogo'}
              onClick={() => setActiveTab('catalogo')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                activeTab === 'catalogo'
                  ? 'bg-[#1D3557] text-[#F1FAEE] shadow-sm'
                  : 'text-[#1D3557]/70 hover:text-[#1D3557]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Explorar Lugares</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'recomendador'}
              onClick={() => setActiveTab('recomendador')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                activeTab === 'recomendador'
                  ? 'bg-[#1D3557] text-[#F1FAEE] shadow-sm'
                  : 'text-[#1D3557]/70 hover:text-[#1D3557]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ideal para Mim</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'catalogo' ? (
            <motion.div
              key="catalogo"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Barra de Busca e Filtros Compacta */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1D3557]/45" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar lugar, atividade ou bairro..."
                    aria-label="Pesquisar lugares em Valença"
                    className="w-full rounded-full border border-[#1D3557]/12 bg-white pl-10 pr-9 py-2.5 text-sm text-[#1D3557] placeholder:text-[#1D3557]/45 focus:outline-none focus:border-[#2A9D8F] transition"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1D3557]/45 hover:text-[#1D3557] cursor-pointer"
                      aria-label="Limpar busca"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSetOnlyFavorites(!onlyFavorites)}
                    aria-pressed={onlyFavorites}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      onlyFavorites
                        ? 'border-[#2A9D8F] bg-[#2A9D8F] text-white'
                        : 'border-[#1D3557]/12 bg-white text-[#1D3557]/80 hover:border-[#1D3557]/30'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-white' : ''}`} />
                    <span>Favoritos ({favorites.length})</span>
                  </button>

                  {hasFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-xs font-semibold text-[#2A9D8F] hover:underline px-2 cursor-pointer"
                    >
                      Limpar filtros
                    </button>
                  )}
                </div>
              </div>

              {/* Categorias em Pills */}
              <div className="flex gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
                {PLACE_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#1D3557] text-[#F1FAEE]'
                          : 'bg-white/80 text-[#1D3557]/75 border border-[#1D3557]/10 hover:bg-white'
                      }`}
                    >
                      {cat === 'todos' ? 'Todos (7)' : cat}
                    </button>
                  );
                })}
              </div>

              {/* Grid Editorial de Destinos */}
              {filteredPlaces.length === 0 ? (
                <div className="rounded-3xl border border-[#1D3557]/10 bg-white/70 p-10 text-center">
                  <p className="text-sm text-[#1D3557]/70 mb-4">
                    Nenhum espaço encontrado com esse filtro.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-full bg-[#1D3557] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
                  >
                    Mostrar todos os lugares
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPlaces.map((place) => {
                    const isFav = favorites.includes(place.id);
                    return (
                      <motion.article
                        key={place.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45 }}
                        className="group flex flex-col overflow-hidden rounded-xl bg-white border border-[#1D3557]/10 hover:border-[#1D3557]/25 transition-colors duration-300"
                      >
                        <div
                          onClick={() => onSelectPlaceDetails(place)}
                          className="relative h-56 overflow-hidden cursor-pointer"
                        >
                          <img
                            src={place.image}
                            alt={place.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-[#1D3557]">
                            {place.accessCost.includes('100%') ? 'Gratuito' : 'Acesso Livre'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(place.id);
                            }}
                            aria-label={`Favoritar ${place.shortName}`}
                            className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/65 transition cursor-pointer"
                          >
                            <Heart
                              className={`h-4 w-4 ${
                                isFav ? 'fill-[#2A9D8F] text-[#2A9D8F]' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2A9D8F]">
                            {place.categories[0]}
                          </span>
                          <h3 className="mt-1 text-lg font-bold text-[#1D3557] leading-snug">
                            {place.shortName}
                          </h3>
                          <p className="mt-2 text-sm text-[#1D3557]/70 line-clamp-2 leading-relaxed">
                            {place.description}
                          </p>

                          <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#1D3557]/8">
                            <a
                              href={place.mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D3557] hover:text-[#2A9D8F] transition"
                            >
                              <MapPin className="h-3.5 w-3.5" />
                              <span>Ver no mapa</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => onSelectPlaceDetails(place)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F1FAEE] text-[#1D3557] group-hover:bg-[#1D3557] group-hover:text-white transition cursor-pointer"
                              aria-label={`Abrir detalhes de ${place.shortName}`}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : (
            /* Recomendador Simplificado em 3 linhas de Pills */
            <motion.div
              key="recomendador"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="rounded-3xl bg-white border border-[#1D3557]/8 p-6 sm:p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#1D3557]/50 mb-3">
                      1. Tempo disponível
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TIME_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setRecTempo(opt.value)}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                            recTempo === opt.value
                              ? 'bg-[#1D3557] text-white'
                              : 'bg-[#F1FAEE] text-[#1D3557]/80 hover:bg-[#D5E8E7]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#1D3557]/50 mb-3">
                      2. O que prefere fazer?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ACTIVITY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setRecAtividade(opt.value)}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                            recAtividade === opt.value
                              ? 'bg-[#2A9D8F] text-white'
                              : 'bg-[#F1FAEE] text-[#1D3557]/80 hover:bg-[#D5E8E7]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#1D3557]/50 mb-3">
                      3. Orçamento
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setRecCusto(opt.value)}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                            recCusto === opt.value
                              ? 'bg-[#1D3557] text-white'
                              : 'bg-[#F1FAEE] text-[#1D3557]/80 hover:bg-[#D5E8E7]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Resultados imediatos */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((item, idx) => (
                  <article
                    key={item.place.id}
                    className="flex flex-col overflow-hidden rounded-3xl bg-white border border-[#1D3557]/8 shadow-sm"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.place.image}
                        alt={item.place.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#1D3557]/90 px-3 py-1 text-[11px] font-bold text-[#2A9D8F]">
                        {idx === 0 ? 'Melhor Combinação' : `Sugestão #${idx + 1}`}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold text-[#1D3557]">{item.place.shortName}</h3>
                      <p className="mt-1.5 text-xs text-[#1D3557]/70 leading-relaxed">
                        {item.reasons.join(' • ')} • {item.place.tags.periodoIdeal}
                      </p>
                      <div className="mt-auto pt-4 flex items-center gap-3">
                        <a
                          href={item.place.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1D3557] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#25446E] transition"
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          <span>Mapa</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectPlaceDetails(item.place)}
                          className="text-xs font-bold text-[#2A9D8F] hover:underline cursor-pointer"
                        >
                          Ver detalhes &amp; fotos
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Accordion Expansível: Acervo Autoral das 12 Fotografias de Campo */}
        <div className="mt-12 rounded-xl border border-[#1D3557]/12 bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setGalleryOpen((prev) => !prev)}
            aria-expanded={galleryOpen}
            className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-white transition cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1D3557] text-[#2A9D8F]">
                <Camera className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#2A9D8F]">
                  Acervo Autoral da Turma 83631
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#1D3557]">
                  Galeria com as 12 Fotografias de Campo em Valença
                </h3>
              </div>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#1D3557]/60 transition-transform duration-300 ${
                galleryOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {galleryOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-[#1D3557]/8"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 p-6">
                  {VALENCA_FIELD_PHOTOS.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1D3557] text-left cursor-pointer"
                    >
                      <img
                        src={photo.src}
                        alt={photo.description}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90" />
                      <div className="absolute bottom-2.5 left-3 right-3">
                        <span className="block text-[10px] font-bold text-[#2A9D8F]">
                          #{String(idx + 1).padStart(2, '0')} • {photo.placeName}
                        </span>
                        <span className="block text-xs font-semibold text-white truncate">
                          {photo.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox simples da galeria de campo */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full overflow-hidden rounded-3xl bg-[#18273C] text-white border border-white/15"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
                aria-label="Fechar foto"
              >
                <X className="h-4.5 w-4.5" />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.description}
                className="w-full max-h-[70vh] object-cover"
              />
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2A9D8F]">
                  {lightboxPhoto.placeName}
                </span>
                <h4 className="text-lg font-bold mt-0.5">{lightboxPhoto.title}</h4>
                <p className="text-sm text-white/75 mt-1">{lightboxPhoto.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
