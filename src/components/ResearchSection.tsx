import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { BarChart3, ChevronDown, Info, Table2 } from 'lucide-react';
import { PESQUISA_VALENCA_DATA } from '../data/siteData';

function formatPct(num: number): string {
  return Number(num).toFixed(1).replace('.0', '').replace('.', ',') + '%';
}

const AnimatedNumber: React.FC<{ value: number; decimals?: number; suffix?: string }> = ({
  value,
  decimals = 0,
  suffix = '%',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace('.', ',')
      : Math.round(display).toString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

interface HorizontalBarListProps {
  items: { label: string; value: number; sublabel?: string; highlight?: boolean }[];
  maxValue: number;
  unit: string;
}

const HorizontalBarList: React.FC<HorizontalBarListProps> = ({ items, maxValue, unit }) => (
  <div className="space-y-3">
    {items.map((item, idx) => {
      const pctWidth = maxValue > 0 ? Math.max(item.value > 0 ? 4 : 0, (item.value / maxValue) * 100) : 0;
      const barColor =
        idx === 0 ? '#BA3B3B' : idx === 1 ? '#2A9D8F' : idx === 2 ? '#1D3557' : '#5C8EA8';

      return (
        <div key={item.label}>
          <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm mb-1">
            <span className="font-medium text-[#1D3557]/85">{item.label}</span>
            <span className="shrink-0 font-bold text-[#1D3557]">
              {item.value}{' '}
              <span className="font-normal text-[#1D3557]/55">
                {item.sublabel ? item.sublabel : unit}
              </span>
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#D5E8E7] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${pctWidth}%` }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ backgroundColor: barColor }}
            />
          </div>
        </div>
      );
    })}
  </div>
);

type DonutKey = 'utilizacao' | 'dificuldade' | 'atendimento' | 'perfil';

const DONUT_CONFIG: Record<
  DonutKey,
  {
    tab: string;
    title: string;
    question: string;
    centerVal: string;
    centerSub: string;
    data: { label: string; count: number; pct: number; color: string }[];
  }
> = {
  utilizacao: {
    tab: 'Uso',
    title: 'Utilização dos espaços',
    question: 'Q2.2 — Costuma realizar lazer nos espaços públicos?',
    centerVal: '66,7%',
    centerSub: 'Não usam (20)',
    data: PESQUISA_VALENCA_DATA.utilizacaoEspacos,
  },
  dificuldade: {
    tab: 'Dificuldade',
    title: 'Dificuldades de acesso',
    question: 'Q3.1 — Enfrenta dificuldades para acessar os espaços?',
    centerVal: '60%',
    centerSub: 'Com dificuldade (18)',
    data: PESQUISA_VALENCA_DATA.dificuldadesAcessoBinario,
  },
  atendimento: {
    tab: 'Atende?',
    title: 'Atendem às necessidades?',
    question: 'Q3.3 — Os espaços públicos atendem às necessidades?',
    centerVal: '46,7%',
    centerSub: 'Parcialmente (14)',
    data: PESQUISA_VALENCA_DATA.atendimentoNecessidades,
  },
  perfil: {
    tab: 'Idade',
    title: 'Faixa etária',
    question: 'Q1.1 — Perfil etário dos 30 entrevistados',
    centerVal: '43,3%',
    centerSub: '18 a 29 anos (13)',
    data: PESQUISA_VALENCA_DATA.faixaEtaria,
  },
};

export const ResearchSection: React.FC = () => {
  const [donutMode, setDonutMode] = useState<DonutKey>('utilizacao');
  const [showFullPanel, setShowFullPanel] = useState(false);
  const [structView, setStructView] = useState<'bars' | 'table'>('bars');

  const activeDonut = DONUT_CONFIG[donutMode];
  const r = 64;
  const cx = 92;
  const cy = 92;
  const circ = 2 * Math.PI * r;
  let acc = 0;

  return (
    <section id="pesquisa" className="bg-[#F1FAEE] text-[#1D3557] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="max-w-2xl mb-12 pb-8 border-b border-[#1D3557]/12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2A9D8F] mb-2.5">
            Pesquisa de Campo em Valença • n = 30
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#1D3557] leading-[1.02]">
            Dados da Nossa Pesquisa
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#1D3557]/75 leading-relaxed">
            Resultados consolidados de 30 entrevistados sobre acesso, segurança e estrutura dos
            espaços públicos de lazer em Valença-BA.
          </p>
        </div>

        {/* 1. HIERARQUIA PRINCIPAL: 4 KPIs EM GRADE EDITORIAL LIMPA */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <article className="border-t-2 border-[#1D3557] pt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1D3557]/55">
              Acesso ao Lazer
            </span>
            <div className="mt-1.5 font-display text-4xl sm:text-5xl font-bold text-[#1D3557]">
              <AnimatedNumber value={60} decimals={0} />
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#1D3557]/70">
              <strong>18 de 30</strong> enfrentam dificuldades para acessar o lazer.
            </p>
          </article>

          <article className="border-t-2 border-[#BA3B3B] pt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#BA3B3B]">
              Segurança à Noite
            </span>
            <div className="mt-1.5 font-display text-4xl sm:text-5xl font-bold text-[#BA3B3B]">
              <AnimatedNumber value={76.7} decimals={1} />
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#1D3557]/70">
              <strong>23 de 30</strong> não se sentem seguros nos espaços à noite.
            </p>
          </article>

          <article className="border-t-2 border-[#1D3557] pt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1D3557]/55">
              Baixa Utilização
            </span>
            <div className="mt-1.5 font-display text-4xl sm:text-5xl font-bold text-[#1D3557]">
              <AnimatedNumber value={66.7} decimals={1} />
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#1D3557]/70">
              <strong>20 de 30</strong> não costumam usar os espaços públicos.
            </p>
          </article>

          <article className="border-t-2 border-[#1D3557] pt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1D3557]/55">
              Frequência
            </span>
            <div className="mt-1.5 font-display text-4xl sm:text-5xl font-bold text-[#1D3557]">
              <AnimatedNumber value={46.7} decimals={1} />
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#1D3557]/70">
              <strong>14 de 30</strong> frequentam esses espaços raramente.
            </p>
          </article>
        </div>

        {/* 2. PAINEL COMPACTO COM OS 3 GRÁFICOS ESSENCIAIS PADRONIZADOS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Segurança Dia vs Noite */}
          <article className="lg:col-span-6 rounded-xl bg-white border border-[#1D3557]/10 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                Questões 5.1 e 5.2 • n = 30
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#1D3557]">
                Sensação de segurança: Dia vs. Noite
              </h3>
              <p className="mt-1 text-xs text-[#1D3557]/65">
                A percepção de insegurança salta de 33,3% durante o dia para 76,7% à noite.
              </p>

              <div className="mt-6 space-y-5">
                {[
                  { label: 'Durante o Dia (5.1)', data: PESQUISA_VALENCA_DATA.segurancaComparativo.dia },
                  { label: 'Durante a Noite (5.2)', data: PESQUISA_VALENCA_DATA.segurancaComparativo.noite },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="text-xs font-bold text-[#1D3557] mb-2">{row.label}</div>
                    <div className="flex h-9 w-full overflow-hidden rounded-xl">
                      {row.data.map((seg) => (
                        <div
                          key={seg.label}
                          style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
                          className="flex items-center justify-center text-[11px] font-bold text-white px-1"
                          title={`${seg.label}: ${seg.count} (${formatPct(seg.pct)})`}
                        >
                          {seg.pct >= 15 ? formatPct(seg.pct) : ''}
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#1D3557]/70">
                      {row.data.map((seg) => (
                        <span key={seg.label} className="inline-flex items-center gap-1.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: seg.color }}
                          />
                          <span>
                            {seg.label}: <strong>{seg.count}</strong> ({formatPct(seg.pct)})
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Rosca Interativa Padronizada */}
          <article className="lg:col-span-6 rounded-xl bg-white border border-[#1D3557]/10 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                  Indicadores Gerais • n = 30
                </span>
                <h3 className="mt-0.5 text-lg font-bold text-[#1D3557]">{activeDonut.title}</h3>
              </div>

              <div className="inline-flex rounded-full bg-[#F1FAEE] p-1" role="tablist">
                {(Object.keys(DONUT_CONFIG) as DonutKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={donutMode === key}
                    onClick={() => setDonutMode(key)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                      donutMode === key
                        ? 'bg-[#1D3557] text-white'
                        : 'text-[#1D3557]/65 hover:text-[#1D3557]'
                    }`}
                  >
                    {DONUT_CONFIG[key].tab}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#1D3557]/60 mb-5">{activeDonut.question}</p>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 flex justify-center">
                <svg viewBox="0 0 184 184" className="w-40 h-40">
                  {activeDonut.data.map((item) => {
                    const frac = item.count / 30;
                    const dash = frac * circ;
                    const offset = -acc * circ;
                    acc += frac;
                    return (
                      <circle
                        key={item.label}
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill="transparent"
                        stroke={item.color}
                        strokeWidth="22"
                        strokeDasharray={`${dash} ${circ}`}
                        strokeDashoffset={offset}
                        transform={`rotate(-90 ${cx} ${cy})`}
                      />
                    );
                  })}
                  <text
                    x={cx}
                    y={cy - 2}
                    textAnchor="middle"
                    className="fill-[#1D3557] font-display text-2xl font-bold"
                  >
                    {activeDonut.centerVal}
                  </text>
                  <text
                    x={cx}
                    y={cy + 14}
                    textAnchor="middle"
                    className="fill-[#1D3557]/60 text-[10px] font-semibold"
                  >
                    {activeDonut.centerSub}
                  </text>
                </svg>
              </div>

              <div className="sm:col-span-7 space-y-2.5">
                {activeDonut.data.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 text-xs sm:text-sm pb-2 border-b border-[#1D3557]/6 last:border-0"
                  >
                    <span className="inline-flex items-center gap-2 text-[#1D3557]/80">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </span>
                    <strong className="shrink-0 text-[#1D3557]">
                      {item.count} ({formatPct(item.pct)})
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Principais Dificuldades Relatadas */}
          <article className="lg:col-span-12 rounded-xl bg-white border border-[#1D3557]/10 p-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                  Questão 3.2 • Múltipla escolha (menções)
                </span>
                <h3 className="mt-0.5 text-lg font-bold text-[#1D3557]">
                  Principais dificuldades para acessar espaços de lazer
                </h3>
              </div>
              <span className="text-xs text-[#1D3557]/55">
                Falta de segurança, estrutura e cansaço pós-trabalho lideram as menções
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              <HorizontalBarList
                items={PESQUISA_VALENCA_DATA.principaisDificuldadesMencoes
                  .slice(0, 5)
                  .map((i) => ({ label: i.label, value: i.mentions }))}
                maxValue={12}
                unit="menções"
              />
              <HorizontalBarList
                items={PESQUISA_VALENCA_DATA.principaisDificuldadesMencoes
                  .slice(5)
                  .map((i) => ({ label: i.label, value: i.mentions }))}
                maxValue={12}
                unit="menções"
              />
            </div>
          </article>
        </div>

        {/* 3. ÁREA EXPANSÍVEL: DADOS COMPLETOS (FREQUÊNCIA, ESTRUTURA, FATORES E DESCOBERTA) */}
        <div className="mt-6 rounded-xl border border-[#1D3557]/12 bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setShowFullPanel((prev) => !prev)}
            aria-expanded={showFullPanel}
            className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-[#E6F2F1] transition cursor-pointer"
          >
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#2A9D8F]">
                Detalhamento Completo da Pesquisa
              </span>
              <span className="text-base font-bold text-[#1D3557]">
                {showFullPanel
                  ? 'Ocultar gráficos complementares e tabela de estrutura'
                  : 'Expandir: Frequência, Avaliação da Estrutura (Q4.1), Fatores e Descoberta'}
              </span>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#1D3557]/60 transition-transform duration-300 ${
                showFullPanel ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {showFullPanel && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden border-t border-[#1D3557]/8"
              >
                <div className="p-6 space-y-8 bg-[#E6F2F1]/60">
                  {/* Frequência de Utilização */}
                  <div className="rounded-2xl bg-white border border-[#1D3557]/8 p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                      Questão 2.1 • n = 30
                    </span>
                    <h4 className="text-base font-bold text-[#1D3557] mb-4">
                      Frequência de utilização dos espaços públicos
                    </h4>
                    <HorizontalBarList
                      items={PESQUISA_VALENCA_DATA.frequenciaUtilizacao.map((i) => ({
                        label: i.label,
                        value: i.count,
                        sublabel: `(${formatPct(i.pct)})`,
                      }))}
                      maxValue={15}
                      unit=""
                    />
                  </div>

                  {/* Avaliação da Estrutura (Q4.1) */}
                  <div className="rounded-2xl bg-white border border-[#1D3557]/8 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                          Questão 4.1 • Conservação e Estrutura (n = 30)
                        </span>
                        <h4 className="text-base font-bold text-[#1D3557]">
                          Avaliação da estrutura dos espaços públicos
                        </h4>
                      </div>
                      <div className="inline-flex rounded-full bg-[#F1FAEE] p-1">
                        <button
                          type="button"
                          onClick={() => setStructView('bars')}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                            structView === 'bars' ? 'bg-[#1D3557] text-white' : 'text-[#1D3557]/65'
                          }`}
                        >
                          <BarChart3 className="h-3.5 w-3.5" />
                          Barras
                        </button>
                        <button
                          type="button"
                          onClick={() => setStructView('table')}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                            structView === 'table' ? 'bg-[#1D3557] text-white' : 'text-[#1D3557]/65'
                          }`}
                        >
                          <Table2 className="h-3.5 w-3.5" />
                          Tabela
                        </button>
                      </div>
                    </div>

                    {structView === 'bars' ? (
                      <div className="space-y-4">
                        {PESQUISA_VALENCA_DATA.avaliacaoEstrutura.map((row) => (
                          <div key={row.aspecto}>
                            <div className="flex justify-between text-xs font-bold text-[#1D3557] mb-1">
                              <span>{row.aspecto}</span>
                              <span className="text-[#BA3B3B]">Ruim: {row.ruim}/30</span>
                            </div>
                            <div className="flex h-6 w-full overflow-hidden rounded-lg text-[10px] font-bold text-white">
                              <div
                                style={{ width: `${(row.ruim / 30) * 100}%` }}
                                className="bg-[#BA3B3B] flex items-center justify-center"
                                title={`Ruim: ${row.ruim}`}
                              >
                                {row.ruim}
                              </div>
                              <div
                                style={{ width: `${(row.regular / 30) * 100}%` }}
                                className="bg-[#2A9D8F] flex items-center justify-center"
                                title={`Regular: ${row.regular}`}
                              >
                                {row.regular}
                              </div>
                              <div
                                style={{ width: `${(row.bom / 30) * 100}%` }}
                                className="bg-[#2A9D8F] flex items-center justify-center"
                                title={`Bom: ${row.bom}`}
                              >
                                {row.bom}
                              </div>
                              <div
                                style={{ width: `${(row.otimo / 30) * 100}%` }}
                                className="bg-[#2A8FB4] flex items-center justify-center"
                                title={`Ótimo: ${row.otimo}`}
                              />
                              <div
                                style={{ width: `${(row.naoSeAplica / 30) * 100}%` }}
                                className="bg-[#A3B0A8] flex items-center justify-center"
                                title={`Não se aplica: ${row.naoSeAplica}`}
                              >
                                {row.naoSeAplica}
                              </div>
                            </div>
                          </div>
                        ))}
                        <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#1D3557]/70">
                          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#BA3B3B]" />Ruim</span>
                          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#2A9D8F]" />Regular</span>
                          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#2A9D8F]" />Bom</span>
                          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#2A8FB4]" />Ótimo (1 em cada)</span>
                          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#A3B0A8]" />Não se aplica</span>
                        </div>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-[#1D3557]/10 text-[#1D3557]/60">
                              <th className="py-2.5 pr-4 font-bold">Aspecto</th>
                              <th className="py-2.5 px-3 text-right font-bold">Ruim</th>
                              <th className="py-2.5 px-3 text-right font-bold">Regular</th>
                              <th className="py-2.5 px-3 text-right font-bold">Bom</th>
                              <th className="py-2.5 px-3 text-right font-bold">Ótimo</th>
                              <th className="py-2.5 pl-3 text-right font-bold">N/A</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#1D3557]/6">
                            {PESQUISA_VALENCA_DATA.avaliacaoEstrutura.map((row) => (
                              <tr key={row.aspecto}>
                                <th className="py-2.5 pr-4 font-semibold">{row.aspecto}</th>
                                <td className="py-2.5 px-3 text-right font-bold text-[#BA3B3B]">
                                  {row.ruim}
                                </td>
                                <td className="py-2.5 px-3 text-right">{row.regular}</td>
                                <td className="py-2.5 px-3 text-right">{row.bom}</td>
                                <td className="py-2.5 px-3 text-right">{row.otimo}</td>
                                <td className="py-2.5 pl-3 text-right text-[#1D3557]/55">
                                  {row.naoSeAplica}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Fatores decisivos + Formas de descoberta */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-white border border-[#1D3557]/8 p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                        Questão 6.1 • Menções
                      </span>
                      <h4 className="text-base font-bold text-[#1D3557] mb-4">
                        Fatores mais importantes na escolha
                      </h4>
                      <HorizontalBarList
                        items={PESQUISA_VALENCA_DATA.fatoresDecisivosMencoes.map((i) => ({
                          label: i.label,
                          value: i.mentions,
                        }))}
                        maxValue={18}
                        unit="menções"
                      />
                    </div>

                    <div className="rounded-2xl bg-white border border-[#1D3557]/8 p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3557]/45">
                        Questão 6.2 • Menções
                      </span>
                      <h4 className="text-base font-bold text-[#1D3557] mb-4">
                        Como preferem descobrir novos lugares
                      </h4>
                      <HorizontalBarList
                        items={PESQUISA_VALENCA_DATA.formasDescobertaMencoes.map((i) => ({
                          label: i.label,
                          value: i.mentions,
                        }))}
                        maxValue={12}
                        unit="menções"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nota Metodológica Discreta */}
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-[#1D3557]/10 bg-white/60 px-5 py-4 text-xs sm:text-sm text-[#1D3557]/70"
        >
          <Info className="h-4 w-4 text-[#2A9D8F] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#1D3557]">Nota Metodológica:</strong> Amostra de{' '}
            <strong>30 entrevistados</strong> (não estatisticamente representativa de toda a
            população de Valença ou exclusivamente da escala 6x1). Nas perguntas de múltipla escolha
            (3.2, 6.1 e 6.2), os valores indicam <strong>quantidade de menções</strong>, e não
            pessoas únicas.
          </p>
        </div>
      </div>
    </section>
  );
};
