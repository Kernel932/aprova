import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  showPromoBanner: boolean;
  onDismissPromo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  showPromoBanner,
  onDismissPromo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Quem somos', href: '#metodologia' },
    { label: 'Escolas', href: '#catalogo' },
    { label: 'Governamental', href: '#duvidas' },
    { label: 'Presencial', href: '#metodologia' },
    { label: 'Banco de Questões', href: '#catalogo' },
    { label: 'Alunos', href: '#aprovados' },
    { label: 'ENEM e Vestibulares', href: '#catalogo' },
  ];

  return (
    <div className="sticky top-0 z-40 w-full bg-[#2B1C33]/95 backdrop-blur-md border-b border-[#D9D3CC]/15">
      {showPromoBanner && (
        <div className="bg-[#2B1C33] text-[#D9D3CC] border-b border-[#D9D3CC]/15 px-4 h-9 flex items-center justify-center relative text-xs font-medium">
          <p className="truncate pr-6">
            Temporada 2026 aberta: use o cupom{' '}
            <span className="font-mono font-bold text-[#FF8C12]">APROVA10</span> na sacola para 10% de desconto.
          </p>
          <button
            type="button"
            onClick={onDismissPromo}
            aria-label="Fechar aviso promocional"
            className="absolute right-3 p-1 text-[#D9D3CC]/70 hover:text-[#D9D3CC] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-2xl font-extrabold tracking-tight text-[#D9D3CC] hover:text-[#FF8C12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8C12]"
        >
          APROVA
        </a>

        {/* Zone 2: Single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium text-[#FF8C12]"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[#FF8C12] hover:text-[#D9D3CC] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FF8C12]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2.5 text-[#D9D3CC] hover:bg-[#D9D3CC]/10 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu móvel"
          className="lg:hidden border-t border-[#D9D3CC]/15 bg-[#2B1C33] px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#FF8C12] hover:bg-[#D9D3CC]/10 hover:text-[#D9D3CC] rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
};
