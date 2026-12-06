import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  ArrowUp,
  ArrowDown,
  X,
  Plus,
  Printer,
  MapPin,
  Sparkles,
  Check,
} from 'lucide-react';
import { LEISURE_TIPS, VALENCA_PLACES } from '../data/siteData';

interface ItinerarySlot {
  id: string;
  time: string;
  title: string;
  description: string;
  placeId: string | null;
  meta: string;
}

function buildTemplate(time: string, style: string, budget: string): ItinerarySlot[] {
  const slots: ItinerarySlot[] = [];
  if (style === 'praia') {
    slots.push({
      id: 'praia-1',
      time: '08:30',
      title: 'Manhã de sol e caminhada na Praia do Guaibim',
      description: 'Faixa de areia extensa e mar aberto para descompressão.',
      placeId: 'praia-do-guaibim',
      meta: 'Acesso gratuito à praia',
    });
    slots.push({
      id: 'praia-2',
      time: '11:00',
      title: 'Descanso nos pergolados da Praça São José',
      description: 'Sombra tranquila na praça revitalizada do Guaibim.',
      placeId: 'praia-do-guaibim',
      meta: 'Espaço público gratuito',
    });
    if (time === 'dia_inteiro') {
      slots.push({
        id: 'praia-3',
        time: '16:15',
        title: 'Entardecer no Mirante do Pescador',
        description: 'Pausa final à beira do Rio Una no retorno ao centro.',
        placeId: 'mirante-do-pescador',
        meta: 'Orla Central',
      });
    }
    return slots;
  }

  slots.push({
    id: 'std-1',
    time: '09:00',
    title: 'Caminhada leve e brisa na Orla Fluvial do Rio Una',
    description: 'Movimento suave à beira-rio observando as embarcações.',
    placeId: 'orla-rio-una',
    meta: '100% Gratuito',
  });
  slots.push({
    id: 'std-2',
    time: '10:30',
    title: 'Descanso no Jardim Velho ou Praça da República',
    description: 'Sombra das árvores centenárias ou bancos sob o pergolado.',
    placeId: style === 'descanso' ? 'jardim-velho' : 'praca-da-republica',
    meta: 'Praça pública gratuita',
  });

  if (time !== 'curto') {
    slots.push({
      id: 'std-3',
      time: '12:00',
      title: 'Almoço tranquilo e pausa sem pressa',
      description:
        budget === 'gratuito'
          ? 'Refeição em casa sem correria.'
          : 'Lanche ou almoço nos quiosques do Mirante do Pescador.',
      placeId: budget === 'gratuito' ? null : 'mirante-do-pescador',
      meta: budget === 'gratuito' ? 'Sem custo' : 'Gasto baixo opcional',
    });
    slots.push({
      id: 'std-4',
      time: '15:00',
      title: 'Momento de descanso livre e desconexão',
      description: 'Tempo para cochilo, leitura ou convívio familiar.',
      placeId: null,
      meta: 'Recuperação do sono',
    });
  }

  if (time === 'dia_inteiro') {
    slots.push({
      id: 'std-5',
      time: '16:30',
      title: 'Pôr do sol no Mirante de Nossa Senhora do Amparo',
      description: 'Vista panorâmica de Valença antes do anoitecer.',
      placeId: 'mirante-do-amparo',
      meta: 'Mirante gratuito',
    });
  }

  return slots;
}

