import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Heart,
  Play,
  Pause,
  Info,
  ArrowDown,
} from 'lucide-react';
import { VALENCA_PLACES, ValencaPlace } from '../data/siteData';

interface CinematicHeroProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectPlaceDetails: (place: ValencaPlace) => void;
}

const AUTOPLAY_MS = 6500;

/**
 * Carrossel Cinematográfico de Pontos Turísticos de Valença-BA
 * Inspirado diretamente no vídeo de referência:
 * - Imagem full-bleed do destino ativo com zoom suave (Ken Burns) e profundidade
 * - Tipografia monumental à esquerda com reveal vertical
 * - Cartões verticais sobrepostos à direita com os próximos destinos
 * - Transição suave ao clicar nos cartões, setas, teclado ou swipe mobile
 * - Barra de progresso + numeração gigante (01 .. 07)
 */
export const CinematicHero: React.FC<CinematicHeroProps> = ({
  favorites,
  onToggleFavorite,
  onSelectPlaceDetails,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const total = VALENCA_PLACES.length;
  const activePlace = VALENCA_PLACES[activeIndex];
  const isFav = favorites.includes(activePlace.id);

  // Próximos destinos ordenados na fila lateral (como no vídeo)
  const upcomingPlaces = Array.from({ length: total - 1 }, (_, offset) => {
    const idx = (activeIndex + 1 + offset) % total;
    return { place: VALENCA_PLACES[idx], index: idx };
  });

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goTo = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      setDirection(targetIdx > activeIndex ? 1 : -1);
      setActiveIndex(targetIdx);
    },
    [activeIndex]
  );

  // Auto-play suave (pausa automaticamente se prefers-reduced-motion)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion, goNext, activeIndex]);

  // Navegação por teclado quando no topo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight * 0.8) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  // Gestos de deslizar (touch swipe) no mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const formattedNumber = String(activeIndex + 1).padStart(2, '0');
  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      id="destinos"
      aria-label="Destinos turísticos e de lazer em Valença, Bahia"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#111C2D] text-[#F1FAEE] flex flex-col justify-between pt-24 pb-8 sm:pb-10"
    >
      {/* 1. BACKGROUND FULL-BLEED CINEMATOGRÁFICO */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activePlace.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 1.09,
                    x: direction > 0 ? 40 : -40,
                  }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.98,
                    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={activePlace.image}
              alt={activePlace.name}
              className={`h-full w-full object-cover object-center ${
                prefersReducedMotion ? '' : 'animate-ken-burns'
              }`}
              fetchPriority="high"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradientes cinematográficos para contraste e profundidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1726]/90 via-[#0D1726]/55 to-[#0D1726]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D] via-transparent to-[#0D1726]/55" />
      </div>

      {/* 2. CONTEÚDO PRINCIPAL: ESQUERDA (TEXTO MONUMENTAL) + DIREITA (CARDS SOBREPOSTOS) */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Coluna Esquerda: Destino Ativo */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlace.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Linha dourada + Eyebrow */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-[2.5px] w-7 rounded-full bg-[#2A9D8F]" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#F1FAEE]/85">
                    {activePlace.eyebrow}
                  </span>
                </div>

                {/* Título Monumental */}
                <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-bold uppercase leading-[0.95] tracking-[0.02em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
                  {activePlace.shortName}
                </h1>

                {/* Descrição Curta */}
                <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#F1FAEE]/85">
                  {activePlace.description}
                </p>

                {/* Meta compacta */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#F1FAEE]/75">
                  <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 font-medium text-[#A8DADC]">
                    {activePlace.accessCost}
                  </span>
                  <span className="rounded-full bg-white/8 backdrop-blur-md border border-white/10 px-3 py-1">
                    {activePlace.tags.periodoIdeal}
                  </span>
                </div>

                {/* Controles de Ação (Inspirado no botão circular dourado + pill outline do vídeo) */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(activePlace.id)}
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition active:scale-95 cursor-pointer shadow-lg ${
                      isFav
                        ? 'bg-[#2A9D8F] text-[#F1FAEE]'
                        : 'bg-[#2A9D8F] text-[#F1FAEE] hover:bg-[#3DB3A4]'
                    }`}
                    aria-label={isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
                    title={isFav ? 'Nos seus favoritos' : 'Salvar destino'}
                  >
                    <Heart className={`h-4.5 w-4.5 ${isFav ? 'fill-[#F1FAEE]' : ''}`} />
                  </button>

                  <a
                    href={activePlace.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-md px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-white transition hover:bg-white hover:text-[#111C2D]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Ver no Mapa</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPlaceDetails(activePlace)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 backdrop-blur-md px-4 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-white/90 transition hover:bg-white/15 cursor-pointer"
                  >
                    <Info className="h-3.5 w-3.5 text-[#2A9D8F]" />
                    <span>Detalhes &amp; Fotos</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Coluna Direita: Fila de Cartões Laterais Sobrepostos (Exatamente como no vídeo) */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="flex items-center justify-between mb-3 lg:hidden">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                Próximos destinos • Deslize ou toque
              </span>
            </div>

            <div className="flex gap-3.5 sm:gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory lg:snap-none no-scrollbar">
              {upcomingPlaces.slice(0, 4).map(({ place, index }, cardPos) => (
                <motion.button
                  key={place.id}
                  layout
                  type="button"
                  onClick={() => goTo(index)}
                  whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                  className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl border text-left shadow-[0_20px_50px_rgba(0,0,0,0.55)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] ${
                    cardPos === 0
                      ? 'w-44 h-60 sm:w-48 sm:h-72 border-[#2A9D8F]/60 ring-1 ring-[#2A9D8F]/30'
                      : 'w-40 h-56 sm:w-44 sm:h-68 border-white/15 opacity-90 hover:opacity-100'
                  }`}
                >
                  <img
                    src={place.image}
                    alt={place.shortName}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-2 py-0.5 text-[10px] font-bold text-white/90">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <span className="block text-[10px] font-medium tracking-[0.1em] uppercase text-[#2A9D8F] truncate">
                      {place.categories[0]}
                    </span>
                    <span className="mt-0.5 block font-display text-lg sm:text-xl font-bold uppercase leading-tight text-white">
                      {place.shortName}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. RODAPÉ DO CARROSSEL: SETAS + BARRA DE PROGRESSO + NUMERAÇÃO GIGANTE */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
          {/* Esquerda: Contexto do Projeto + Scroll cue */}
          <div className="hidden md:flex items-center gap-3 text-xs text-white/65">
            <a
              href="#explorar"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-white/80 hover:border-[#2A9D8F]/50 hover:text-white transition"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#2A9D8F]" />
              <span>Seu tempo livre também importa</span>
            </a>
          </div>

          {/* Centro/Direita: Setas + Progresso + Número 01 */}
          <div className="flex flex-1 md:flex-initial items-center gap-4 sm:gap-5 justify-between md:justify-end">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/8 backdrop-blur-md text-white transition hover:bg-white hover:text-[#111C2D] active:scale-95 cursor-pointer"
                aria-label="Destino anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/8 backdrop-blur-md text-white transition hover:bg-white hover:text-[#111C2D] active:scale-95 cursor-pointer"
                aria-label="Próximo destino"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:bg-white/15 hover:text-white cursor-pointer"
                aria-label={isPlaying ? 'Pausar transição automática' : 'Retomar transição automática'}
                title={isPlaying ? 'Pausar' : 'Reproduzir'}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* Barra de progresso horizontal */}
            <div className="hidden sm:block w-36 md:w-52 h-[2px] rounded-full bg-white/20 overflow-hidden">
              <motion.div
                className="h-full bg-[#2A9D8F]"
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Numeração gigante estilo vídeo */}
            <div className="flex items-baseline gap-1 font-display select-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={formattedNumber}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="text-3xl sm:text-4xl font-bold text-white leading-none"
                >
                  {formattedNumber}
                </motion.span>
              </AnimatePresence>
              <span className="text-sm text-white/45">/ 0{total}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
