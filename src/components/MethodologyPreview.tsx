import React from 'react';

export const MethodologyPreview: React.FC = () => {
  const pillars = [
    {
      num: '01.',
      title: 'Briefing Tático (Apostila)',
      description:
        'Resumos esquematizados de 4 a 6 páginas com diagramas para dominar a base antes da aula.',
    },
    {
      num: '02.',
      title: 'Aulas Explicativas por Fase',
      description:
        'Videoaulas objetivas de 15 a 22 minutos focadas na lógica e resolução na lousa.',
    },
    {
      num: '03.',
      title: 'Desafios, XP e Simulados',
      description:
        'Listas graduadas por nível com metas de pontuação, ranking e comentário linha a linha.',
    },
  ];

  return (
    <section id="metodologia" className="py-16 lg:py-24 bg-[#2B1C33] text-[#D9D3CC] border-b border-[#D9D3CC]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left (5 cols): Asymmetric editorial headline */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF8C12] mb-3">
              Como a trilha funciona
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-[#D9D3CC] leading-[1.02] tracking-[-0.01em] text-balance mb-5">
              Menos horas passivas, mais acertos por fase
            </h2>
            <p className="text-xs sm:text-sm text-[#D9D3CC]/75 leading-relaxed max-w-sm">
              Um ciclo único por missões semanais que integra leitura enxuta, aula objetiva e prática imediata.
            </p>
          </div>

          {/* Right (6 cols with 1-col gutter): Numbered editorial pillars */}
          <div className="lg:col-span-6 lg:col-start-7 divide-y divide-[#D9D3CC]/15 border-t border-b border-[#D9D3CC]/15">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="py-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#D9D3CC] mb-2">
                  <span className="text-[#FF8C12] font-mono text-base mr-3">{pillar.num}</span>
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D9D3CC]/80 leading-relaxed max-w-lg">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
