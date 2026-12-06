import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Menu, X, Calendar } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  favoritesCount: number;
  onOpenFavorites: () => void;
}

const NAV_ITEMS = [
  { id: 'destinos', label: 'Destinos' },
  { id: 'explorar', label: 'Explorar' },
  { id: 'escala-6x1', label: 'Escala 6x1' },
  { id: 'projeto-lei', label: 'Leis' },
  { id: 'mercosul', label: 'Mercosul' },
  { id: 'pesquisa', label: 'Pesquisa' },
  { id: 'sobre', label: 'Sobre' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  favoritesCount,
  onOpenFavorites,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#111C2D]/88 backdrop-blur-xl border-b border-white/10 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
          : 'bg-gradient-to-b from-[#111C2D]/80 via-[#111C2D]/35 to-transparent py-4'
      }`}
    >
      {/* Barra de progresso de leitura no topo */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-[#2A9D8F] via-[#A8DADC] to-[#4DC4B5] z-[60]"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#destinos"
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] rounded-xl"
          aria-label="Respira Valença - Voltar ao início"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação Principal" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors rounded-full ${
                  isActive
                    ? 'text-[#F1FAEE]'
                    : 'text-[#F1FAEE]/70 hover:text-[#F1FAEE]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Ações do Cabeçalho */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenFavorites}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#F1FAEE] transition hover:bg-white/16 hover:border-[#2A9D8F]/60 active:scale-95 cursor-pointer"
            aria-label={`Ver lugares favoritos (${favoritesCount})`}
            title="Lugares favoritos"
          >
            <Heart
              className={`h-4 w-4 transition ${
                favoritesCount > 0 ? 'fill-[#2A9D8F] text-[#2A9D8F]' : ''
              }`}
            />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#2A9D8F] px-1 text-[10px] font-bold text-[#111C2D]">
                {favoritesCount}
              </span>
            )}
          </button>

          <a
            href="#planejador"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2A9D8F] px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase text-[#111C2D] transition hover:bg-[#3DB3A4] active:scale-95 shadow-lg shadow-[#2A9D8F]/15"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Meu Dia de Folga</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#F1FAEE] transition hover:bg-white/16 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Animado */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#111C2D]/98 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-white/10 text-[#2A9D8F]'
                        : 'text-[#F1FAEE]/85 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2A9D8F]" />}
                  </a>
                );
              })}

              <a
                href="#planejador"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2A9D8F] px-4 py-3 text-sm font-bold text-[#111C2D]"
              >
                <Calendar className="h-4 w-4" />
                <span>Planejar Meu Dia de Folga</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
