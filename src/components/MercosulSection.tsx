import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe2, MapPin, Clock, Calendar, Scale, Building2, MessageSquare, X } from 'lucide-react';
import { MERCOSUL_COUNTRIES, MercosulCountry } from '../data/siteData';

/** Bandeiras oficiais estilizadas em SVG nítido para cada país do Mercosul */
const CountryFlagSVG: React.FC<{ id: MercosulCountry['id']; className?: string }> = ({
  id,
  className = '',
}) => {
  switch (id) {
    case 'brasil':
      return (
        <svg viewBox="0 0 600 360" className={className} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="360" fill="#196F3D" />
          <polygon points="300,34 550,180 300,326 50,180" fill="#F4C430" />
          <circle cx="300" cy="180" r="82" fill="#183A7A" />
          <path d="M222 164 Q300 132 378 190" stroke="#FFFFFF" strokeWidth="13" fill="none" />
        </svg>
      );
    case 'argentina':
      return (
        <svg viewBox="0 0 600 360" className={className} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="120" fill="#6BB1E0" />
          <rect y="120" width="600" height="120" fill="#FFFFFF" />
          <rect y="240" width="600" height="120" fill="#6BB1E0" />
          <circle cx="300" cy="180" r="32" fill="#E8A825" />
          <circle cx="300" cy="180" r="40" fill="none" stroke="#E8A825" strokeWidth="3" strokeDasharray="6 6" />
        </svg>
      );
    case 'uruguai':
      return (
        <svg viewBox="0 0 600 360" className={className} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="360" fill="#FFFFFF" />
          <rect y="40" width="600" height="40" fill="#1E5AA8" />
          <rect y="120" width="600" height="40" fill="#1E5AA8" />
          <rect y="200" width="600" height="40" fill="#1E5AA8" />
          <rect y="280" width="600" height="40" fill="#1E5AA8" />
          <rect width="220" height="200" fill="#FFFFFF" />
          <circle cx="110" cy="100" r="38" fill="#E8A825" />
          <circle cx="110" cy="100" r="48" fill="none" stroke="#E8A825" strokeWidth="3" strokeDasharray="7 6" />
        </svg>
      );
    case 'paraguai':
      return (
        <svg viewBox="0 0 600 360" className={className} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="120" fill="#CE352E" />
          <rect y="120" width="600" height="120" fill="#FFFFFF" />
          <rect y="240" width="600" height="120" fill="#1B4696" />
          <circle cx="300" cy="180" r="30" fill="none" stroke="#2A9D8F" strokeWidth="6" />
          <circle cx="300" cy="180" r="10" fill="#E8A825" />
        </svg>
      );
    case 'bolivia':
      return (
        <svg viewBox="0 0 600 360" className={className} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="120" fill="#CE352E" />
          <rect y="120" width="600" height="120" fill="#F4C430" />
          <rect y="240" width="600" height="120" fill="#1D7A3C" />
        </svg>
      );
  }
};

/**
 * Seção Interativa dos Países do Mercosul
 * - Estado inicial: limpo, apenas cartões dos 5 países sem textos longos expostos.
 * - Ao clicar: o país selecionado revela sua bandeira com animação + informações em cascata.
 * - Clicar novamente recolhe; clicar em outro país faz a transição suave.
 */
