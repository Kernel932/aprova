import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2B1C33] text-[#D9D3CC] border-t border-[#D9D3CC]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#D9D3CC]/15">
          <div className="md:col-span-5">
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#FF8C12]">
              APROVA
            </span>
            <p className="text-sm text-[#D9D3CC]/75 leading-relaxed mt-3 max-w-sm">
              Curso gamificado com material didático esquematizado e aulas explicativas focadas em
              resultados reais no ENEM, Medicina e principais vestibulares do país.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D9D3CC] mb-3">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-[#D9D3CC]/80">
              <li>
                <a href="#catalogo" className="hover:text-[#FF8C12] transition-colors">
                  Materiais e Cursos
                </a>
              </li>
              <li>
                <a href="#metodologia" className="hover:text-[#FF8C12] transition-colors">
                  Quem somos
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-[#FF8C12] transition-colors">
                  Banco de Questões
                </a>
              </li>
              <li>
                <a href="#aprovados" className="hover:text-[#FF8C12] transition-colors">
                  Alunos
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D9D3CC] mb-3">
              Atendimento ao Aluno
            </h3>
            <p className="text-sm text-[#D9D3CC]/80">atendimento@aprovaeducacao.com.br</p>
            <p className="text-sm text-[#D9D3CC]/80 mt-1">
              Segunda a sexta, das 8h às 19h (horário de Brasília)
            </p>
            <p className="text-xs text-[#D9D3CC]/60 mt-3">
              Garantia de 7 dias · Pagamento seguro via Pix e Cartão
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D9D3CC]/60">
          <p>© 2026 APROVA Educação. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#duvidas" className="hover:text-[#FF8C12] transition-colors">
              Política de Garantia
            </a>
            <a href="#duvidas" className="hover:text-[#FF8C12] transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
