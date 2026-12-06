import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ArrowUp } from 'lucide-react';
import { PROJECT_AUTHORS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export const AboutFooter: React.FC = () => {
  const [showTeam, setShowTeam] = useState(false);

  return (
    <>
      <section
        id="sobre"
        className="bg-[#F1FAEE] text-[#1D3557] py-20 sm:py-24 border-t border-[#1D3557]/8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#1D3557]/6 px-4 py-1.5 text-xs font-bold text-[#1D3557]">
                <span className="flex gap-1" aria-hidden="true">
                  <i className="h-2 w-2 rounded-xs bg-[#BA3B3B]" />
                  <i className="h-2 w-2 rounded-xs bg-[#2A9D8F]" />
                  <i className="h-2 w-2 rounded-xs bg-[#2A9D8F]" />
                </span>
                <span>IFBA Campus Valença • Curso de Informática • Turma 83631</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D3557]">
                Sobre o Projeto
              </h2>

              <p className="text-sm sm:text-base text-[#1D3557]/75 leading-relaxed">
                Desenvolvido para a Prática Profissional Articulada (PPA) do{' '}
                <strong className="text-[#1D3557]">
                  Instituto Federal da Bahia (IFBA) — Campus Valença
                </strong>
                , este site une a pesquisa teórica sobre os impactos da{' '}
                <strong className="text-[#1D3557]">escala 6x1 no Mercosul</strong> com os dados
                coletados em campo junto a 30 moradores sobre os espaços públicos de lazer de
                Valença-BA.
              </p>

              <p className="text-xs sm:text-sm text-[#1D3557]/60 leading-relaxed">
                <strong className="text-[#1D3557]">Créditos Fotográficos:</strong> Acervo autoral
                de campo da Turma 83631 (IFBA Valença) e imagens verificadas de Valença-BA via
                Wikimedia Commons (CC BY-SA).
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-white border border-[#1D3557]/12 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowTeam((p) => !p)}
                aria-expanded={showTeam}
                className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-[#E6F2F1] transition cursor-pointer"
              >
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#2A9D8F]">
                    Autores do Projeto
                  </span>
                  <h3 className="text-base font-bold text-[#1D3557]">
                    Equipe — Turma 83631 ({PROJECT_AUTHORS.length} estudantes)
                  </h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-[#1D3557]/60 transition-transform ${
                    showTeam ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {showTeam && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden border-t border-[#1D3557]/8"
                  >
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 p-6 text-xs sm:text-sm text-[#1D3557]/80">
                      {PROJECT_AUTHORS.map((name) => (
                        <li key={name} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2A9D8F] shrink-0" />
                          <span>{name}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <blockquote className="mt-14 border-t border-b border-[#1D3557]/15 py-10 text-center">
            <p className="font-serif italic text-2xl sm:text-4xl text-[#1D3557] leading-snug">
              “Descansar não é perder tempo. É também uma parte essencial de viver.”
            </p>
          </blockquote>
        </div>
      </section>

      <footer className="bg-[#111C2D] text-[#F1FAEE]/70 border-t border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <BrandLogo variant="light" />

          <p className="text-xs text-center sm:text-left">
            &copy; 2025–2026 IFBA Campus Valença • Curso de Informática • Projeto PPA Turma 83631.
          </p>

          <a
            href="#destinos"
            aria-label="Voltar ao topo"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/12 transition"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#2A9D8F]" />
            <span>Topo</span>
          </a>
        </div>
      </footer>
    </>
  );
};