export const MercosulSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<MercosulCountry['id'] | null>(null);

  const selectedCountry = MERCOSUL_COUNTRIES.find((c) => c.id === selectedId) || null;

  const handleSelect = (id: MercosulCountry['id']) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="mercosul"
      className="relative bg-[#142236] text-[#F1FAEE] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#4DC4B5] mb-3">
            Comparativo Internacional • Mercosul
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
            A Jornada nos Países do Mercosul
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
            Nenhum país do bloco possui uma lei chamada “escala 6x1”: o regime surge da combinação
            entre o limite semanal (Convenções nº 1 e nº 14 da OIT) e o descanso obrigatório.{' '}
            <strong className="text-[#4DC4B5]">Selecione um país abaixo</strong> para revelar sua
            bandeira e legislação.
          </p>
        </div>

        {/* Composição limpa com os 5 cartões dos países (informações escondidas inicialmente) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {MERCOSUL_COUNTRIES.map((country) => {
            const isSelected = selectedId === country.id;
            const hasOtherSelected = selectedId !== null && !isSelected;

            return (
              <motion.button
                key={country.id}
                layout
                type="button"
                onClick={() => handleSelect(country.id)}
                aria-expanded={isSelected}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border p-5 text-left transition-all duration-300 cursor-pointer min-h-[148px] ${
                  isSelected
                    ? 'border-[#4DC4B5] bg-[#203552]'
                    : hasOtherSelected
                    ? 'border-white/10 bg-[#1B2D45] opacity-55 hover:opacity-100'
                    : 'border-white/12 bg-[#1B2D45] hover:border-white/30'
                }`}
              >
                {/* Faixa de cor sutil no topo */}
                <span
                  className="h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: country.accent }}
                />

                <div className="mt-6">
                  <span className="font-display text-xs font-bold tracking-[0.2em] uppercase text-white/45">
                    {country.code}
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {country.name}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] font-semibold">
                  <span className={isSelected ? 'text-[#2A9D8F]' : 'text-white/50 group-hover:text-white/80'}>
                    {isSelected ? 'Selecionado' : 'Revelar bandeira'}
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? 'border-[#2A9D8F] bg-[#2A9D8F] text-[#F1FAEE]'
                        : 'border-white/15 text-white/60 group-hover:border-white/40'
                    }`}
                  >
                    {isSelected ? '−' : '+'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Painel Expansível com Animação da Bandeira e Dados em Cascata */}
        <AnimatePresence mode="wait">
          {selectedCountry && (
            <motion.div
              key={selectedCountry.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 overflow-hidden rounded-xl border border-white/12 bg-[#18273C]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Coluna da Bandeira Animada */}
                <div className="relative lg:col-span-5 min-h-[220px] sm:min-h-[260px] overflow-hidden bg-black/40">
                  <motion.div
                    initial={{ scale: 1.18, opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ scale: 1, opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <CountryFlagSVG
                      id={selectedCountry.id}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142236] via-black/25 to-transparent" />

                  <div className="absolute bottom-5 left-6 right-6">
                    <span className="inline-block rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#A8DADC]">
                      {selectedCountry.status}
                    </span>
                    <h3 className="mt-2 font-display text-4xl font-bold uppercase text-white">
                      {selectedCountry.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                      <MapPin className="h-3.5 w-3.5 text-[#2A9D8F]" />
                      <span>Capital: {selectedCountry.capital}</span>
                    </div>
                  </div>
                </div>

                {/* Coluna das Informações em Cascata */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 }}
                        className="rounded-2xl bg-white/[0.05] border border-white/10 p-4"
                      >
                        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/55">
                          <Clock className="h-3.5 w-3.5 text-[#2A9D8F]" />
                          Jornada Máxima
                        </span>
                        <strong className="mt-1 block text-base font-bold text-white">
                          {selectedCountry.limit}
                        </strong>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.18 }}
                        className="rounded-2xl bg-white/[0.05] border border-white/10 p-4"
                      >
                        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/55">
                          <Calendar className="h-3.5 w-3.5 text-[#4DC4B5]" />
                          Descanso Semanal
                        </span>
                        <strong className="mt-1 block text-base font-bold text-white">
                          {selectedCountry.rest}
                        </strong>
                      </motion.div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Recolher informações do país"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 hover:bg-white/15 hover:text-white transition cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-4 text-sm">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.24 }}
                      className="flex items-start gap-3"
                    >
                      <Scale className="h-4 w-4 text-[#2A9D8F] shrink-0 mt-1" />
                      <div>
                        <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">
                          Marco Legal
                        </strong>
                        <p className="text-white/75 leading-relaxed">{selectedCountry.marco}</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="flex items-start gap-3"
                    >
                      <Building2 className="h-4 w-4 text-[#4DC4B5] shrink-0 mt-1" />
                      <div>
                        <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">
                          Setores Principais
                        </strong>
                        <p className="text-white/75 leading-relaxed">{selectedCountry.setores}</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.36 }}
                      className="flex items-start gap-3"
                    >
                      <MessageSquare className="h-4 w-4 text-[#2A9D8F] shrink-0 mt-1" />
                      <div>
                        <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">
                          Situação e Debate
                        </strong>
                        <p className="text-white/75 leading-relaxed">{selectedCountry.reforma}</p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
