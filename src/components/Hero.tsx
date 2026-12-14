import React, { useState } from 'react';
import { ArrowRight, PlayCircle, BookOpenCheck } from 'lucide-react';

interface HeroProps {
  onExploreCatalog: () => void;
  onExploreMethodology: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCatalog, onExploreMethodology }) => {
  const [imgError, setImgError] = useState(false);

  const metrics = [
    {
      value: '42.800+',
      label: 'Alunos ativos em 2026',
    },
    {
      value: '94%',
      label: 'Evolução nos simulados',
    },
    {
      value: '380h',
      label: 'Aulas explicativas gravadas',
    },
    {
      value: '7 dias',
      label: 'Garantia integral de reembolso',
    },
  ];

  return (
    <section className="bg-[#2B1C33] text-[#D9D3CC] border-b border-[#D9D3CC]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column (7 cols): Monumental serif headline + short tight prose */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-semibold text-[#FF8C12] tracking-wide mb-5">
                Preparatório ENEM, Medicina e Vestibulares · Edição 2026
              </p>

              <h1 className="font-display text-[clamp(2.55rem,4.7vw,4.25rem)] font-bold text-[#D9D3CC] leading-[1.04] tracking-[-0.025em] text-balance mb-6">
                Material didático direto ao ponto e aulas que fazem você{' '}
                <span className="italic text-[#FF8C12]">entender de verdade.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#D9D3CC]/80 leading-relaxed max-w-md mb-8">
                Apostilas esquematizadas, mapas mentais e videoaulas curtas para estudar menos
                páginas e acertar mais questões na prova.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreCatalog}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8C12]"
                >
                  <span>Escolher Meu Material</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreMethodology}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#D9D3CC] bg-[#D9D3CC]/10 hover:bg-[#D9D3CC]/20 border border-[#D9D3CC]/20 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9D3CC]"
                >
                  <PlayCircle className="w-4 h-4 text-[#FF8C12] shrink-0" aria-hidden="true" />
                  <span>Conhecer a metodologia</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-5 border-t border-[#D9D3CC]/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#D9D3CC]/75">
              <span>Acesso imediato</span>
              <span aria-hidden="true">·</span>
              <span>PDF pronto para impressão A4</span>
              <span aria-hidden="true">·</span>
              <span>Pix ou até 12x no cartão</span>
            </div>
          </div>

          {/* Right column (5 cols): Asymmetric tall visual frame */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#D9D3CC]/20 bg-[#2B1C33] min-h-[340px] sm:min-h-[420px] lg:min-h-full">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_aprovado_vestibular_1797258124812.jpg"
                  alt="Estudante adolescente de uniforme escolar e cabeça raspada comemorando aprovação no vestibular com um grande sorriso"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#2B1C33]">
                  <BookOpenCheck className="w-12 h-12 text-[#FF8C12] mb-3" />
                  <p className="font-display font-bold text-[#D9D3CC] text-xl">
                    Estudo Integrado APROVA
                  </p>
                  <p className="text-xs text-[#D9D3CC]/75 mt-1 max-w-xs">
                    Apostilas esquematizadas e videoaulas em sincronia.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip */}
        <div className="mt-12 pt-8 border-t border-[#D9D3CC]/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#FF8C12] tabular-nums tracking-tight">
                {metric.value}
              </span>
              <span className="text-xs text-[#D9D3CC]/80 mt-1.5 leading-snug">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