export const PlannerAndTipsSection: React.FC = () => {
  const [timeOpt, setTimeOpt] = useState('meio');
  const [styleOpt, setStyleOpt] = useState('equilibrado');
  const [budgetOpt, setBudgetOpt] = useState('gratuito');
  const [companyOpt, setCompanyOpt] = useState('familia');
  const [slots, setSlots] = useState<ItinerarySlot[]>(() =>
    buildTemplate('meio', 'equilibrado', 'gratuito')
  );

  const [customTime, setCustomTime] = useState('16:30');
  const [customPlaceId, setCustomPlaceId] = useState(VALENCA_PLACES[0].id);
  const [feedback, setFeedback] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2400);
  };

  const applyTemplate = (t: string, s: string, b: string) => {
    setTimeOpt(t);
    setStyleOpt(s);
    setBudgetOpt(b);
    setSlots(buildTemplate(t, s, b));
  };

  const moveSlot = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= slots.length) return;
    const copy = [...slots];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setSlots(copy);
  };

  const removeSlot = (index: number) => {
    setSlots((prev) => prev.filter((_, idx) => idx !== index));
    showToast('Atividade removida do roteiro.');
  };

  const addCustomSlot = () => {
    if (customPlaceId === 'pausa') {
      setSlots((prev) => [
        ...prev,
        {
          id: `custom-${Date.now()}`,
          time: customTime,
          title: 'Pausa livre para descanso',
          description: 'Momento sem obrigações e longe das telas.',
          placeId: null,
          meta: 'Autocuidado',
        },
      ]);
      showToast('Pausa de descanso adicionada.');
      return;
    }
    const place = VALENCA_PLACES.find((p) => p.id === customPlaceId);
    if (!place) return;
    setSlots((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        time: customTime,
        title: `Visita a ${place.shortName}`,
        description: place.description,
        placeId: place.id,
        meta: place.accessCost,
      },
    ]);
    showToast(`${place.shortName} adicionado ao roteiro.`);
  };

  const companyLabels: Record<string, string> = {
    individual: 'Individual',
    familia: 'Com familiares',
    amigos: 'Com amigos',
  };

  return (
    <div className="bg-[#111C2D] text-[#F1FAEE]">
      {/* =================================================================
          PLANEJADOR "MEU DIA DE FOLGA" — SIMPLIFICADO E FUNCIONAL
      ================================================================== */}
      <section id="planejador" className="py-20 sm:py-28 border-t border-white/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#4DC4B5] mb-2.5">
              Organizador Prático
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              Meu Dia de Folga
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70">
              Escolha seu ritmo, ajuste a ordem das atividades e salve em PDF.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Painel de Configuração Enxuto */}
            <div className="lg:col-span-4 rounded-xl border border-white/12 bg-[#162438] p-6 space-y-5 no-print">
              <div className="space-y-4">
                <div>
                  <label htmlFor="p-time" className="block text-xs font-bold uppercase tracking-wider text-white/55 mb-1.5">
                    Tempo disponível
                  </label>
                  <select
                    id="p-time"
                    value={timeOpt}
                    onChange={(e) => applyTemplate(e.target.value, styleOpt, budgetOpt)}
                    className="w-full rounded-xl border border-white/12 bg-[#111C2D] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#2A9D8F]"
                  >
                    <option value="curto">Algumas horas (2h a 3h)</option>
                    <option value="meio">Meio período (Manhã ou Tarde)</option>
                    <option value="dia_inteiro">Dia de folga completo</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="p-style" className="block text-xs font-bold uppercase tracking-wider text-white/55 mb-1.5">
                    Estilo de lazer
                  </label>
                  <select
                    id="p-style"
                    value={styleOpt}
                    onChange={(e) => applyTemplate(timeOpt, e.target.value, budgetOpt)}
                    className="w-full rounded-xl border border-white/12 bg-[#111C2D] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#2A9D8F]"
                  >
                    <option value="equilibrado">Equilibrado (Orla e Praça)</option>
                    <option value="descanso">Descanso e sombra tranquila</option>
                    <option value="ativo">Caminhada e ar livre</option>
                    <option value="cultural">História, mirantes e cultura</option>
                    <option value="praia">Praia do Guaibim</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="p-budget" className="block text-xs font-bold uppercase tracking-wider text-white/55 mb-1.5">
                      Orçamento
                    </label>
                    <select
                      id="p-budget"
                      value={budgetOpt}
                      onChange={(e) => applyTemplate(timeOpt, styleOpt, e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#111C2D] px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#2A9D8F]"
                    >
                      <option value="gratuito">Gratuito</option>
                      <option value="baixo">Gasto baixo</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="p-company" className="block text-xs font-bold uppercase tracking-wider text-white/55 mb-1.5">
                      Companhia
                    </label>
                    <select
                      id="p-company"
                      value={companyOpt}
                      onChange={(e) => setCompanyOpt(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#111C2D] px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#2A9D8F]"
                    >
                      <option value="individual">Individual</option>
                      <option value="familia">Família</option>
                      <option value="amigos">Amigos</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Adicionar atividade extra */}
              <div className="pt-5 border-t border-white/10">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#2A9D8F] mb-2.5">
                  Incluir parada extra
                </span>
                <div className="flex gap-2">
                  <input
                    type="time"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    aria-label="Horário da atividade extra"
                    className="w-24 rounded-xl border border-white/12 bg-[#111C2D] px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#2A9D8F]"
                  />
                  <select
                    value={customPlaceId}
                    onChange={(e) => setCustomPlaceId(e.target.value)}
                    aria-label="Local da atividade extra"
                    className="flex-1 min-w-0 rounded-xl border border-white/12 bg-[#111C2D] px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#2A9D8F]"
                  >
                    {VALENCA_PLACES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.shortName}
                      </option>
                    ))}
                    <option value="pausa">Pausa de Descanso</option>
                  </select>
                  <button
                    type="button"
                    onClick={addCustomSlot}
                    aria-label="Adicionar parada"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2A9D8F] text-[#F1FAEE] hover:bg-[#3DB3A4] transition cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl bg-[#4DC4B5]/15 border border-[#4DC4B5]/30 px-3.5 py-2 text-xs font-semibold text-[#A8DADC]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>

            {/* Roteiro Gerado */}
            <div
              id="printableItinerary"
              className="lg:col-span-8 rounded-xl border border-white/12 bg-[#162438] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4DC4B5]">
                    Roteiro • Valença-BA • {companyLabels[companyOpt]}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                    Sugestão para seu Dia Livre
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#111C2D] transition cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Salvar PDF / Imprimir</span>
                </button>
              </div>

              {slots.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-white/60 mb-4">Seu roteiro está vazio.</p>
                  <button
                    type="button"
                    onClick={() => applyTemplate(timeOpt, styleOpt, budgetOpt)}
                    className="rounded-full bg-[#2A9D8F] px-5 py-2 text-xs font-bold uppercase text-[#111C2D] cursor-pointer"
                  >
                    Restaurar sugestão
                  </button>
                </div>
              ) : (
                <ol className="mt-6 space-y-3.5">
                  {slots.map((slot, idx) => {
                    const place = slot.placeId
                      ? VALENCA_PLACES.find((p) => p.id === slot.placeId)
                      : null;

                    return (
                      <motion.li
                        key={slot.id}
                        layout
                        className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4"
                      >
                        <div className="font-display text-lg font-bold text-[#2A9D8F] sm:w-16 shrink-0">
                          {slot.time.replace(':', 'h')}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm sm:text-base font-bold text-white">{slot.title}</h4>
                          <p className="mt-0.5 text-xs sm:text-sm text-white/65">
                            {slot.description}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-white/50">
                            <span>{slot.meta}</span>
                            {place && (
                              <a
                                href={place.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#A8DADC] hover:underline"
                              >
                                <MapPin className="h-3 w-3" />
                                Ver no mapa
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-center no-print">
                          <button
                            type="button"
                            onClick={() => moveSlot(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Mover para cima"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveSlot(idx, 1)}
                            disabled={idx === slots.length - 1}
                            aria-label="Mover para baixo"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeSlot(idx)}
                            aria-label="Remover atividade"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 hover:bg-[#BA3B3B]/25 hover:text-[#F0A8A8] cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.li>
                    );
                  })}
                </ol>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6 DICAS PARA APROVEITAR MELHOR O TEMPO LIVRE — GRADE SLIM
      ================================================================== */}
      <section id="dicas" className="py-16 sm:py-24 border-t border-white/8 bg-[#162438]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#A8DADC] mb-2.5">
              Bem-Estar na Prática
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              Dicas para proteger seu descanso
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {LEISURE_TIPS.map((tip) => (
              <motion.article
                key={tip.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="border-t border-white/12 pt-5"
              >
                <span className="font-display text-sm font-bold text-[#2A9D8F]">{tip.number}</span>
                <h3 className="mt-1.5 text-base font-bold text-white">{tip.title}</h3>
                <p className="mt-2 text-sm text-white/65 leading-relaxed">{tip.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
