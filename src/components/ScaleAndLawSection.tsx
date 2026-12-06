import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SCALE_IMPACTS = [
  {
    num: '01',
    title: 'Onde é mais comum',
    body: 'Comércio varejista, supermercados, hotéis, restaurantes, limpeza, telemarketing e transporte urbano. Na saúde e vigilância, usa-se também o regime 12x36 (Art. 59-A da CLT).',
  },
  {
    num: '02',
    title: 'Impactos no bem-estar',
    body: 'Cansaço físico e mental, estresse, ansiedade, insônia, redução do convívio familiar e até 40% mais casos de LER/DORT no comércio pela falta de pausas adequadas.',
  },
  {
    num: '03',
    title: 'Dupla jornada e gênero',
    body: 'Segundo o IBGE, mulheres dedicam 21,3h semanais aos cuidados domésticos (contra ~11h dos homens), somando 53,3h de trabalho total e sofrendo 65% dos afastamentos no INSS (Fiocruz).',
  },
  {
    num: '04',
    title: 'Saúde ocupacional no Brasil',
    body: 'O Burnout (CID-11/OMS) atinge 30% dos trabalhadores (ANAMT). Em 2025, o Brasil registrou recorde de 546.254 afastamentos no INSS por transtornos mentais (3ª maior causa).',
  },
];

const WEEK_DAYS = [
  { name: 'Seg', uniforme: '7h20', sabado: '8h00' },
  { name: 'Ter', uniforme: '7h20', sabado: '8h00' },
  { name: 'Qua', uniforme: '7h20', sabado: '8h00' },
  { name: 'Qui', uniforme: '7h20', sabado: '8h00' },
  { name: 'Sex', uniforme: '7h20', sabado: '8h00' },
  { name: 'Sáb', uniforme: '7h20', sabado: '4h00' },
];

