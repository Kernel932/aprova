import React, { useEffect, useState } from 'react';
import { X, ShoppingBag, CheckCircle2, FileText, PlayCircle } from 'lucide-react';
import { ProductItem } from '@/src/data/catalog.ts';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
}

const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const installmentValue = product.priceCard / product.installments;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1C33]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#D9D3CC] text-[#2B1C33] border border-[#2B1C33]/25 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-[#D9D3CC] border-b border-[#2B1C33]/15 px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-[#2B1C33]/75">
            <span className="font-bold uppercase tracking-wider text-[#2B1C33] underline decoration-[#FF8C12] decoration-2 underline-offset-4">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{product.examFocus}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de detalhes"
            className="p-2 text-[#2B1C33]/70 hover:text-[#2B1C33] hover:bg-[#2B1C33]/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#2B1C33] border border-[#2B1C33]/20">
              {product.imageUrl && !imgFailed ? (
                <img
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#2B1C33] text-[#D9D3CC] p-5 flex flex-col justify-between">
                  <span className="font-mono text-xs text-[#FF8C12]">APROVA · 2026</span>
                  <span className="font-display font-extrabold uppercase text-base leading-snug text-[#D9D3CC]">
                    {product.title}
                  </span>
                  <span className="text-xs text-[#D9D3CC]/80">{product.formatSummary}</span>
                </div>
              )}
            </div>

            <div className="md:col-span-7">
              <h2
                id="product-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#2B1C33] leading-tight mb-2"
              >
                {product.title}
              </h2>
              <p className="text-sm text-[#2B1C33]/80 leading-relaxed mb-4">
                {product.fullDescription}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#2B1C33]/80 mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#2B1C33]" aria-hidden="true" />
                  {product.formatSummary}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PlayCircle className="w-3.5 h-3.5 text-[#2B1C33]" aria-hidden="true" />
                  {product.workloadLabel}
                </span>
              </div>

              <div className="bg-[#2B1C33] text-[#D9D3CC] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#D9D3CC]/55 line-through tabular-nums">
                    {formatBRL(product.originalPrice)}
                  </span>
                  <div className="font-display text-2xl font-bold text-[#FF8C12] tabular-nums">
                    {formatBRL(product.pricePix)}{' '}
                    <span className="text-xs font-sans font-normal text-[#D9D3CC]/75">no Pix</span>
                  </div>
                  <p className="text-xs text-[#D9D3CC]/75 tabular-nums">
                    ou {product.installments}x de {formatBRL(installmentValue)} no cartão
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Adicionar à Sacola</span>
                </button>
              </div>
            </div>
          </div>

          {/* Syllabus / Modules */}
          <div className="pt-4 border-t border-[#2B1C33]/15">
            <h3 className="font-display text-lg font-bold uppercase text-[#2B1C33] mb-3">
              Conteúdo programático incluído
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {product.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="flex items-start gap-3 p-3.5 bg-[#2B1C33]/5 border border-[#2B1C33]/15 rounded-xl"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#2B1C33] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2B1C33]">{mod.title}</p>
                    <p className="text-xs text-[#2B1C33]/75 mt-0.5 leading-relaxed">{mod.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Excerpt */}
          <div className="bg-[#2B1C33] text-[#D9D3CC] rounded-xl p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF8C12] mb-1">
              {product.sampleExcerpt.heading}
            </p>
            <p className="text-sm text-[#D9D3CC]/90 leading-relaxed mb-2">
              {product.sampleExcerpt.body}
            </p>
            <p className="text-xs font-medium text-[#D9D3CC]/70">
              {product.sampleExcerpt.keyTakeaway}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
