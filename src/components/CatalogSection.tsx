import React, { useMemo, useState } from 'react';
import { Search, Eye, Check, ShoppingBag, BookOpen } from 'lucide-react';
import { PRODUCTS, ProductCategory, ProductItem } from '@/src/data/catalog.ts';

interface CatalogSectionProps {
  onSelectProduct: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem) => void;
}

type FilterOption = 'all' | ProductCategory;
type SortOption = 'popular' | 'price-asc' | 'hours-desc';

const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const CustomWorkbookCover: React.FC = () => (
  <div className="w-full h-full bg-[#2B1C33] p-6 flex flex-col justify-between text-[#D9D3CC] relative overflow-hidden select-none border-b md:border-b-0 md:border-r border-[#D9D3CC]/15">
    <div
      className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full border border-[#D9D3CC]/10"
      aria-hidden="true"
    />
    <div
      className="absolute -right-4 -bottom-4 w-28 h-28 rounded-full border border-[#FF8C12]/30"
      aria-hidden="true"
    />
    <div className="flex items-center justify-between text-[11px] font-mono text-[#D9D3CC]/75">
      <span>APROVA · TEMPORADA 2026</span>
      <span className="text-[#FF8C12]">1.500 ITENS</span>
    </div>
    <div>
      <p className="text-xs font-bold text-[#FF8C12] mb-1.5">
        ENEM, FUVEST &amp; UNICAMP
      </p>
      <h4 className="font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-[#D9D3CC]">
        Caderno de Questões Comentadas
      </h4>
    </div>
    <div className="pt-3 border-t border-[#D9D3CC]/15 flex items-center justify-between text-xs text-[#D9D3CC]/80">
      <span>Gabarito passo a passo · XP por desafio</span>
      <span className="font-mono font-bold text-[#FF8C12]">620 PÁG.</span>
    </div>
  </div>
);

interface ProductCardProps {
  product: ProductItem;
  featuredHorizontal?: boolean;
  wideSpanClass?: string;
  onSelect: (product: ProductItem) => void;
  onAdd: (product: ProductItem) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  featuredHorizontal = false,
  wideSpanClass = '',
  onSelect,
  onAdd,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const discountPercent = Math.round(
    ((product.originalPrice - product.pricePix) / product.originalPrice) * 100
  );

  const installmentValue = product.priceCard / product.installments;

  return (
    <article
      className={`group bg-[#2B1C33] text-[#D9D3CC] border border-[#2B1C33]/15 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        featuredHorizontal ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
      } ${wideSpanClass}`}
    >
      {/* 4:3 Media Area */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className={`relative bg-[#2B1C33] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF8C12] ${
          featuredHorizontal
            ? 'md:col-span-6 w-full aspect-[4/3] md:aspect-auto md:h-full'
            : 'w-full aspect-[4/3]'
        }`}
        aria-label={`Ver detalhes de ${product.title}`}
      >
        {product.imageUrl && !imgFailed ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : product.id === 'caderno-questoes-comentadas' ? (
          <CustomWorkbookCover />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#2B1C33] text-[#D9D3CC]">
            <BookOpen className="w-9 h-9 text-[#FF8C12] mb-2" />
            <span className="font-display font-bold text-lg text-center text-[#D9D3CC]">
              {product.title}
            </span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div
        className={`p-5 sm:p-6 flex flex-col flex-1 ${
          featuredHorizontal ? 'md:col-span-6 justify-between' : ''
        }`}
      >
        <div>
          {/* Zero-pill unboxed metadata */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#D9D3CC]/75 mb-2">
            <span className="text-[#FF8C12] font-bold">{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{product.examFocus}</span>
          </div>

          <h3
            className={`font-display font-extrabold text-[#D9D3CC] leading-[1.06] tracking-tight mb-2.5 ${
              featuredHorizontal ? 'text-2xl sm:text-3xl' : 'text-2xl'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#FF8C12] transition-colors cursor-pointer"
            >
              {product.title}
            </button>
          </h3>

          <p className="text-xs sm:text-sm text-[#D9D3CC]/80 leading-relaxed mb-4 line-clamp-2 max-w-md">
            {product.shortDescription}
          </p>
        </div>

        <div>
          <div className="text-xs text-[#D9D3CC]/70 mb-4 pt-3 border-t border-[#D9D3CC]/15">
            <span>{product.formatSummary}</span>
          </div>

          <div className="pt-3 border-t border-[#D9D3CC]/15">
            <div className="flex items-baseline justify-between gap-2 mb-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-[#D9D3CC]/50 line-through tabular-nums">
                    {formatBRL(product.originalPrice)}
                  </span>
                  <span className="text-xs font-bold text-[#FF8C12] tabular-nums">
                    {discountPercent}% off no Pix
                  </span>
                </div>
                <div className="font-display text-3xl font-extrabold text-[#FF8C12] tabular-nums tracking-tight mt-0.5">
                  {formatBRL(product.pricePix)}
                </div>
                <p className="text-xs text-[#D9D3CC]/75 tabular-nums">
                  ou {product.installments}x de {formatBRL(installmentValue)} no cartão
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onSelect(product)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#D9D3CC] bg-transparent hover:bg-[#D9D3CC]/10 border border-[#D9D3CC]/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver amostra</span>
              </button>

              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  justAdded
                    ? 'bg-[#D9D3CC] text-[#2B1C33]'
                    : 'bg-[#FF8C12] hover:bg-[#FF8C12]/90 text-[#2B1C33]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Adicionado</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Comprar</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onSelectProduct,
  onAddToCart,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const filterTabs: { id: FilterOption; label: string }[] = [
    { id: 'all', label: 'Todos os materiais' },
    { id: 'combos', label: 'Combos Completos' },
    { id: 'apostilas', label: 'Apostilas & Mapas' },
    { id: 'aulas', label: 'Aulas Explicativas' },
  ];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.examFocus.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePix - b.pricePix;
      if (sortBy === 'hours-desc') return b.hoursCount - a.hoursCount;
      return a.popularityRank - b.popularityRank;
    });
  }, [activeFilter, searchQuery, sortBy]);

  const useAsymmetricBento =
    activeFilter === 'all' && searchQuery.trim() === '' && sortBy === 'popular';

  return (
    <section id="catalogo" className="py-16 lg:py-22 bg-[#D9D3CC] text-[#2B1C33] border-b border-[#2B1C33]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-[#2B1C33] underline decoration-[#FF8C12] decoration-2 underline-offset-4 mb-3">
              Trilhas, Missões e Materiais
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#2B1C33] leading-[1.02] tracking-[-0.015em] text-balance">
              Escolha a trilha ideal para sua meta de aprovação
            </h2>
          </div>
          <p className="lg:col-span-4 lg:col-start-9 text-xs sm:text-sm text-[#2B1C33]/80 leading-relaxed">
            Cada pacote desbloqueia apostilas em PDF, aulas objetivas e sistema de missões com XP.
          </p>
        </div>

        {/* Filter, Search, and Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#2B1C33]/15">
          <div
            role="tablist"
            aria-label="Filtrar materiais por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#2B1C33]/5 border border-[#2B1C33]/15 rounded-xl w-fit"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2B1C33] text-[#FF8C12] font-bold'
                      : 'text-[#2B1C33]/75 hover:text-[#2B1C33]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#2B1C33]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar matéria ou exame..."
                aria-label="Buscar matéria ou exame"
                className="w-full sm:w-60 pl-9 pr-3 py-2 text-sm bg-[#D9D3CC] border border-[#2B1C33]/25 rounded-lg text-[#2B1C33] placeholder:text-[#2B1C33]/50 focus:outline-none focus:border-[#FF8C12]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Ordenar catálogo"
              className="px-3 py-2 text-sm bg-[#D9D3CC] border border-[#2B1C33]/25 rounded-lg text-[#2B1C33] font-medium focus:outline-none focus:border-[#FF8C12] cursor-pointer"
            >
              <option value="popular">Mais procurados</option>
              <option value="price-asc">Menor preço à vista</option>
              <option value="hours-desc">Maior carga de aulas</option>
            </select>
          </div>
        </div>

        {/* Asymmetric Bento Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product, index) => {
              const isLeadFeature = useAsymmetricBento && index === 0;
              const isBottomSpotlight = useAsymmetricBento && index === 5;
              const spanClass = isLeadFeature
                ? 'md:col-span-2 lg:col-span-2'
                : isBottomSpotlight
                ? 'md:col-span-2 lg:col-span-3'
                : '';

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  featuredHorizontal={isLeadFeature || isBottomSpotlight}
                  wideSpanClass={spanClass}
                  onSelect={onSelectProduct}
                  onAdd={onAddToCart}
                />
              );
            })}
          </div>
        ) : (
          <div className="bg-[#2B1C33] text-[#D9D3CC] rounded-2xl p-10 text-center">
            <p className="font-display font-bold text-2xl text-[#D9D3CC]">
              Nenhum material encontrado para &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-[#D9D3CC]/75 mt-1.5 mb-5">
              Tente limpar a busca ou selecionar outra categoria acima.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="px-4 py-2 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-lg transition-colors cursor-pointer"
            >
              Mostrar todos os materiais
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
