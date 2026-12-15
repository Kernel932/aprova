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
      label: 'Alunos jogando a trilha em 2026',
    },
    {
      value: '94%',
      label: 'Evolução após 8 semanas de missões',
    },
    {
      value: '380h',
      label: 'Aulas explicativas desbloqueáveis',
    },
    {
      value: '1.500+',
      label: 'Questões ranqueadas com XP comentado',
    },
  ];

  return (
    <section className="bg-[#2B1C33] text-[#D9D3CC] border-b border-[#D9D3CC]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-12 lg:pt-7 lg:pb-16">
        {/* Framed Hero Card with Student Portrait Background */}
        <div className="relative w-full rounded-2xl overflow-hidden border border-[#D9D3CC]/25 bg-[#2B1C33] shadow-2xl">
          {/* Background Image Layer framed cleanly across the card */}
          {!imgError ? (
            <div className="absolute inset-0 pointer-events-none select-none">
              <img
                src="./images/galera gta2 site.png"
                alt="Grupo de quatro estudantes sorridentes com mochilas e cadernos posicionados à direita em avenida ao pôr do sol"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-[right_22%]"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-end p-10 opacity-15 pointer-events-none"
            >
              <BookOpenCheck className="w-48 h-48 text-[#FF8C12]" />
            </div>
          )}

          {/* Foreground Editorial Content */}
          <div className="relative z-10 px-6 pt-4 pb-6 sm:px-10 sm:pt-6 sm:pb-8 lg:px-12 lg:pt-7 lg:pb-8 flex flex-col justify-between min-h-[480px] lg:min-h-[560px]">
            <div className="w-full max-w-[980px] flex-1 flex flex-col">
              <p className="text-base sm:text-lg lg:text-xl text-center md:text-left font-bold text-[#FF8C12] tracking-wide mb-3 [-webkit-text-stroke:3px_#000000] [paint-order:stroke_fill] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                Preparatório Gamificado · ENEM, Medicina e Vestibulares 2026
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.35vw,3.9rem)] font-extrabold text-white [-webkit-text-stroke:6px_#000000] [paint-order:stroke_fill] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)] leading-[0.98] tracking-[-0.015em] mb-5">
                Material didático direto ao ponto e aulas que fazem você{' '}
                <span className="not-italic text-white">entender de verdade.</span>
              </h1>

              <p className="text-sm sm:text-base font-medium text-white leading-relaxed max-w-lg [-webkit-text-stroke:2px_rgba(0,0,0,0.75)] [paint-order:stroke_fill] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                Apostilas esquematizadas, aulas objetivas organizadas, XP por acerto e simulados
                ranqueados.
              </p>

              <div className="mt-auto pt-12 sm:pt-16 lg:pt-24 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreCatalog}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 shadow-lg rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8C12]"
                >
                  <span>Escolher Minha Trilha</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreMethodology}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#D9D3CC] bg-[#2B1C33]/85 backdrop-blur-sm hover:bg-[#2B1C33] border border-[#D9D3CC]/35 shadow-md rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8C12]"
                >
                  <PlayCircle className="w-4 h-4 text-[#FF8C12] shrink-0" aria-hidden="true" />
                  <span>Conhecer a metodologia</span>
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D9D3CC]/30 max-w-2xl flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-white [-webkit-text-stroke:1.5px_rgba(0,0,0,0.75)] [paint-order:stroke_fill] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
              <span>Acesso imediato</span>
              <span aria-hidden="true">·</span>
              <span>PDF pronto para impressão A4</span>
              <span aria-hidden="true">·</span>
              <span>Pix ou até 12x no cartão</span>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip */}
        <div className="mt-12 pt-8 border-t border-[#D9D3CC]/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#FF8C12] tabular-nums tracking-tight">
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