export const ScaleAndLawSection: React.FC = () => {
  const [mode, setMode] = useState<'uniforme' | 'sabado'>('uniforme');

  return (
    <div className="bg-[#111C2D] text-[#F1FAEE]">
      {/* =================================================================
          SEÇÃO ESCALA 6X1 — ESTRUTURA EDITORIAL EM 3 PASSOS CLAROS
      ================================================================== */}
      <section id="escala-6x1" className="py-20 sm:py-28 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 1. ABERTURA + NÚMEROS-CHAVE (FLUXO LINEAR, SEM CAIXAS PESADAS) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#4DC4B5] mb-3">
                Educação Trabalhista • Protótipo PPA 631
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[1.02] text-white">
                Entenda a Escala 6x1
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75 max-w-2xl">
                A escala 6x1 não é uma lei isolada, mas a forma mais comum de distribuir o limite
                constitucional de <strong className="text-white">44 horas semanais</strong> (CF/88 e
                CLT) em seis dias seguidos de trabalho para apenas 24 horas de descanso.
              </p>
            </div>

            {/* 4 indicadores em grade limpa com linhas finas */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-6 content-end">
              <div className="border-t border-white/20 pt-3">
                <div className="font-display text-3xl font-bold text-white">44h</div>
                <div className="mt-1 text-xs text-white/60">Limite semanal atual (CLT)</div>
              </div>
              <div className="border-t border-white/20 pt-3">
                <div className="font-display text-3xl font-bold text-[#4DC4B5]">11h–12h</div>
                <div className="mt-1 text-xs text-white/60">Tempo real fora de casa/dia</div>
              </div>
              <div className="border-t border-white/20 pt-3">
                <div className="font-display text-3xl font-bold text-white">546.254</div>
                <div className="mt-1 text-xs text-white/60">Afastamentos INSS (2025)</div>
              </div>
              <div className="border-t border-white/20 pt-3">
                <div className="font-display text-3xl font-bold text-white">30%</div>
                <div className="mt-1 text-xs text-white/60">Trabalhadores com Burnout</div>
              </div>
            </div>
          </div>

          {/* 2. COMO FUNCIONA NA PRÁTICA: SEMANA (ESQ) + FOLGA DE 24H (DIR) */}
          <div className="py-14 border-b border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Simulação da semana */}
            <div className="lg:col-span-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Como a semana é dividida</h3>
                  <p className="text-xs text-white/55 mt-0.5">
                    6 dias consecutivos de expediente para 1 dia de repouso semanal remunerado (DSR).
                  </p>
                </div>

                <div
                  className="inline-flex border border-white/15 rounded-lg p-0.5 self-start bg-[#0E1826]"
                  role="group"
                  aria-label="Alternar divisão de horas"
                >
                  <button
                    type="button"
                    onClick={() => setMode('uniforme')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      mode === 'uniforme'
                        ? 'bg-[#F1FAEE] text-[#111C2D]'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    6 × 7h20
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('sabado')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      mode === 'sabado'
                        ? 'bg-[#F1FAEE] text-[#111C2D]'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    5 × 8h + 4h sáb.
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {WEEK_DAYS.map((day) => (
                  <div
                    key={day.name}
                    className="rounded-lg border border-white/10 bg-[#1A2B42] px-2.5 py-3 text-center"
                  >
                    <span className="block text-[11px] uppercase tracking-wider text-white/50">
                      {day.name}
                    </span>
                    <motion.strong
                      key={`${day.name}-${mode}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="mt-1 block font-display text-lg font-bold text-white"
                    >
                      {mode === 'uniforme' ? day.uniforme : day.sabado}
                    </motion.strong>
                  </div>
                ))}
                <div className="col-span-2 sm:col-span-1 rounded-lg border border-[#4DC4B5]/50 bg-[#1E4A4B] px-2.5 py-3 text-center">
                  <span className="block text-[11px] uppercase tracking-wider text-[#A8DADC]">
                    Folga
                  </span>
                  <strong className="mt-1 block font-display text-lg font-bold text-white">
                    24h
                  </strong>
                </div>
              </div>
            </div>

            {/* O efeito da Folga Funcional Nula */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10">
              <h3 className="text-lg font-bold text-white">A “Folga Funcional Nula”</h3>
              <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                No único dia livre, acumulam-se sono atrasado, tarefas de casa e pendências —
                sobrando cerca de <strong className="text-white">5 horas reais</strong> para lazer.
              </p>

              <div
                className="mt-5 flex h-8 w-full overflow-hidden rounded-md text-[11px] font-bold"
                role="img"
                aria-label="Distribuição das 24h da folga: 9h sono, 6h casa, 4h pendências, 5h lazer"
              >
                <div
                  className="flex items-center justify-center bg-[#29405C] text-white/90"
                  style={{ width: '37.5%' }}
                >
                  9h
                </div>
                <div
                  className="flex items-center justify-center bg-[#3D6B8E] text-white"
                  style={{ width: '25%' }}
                >
                  6h
                </div>
                <div
                  className="flex items-center justify-center bg-[#BA3B3B] text-white"
                  style={{ width: '16.7%' }}
                >
                  4h
                </div>
                <div
                  className="flex items-center justify-center bg-[#2A9D8F] text-white"
                  style={{ width: '20.8%' }}
                >
                  5h
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-xs text-white/65">
                <span className="flex items-center gap-2">
                  <i className="h-2.5 w-2.5 rounded-xs bg-[#29405C]" /> Sono (9h)
                </span>
                <span className="flex items-center gap-2">
                  <i className="h-2.5 w-2.5 rounded-xs bg-[#3D6B8E]" /> Casa e faxina (6h)
                </span>
                <span className="flex items-center gap-2">
                  <i className="h-2.5 w-2.5 rounded-xs bg-[#BA3B3B]" /> Pendências (4h)
                </span>
                <span className="flex items-center gap-2 text-[#A8DADC] font-semibold">
                  <i className="h-2.5 w-2.5 rounded-xs bg-[#2A9D8F]" /> Lazer real (~5h)
                </span>
              </div>
            </div>
          </div>

          {/* 3. CONSEQUÊNCIAS E CONTEXTO — GRADE EDITORIAL LIMPA 2×2 */}
          <div className="pt-14">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-8">
              Principais impactos identificados na pesquisa
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {SCALE_IMPACTS.map((item) => (
                <article key={item.num} className="border-t border-white/15 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-bold text-[#4DC4B5]">{item.num}</span>
                    <h4 className="text-base font-bold text-white">{item.title}</h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{item.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 border-l-2 border-[#4DC4B5] pl-5 max-w-3xl">
              <p className="text-sm text-white/75 leading-relaxed">
                <strong className="text-white">Visão multifatorial:</strong> A escala 6x1 não é a
                única causa isolada de adoecimento. Condições de trabalho, pressão por metas,
                assédio, informalidade e organização da jornada também determinam a saúde física e
                mental.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SEÇÃO LEIS — SEPARAÇÃO CLARA: PEC APROVADA | EM VIGOR | EM TRAMITAÇÃO
      ================================================================== */}
      <section id="projeto-lei" className="py-20 sm:py-28 border-t border-white/10 bg-[#162438]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#A8DADC] mb-3">
              Avanços Legislativos e Regulatórios • Seções 1.3.3 e 7.1
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[1.02] text-white">
              O que muda na lei
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed">
              Veja separadamente o que já foi aprovado na CCJ do Senado, a norma que já está em
              vigor nas empresas e as demais propostas em debate no Congresso.
            </p>
          </div>

          {/* BLOCO 1: PEC 221/2019 (DESTAQUE PRINCIPAL COM RÉGUA DE TRANSIÇÃO) */}
          <div className="rounded-xl border border-white/12 bg-[#111C2D] p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#A8DADC]">
                  Aprovada na CCJ do Senado em 02/09/2026
                </span>
                <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                  PEC nº 221/2019 — Fim da Escala 6x1
                </h3>
              </div>
              <span className="self-start md:self-auto text-xs font-semibold text-white/70 border border-white/15 rounded-md px-3 py-1.5">
                Próximo passo: Plenário (2 turnos • 49 votos)
              </span>
            </div>

            <p className="mt-6 text-sm sm:text-base text-white/75 leading-relaxed max-w-3xl">
              Após aprovação na Câmara em maio de 2026, a Comissão de Constituição e Justiça (CCJ)
              do Senado aprovou o texto que reduz o limite semanal de trabalho de 44h para 40h,
              garante 2 dias de descanso remunerado e proíbe redução salarial.
            </p>

            {/* Régua de transição em 3 etapas limpas */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-t-2 border-white/25 pt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Regra atual
                </span>
                <div className="mt-1.5 font-display text-3xl font-bold text-white">44h / semana</div>
                <p className="mt-1.5 text-sm text-white/65">
                  Até 8h por dia e apenas 1 dia de descanso semanal (modelo 6x1).
                </p>
              </div>

              <div className="border-t-2 border-[#4DC4B5] pt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4DC4B5]">
                  1ª transição (após 2 meses)
                </span>
                <div className="mt-1.5 font-display text-3xl font-bold text-[#4DC4B5]">
                  42h / semana
                </div>
                <p className="mt-1.5 text-sm text-white/65">
                  Redução gradual inicial logo após a publicação oficial da Emenda.
                </p>
              </div>

              <div className="border-t-2 border-[#4DC4B5] pt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A8DADC]">
                  Meta final (após 1 ano)
                </span>
                <div className="mt-1.5 font-display text-3xl font-bold text-white">
                  40h / semana
                </div>
                <p className="mt-1.5 text-sm text-white/80">
                  <strong>2 dias de folga</strong> por semana e <strong>sem redução salarial</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* BLOCO 2: OUTRAS FRENTES LEGAIS (DUAS COLUNAS CLARAS E INDEPENDENTES) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="border-t border-white/15 pt-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4DC4B5]">
                  Já em vigor • Ministério do Trabalho
                </span>
                <span className="text-xs text-white/45">Portarias 1.419/2024 e 765/2025</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Nova NR-1: Riscos Psicossociais
              </h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                Obriga todas as empresas a identificarem e prevenirem{' '}
                <strong className="text-white">
                  metas abusivas, sobrecarga, jornadas exaustivas e assédio
                </strong>{' '}
                dentro do Programa de Gerenciamento de Riscos (PGR).
              </p>
            </article>

            <article className="border-t border-white/15 pt-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                  Em tramitação no Congresso
                </span>
                <span className="text-xs text-white/45">Debate complementar</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                PEC nº 8/2025, PL nº 67/2025 e Lei 13.467/2017
              </h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                Além da PEC 221/2019, tramitam a <strong className="text-white">PEC 8/2025</strong>{' '}
                (que propõe 36h semanais no modelo 4x3) e o{' '}
                <strong className="text-white">PL 67/2025</strong>, buscando reverter precarizações
                do tempo de descanso acentuadas pela Reforma Trabalhista de 2017.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
