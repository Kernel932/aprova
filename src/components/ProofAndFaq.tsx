import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '@/src/data/catalog.ts';

export const ProofAndFaq: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const [leadTestimonial, ...otherTestimonials] = TESTIMONIALS;

  return (
    <>
      {/* Social Proof / Aprovados */}
      <section id="aprovados" className="py-16 lg:py-22 bg-[#D9D3CC] text-[#2B1C33] border-b border-[#2B1C33]/15">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2B1C33] underline decoration-[#FF8C12] decoration-2 underline-offset-4 mb-3">
                Resultados Comprovados
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-[#2B1C33] leading-[1.02] tracking-[-0.01em] text-balance">
                Quem seguiu o roteiro APROVA conquistou a vaga
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-xs sm:text-sm text-[#2B1C33]/80 leading-relaxed">
              Estudantes que trocaram o excesso de teoria por material esquematizado, metas semanais e prática orientada.
            </p>
          </div>

          {/* Asymmetric 6 / 6 editorial split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Lead Testimonial with large editorial display quote */}
            <article className="lg:col-span-6 bg-[#2B1C33] text-[#D9D3CC] rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#D9D3CC]/75 mb-5">
                  <span className="font-bold text-[#FF8C12]">{leadTestimonial.approval}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{leadTestimonial.examYear}</span>
                </div>

                <blockquote className="font-display italic text-xl sm:text-2xl text-[#D9D3CC] leading-[1.35] mb-8">
                  &ldquo;{leadTestimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[#D9D3CC]/15 space-y-1.5">
                <div className="text-xs text-[#D9D3CC]/75">
                  <span className="font-semibold text-[#D9D3CC]">Antes:</span>{' '}
                  {leadTestimonial.beforeState}
                </div>
                <div className="text-xs font-semibold text-[#FF8C12]">
                  Resultado: {leadTestimonial.outcome}
                </div>
                <p className="font-display text-base font-bold uppercase text-[#D9D3CC] pt-2">
                  {leadTestimonial.name}
                </p>
              </div>
            </article>

            {/* Right Stack: 2 compact testimonials */}
            <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8">
              {otherTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="flex-1 bg-[#2B1C33] text-[#D9D3CC] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-[#D9D3CC]/75 mb-2.5">
                      <span className="font-bold text-[#FF8C12]">{item.approval}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.examYear}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#D9D3CC]/85 leading-relaxed mb-4">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D9D3CC]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold uppercase text-[#D9D3CC]">
                      {item.name}
                    </p>
                    <span className="text-xs font-semibold text-[#FF8C12]">{item.outcome}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Asymmetric Block */}
      <section id="duvidas" className="py-16 lg:py-22 bg-[#D9D3CC] text-[#2B1C33]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left (4 cols): Editorial FAQ Heading */}
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2B1C33] underline decoration-[#FF8C12] decoration-2 underline-offset-4 mb-3">
                Dúvidas Frequentes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#2B1C33] leading-[1.04] tracking-[-0.01em] text-balance mb-3">
                O que você precisa saber antes de começar
              </h2>
              <p className="text-xs sm:text-sm text-[#2B1C33]/75 leading-relaxed max-w-sm">
                Respostas diretas sobre acesso imediato, impressão em A4, missões e formas de pagamento.
              </p>
            </div>

            {/* Right (7 cols with 1-col editorial gutter): FAQ Accordion */}
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="divide-y divide-[#2B1C33]/20 border-t border-b border-[#2B1C33]/20">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="font-display text-base sm:text-lg font-bold text-[#2B1C33] group-hover:text-[#2B1C33]/75 transition-colors">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#2B1C33]/70 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#2B1C33]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="pb-5 pr-6 text-xs sm:text-sm text-[#2B1C33]/80 leading-relaxed max-w-xl">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
