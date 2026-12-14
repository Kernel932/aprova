export type ProductCategory = 'combos' | 'apostilas' | 'aulas';

export interface ProductModule {
  title: string;
  details: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: ProductCategory;
  categoryLabel: string;
  examFocus: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl?: string;
  imageAlt: string;
  formatSummary: string;
  workloadLabel: string;
  pricePix: number;
  priceCard: number;
  originalPrice: number;
  installments: number;
  modules: ProductModule[];
  sampleExcerpt: {
    heading: string;
    body: string;
    keyTakeaway: string;
  };
  popularityRank: number;
  hoursCount: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  approval: string;
  examYear: string;
  beforeState: string;
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'combo-aprova-total-2026',
    title: 'Combo Aprova Total 2026',
    category: 'combos',
    categoryLabel: 'Combos Completos',
    examFocus: 'ENEM e Medicina',
    shortDescription:
      'Coleção integral com 12 apostilas esquematizadas, 380 horas de videoaulas explicativas e banco com 4.500 questões comentadas.',
    fullDescription:
      'A preparação mais completa da APROVA. Reúne todo o conteúdo do Ensino Médio organizado em apostilas digitais prontas para impressão, videoaulas gravadas passo a passo sem enrolação e cadernos de exercícios divididos por nível de dificuldade.',
    imageUrl: '/src/assets/images/product_combo_total_1797255917035.jpg',
    imageAlt: 'Kit de apostilas impressas APROVA junto a notebook com portal de videoaulas',
    formatSummary: '12 apostilas PDF · 380h de aulas',
    workloadLabel: 'Acesso por 12 meses + atualizações',
    pricePix: 297,
    priceCard: 319,
    originalPrice: 540,
    installments: 12,
    popularityRank: 1,
    hoursCount: 380,
    modules: [
      {
        title: 'Ciências da Natureza e suas Tecnologias',
        details: 'Física, Química e Biologia do básico ao aprofundamento para Medicina (145h em vídeo + 4 apostilas).',
      },
      {
        title: 'Matemática e Raciocínio Quantitativo',
        details: 'Funções, Geometria, Probabilidade e Estatística com resolução guiada de provas anteriores (95h em vídeo + 3 apostilas).',
      },
      {
        title: 'Linguagens, Redação Nota 1000 e Humanas',
        details: 'Estrutura dissertativa, repertório sociocultural comentado, História, Geografia e Filosofia (140h em vídeo + 5 apostilas).',
      },
    ],
    sampleExcerpt: {
      heading: 'Amostra do Módulo 04 · Estequiometria sem Decoreba',
      body: 'Em vez de decorar fórmulas isoladas de rendimento e pureza, a apostila organiza o problema em três linhas proporcionais fixas: massa teórica, fator de pureza da amostra e rendimento real da reação.',
      keyTakeaway: 'Inclui 42 exercícios graduados com resolução comentada linha a linha em vídeo e PDF.',
    },
  },
  {
    id: 'colecao-apostilas-esquematizadas',
    title: 'Coleção Apostilas Esquematizadas + Mapas',
    category: 'apostilas',
    categoryLabel: 'Apostilas & Mapas',
    examFocus: 'Todas as Áreas',
    shortDescription:
      'Resumos visuais em alta definição, quadros comparativos e 240 mapas mentais prontos para revisar qualquer matéria em 15 minutos.',
    fullDescription:
      'Material didático desenvolvido para acelerar a leitura e evitar páginas intermináveis de texto corrido. Cada capítulo combina teoria objetiva, diagramas de fluxo, alertas de pegadinhas recorrentes e mapas mentais coloridos.',
    imageUrl: '/src/assets/images/product_apostilas_mapas_1797255916935.jpg',
    imageAlt: 'Apostilas abertas exibindo mapas mentais e resumos visuais de biologia e ecologia',
    formatSummary: '840 páginas PDF · 240 mapas',
    workloadLabel: 'Download imediato e vitalício',
    pricePix: 147,
    priceCard: 159,
    originalPrice: 260,
    installments: 10,
    popularityRank: 2,
    hoursCount: 24,
    modules: [
      {
        title: 'Caderno Visual de Biologia e Química',
        details: 'Ciclos biogeoquímicos, fisiologia humana, orgânica e físico-química em esquemas de página única.',
      },
      {
        title: 'Atlas de Física e Matemática',
        details: 'Formulário comentado, gráficos de cinemática, eletrodinâmica e geometria espacial com exemplos resolvidos.',
      },
      {
        title: 'Síntese de Humanas e Atualidades',
        details: 'Linhas do tempo integradas do Brasil e do mundo, geopolítica contemporânea e matrizes filosóficas.',
      },
    ],
    sampleExcerpt: {
      heading: 'Amostra · Mapa Mental de Ecologia e Ciclos',
      body: 'Visualização integrada dos ciclos do carbono e do nitrogênio destacando exatamente as etapas bacterianas (fixação, nitrosação, nitratação e desnitrificação) mais cobradas nos últimos 10 anos do ENEM.',
      keyTakeaway: 'Layout diagramado tanto para leitura em tablet quanto para impressão econômica em A4.',
    },
  },
  {
    id: 'intensivo-matematica-exatas',
    title: 'Intensivo de Matemática e Exatas',
    category: 'aulas',
    categoryLabel: 'Aulas Explicativas',
    examFocus: 'ENEM e Vestibulares',
    shortDescription:
      'Aulas explicativas do zero ao avançado com foco em interpretação de enunciados, gráficos e ganho de velocidade na prova.',
    fullDescription:
      'Projetado para destravar Matemática, Física e Química de quem sente dificuldade na base. Cada aula tem duração média de 18 minutos e termina com a resolução comentada de questões reais na lousa digital.',
    imageUrl: '/src/assets/images/product_matematica_aulas_1797255917995.jpg',
    imageAlt: 'Tablet sobre suporte exibindo gráficos geométricos e equações ao lado de caderno quadriculado',
    formatSummary: '110h de videoaulas · 800 questões',
    workloadLabel: 'Acesso por 12 meses + monitoria',
    pricePix: 189,
    priceCard: 204,
    originalPrice: 320,
    installments: 12,
    popularityRank: 3,
    hoursCount: 110,
    modules: [
      {
        title: 'Matemática Básica e Proporcionalidade',
        details: 'Razão, porcentagem, juros, regra de três composta e leitura rápida de gráficos e tabelas.',
      },
      {
        title: 'Funções, Logaritmos e Geometria',
        details: 'Modelagem de funções do 1º e 2º grau, trigonometria no triângulo e volumes espaciais.',
      },
      {
        title: 'Física e Química Aplicadas',
        details: 'Mecânica, termologia, eletromagnetismo e cálculos químicos com foco em resolução objetiva.',
      },
    ],
    sampleExcerpt: {
      heading: 'Amostra da Aula 12 · Análise Combinatória sem Confusão',
      body: 'Aprenda a distinguir arranjo, permutação e combinação usando apenas duas perguntas de decisão sobre a ordem dos elementos, eliminando a aplicação errada de fórmulas.',
      keyTakeaway: 'Acompanha caderno de treino cronometrado para reduzir o tempo por questão para 2m40s.',
    },
  },
  {
    id: 'oficina-redacao-nota-1000',
    title: 'Oficina de Redação Nota 1000',
    category: 'aulas',
    categoryLabel: 'Aulas Explicativas',
    examFocus: 'Competências 1 a 5',
    shortDescription:
      'Metodologia estrutural passo a passo, 30 redações comentadas parágrafo por parágrafo e banco de repertórios versáteis.',
    fullDescription:
      'Domine o texto dissertativo-argumentativo com clareza técnica. Você recebe aulas explicativas sobre cada uma das 5 competências da banca, além de apostila com conectivos, projetos de texto e propostas de intervenção completas.',
    imageUrl: '/src/assets/images/product_redacao_nota1000_1797255919559.jpg',
    imageAlt: 'Caderno estruturado de redação, fichas de repertório e caneta sobre mesa clara',
    formatSummary: '48 videoaulas · 30 modelos',
    workloadLabel: 'Inclui apostila de repertórios 2026',
    pricePix: 129,
    priceCard: 139,
    originalPrice: 220,
    installments: 10,
    popularityRank: 4,
    hoursCount: 48,
    modules: [
      {
        title: 'Arquitetura da Introdução e Tese',
        details: 'Como apresentar o tema em 4 linhas conectando repertório pertinente ao recorte da banca.',
      },
      {
        title: 'Argumentação Produtiva (D1 e D2)',
        details: 'Estratégias de causa e consequência, comparação histórica e refutação sem tangenciamento.',
      },
      {
        title: 'Proposta de Intervenção Completa',
        details: 'Checklist prático dos 5 elementos obrigatórios para garantir os 200 pontos na Competência 5.',
      },
    ],
    sampleExcerpt: {
      heading: 'Amostra · Banco de Repertórios por Eixo Temático',
      body: 'Organização de citações, dados institucionais e referências literárias em 6 grandes eixos (Saúde, Educação, Meio Ambiente, Tecnologia, Trabalho e Cidadania) com exemplo de aplicação no texto.',
      keyTakeaway: 'Cada modelo traz marcação colorida mostrando onde cada competência é pontuada.',
    },
  },
  {
    id: 'trilha-biologia-quimica-medicina',
    title: 'Trilha Biologia e Química para Medicina',
    category: 'combos',
    categoryLabel: 'Combos Completos',
    examFocus: 'Alta Concorrência',
    shortDescription:
      'Aprofundamento específico para provas discursivas e objetivas de Medicina, com fichas de revisão e videoaulas de alta densidade.',
    fullDescription:
      'Pensado para candidatos que buscam nota de corte elevada em Medicina e vestibulares paulistas ou estaduais. Une apostilas detalhadas, fichas de flashcards impressas em PDF e aulas de resolução de questões discursivas.',
    imageUrl: '/src/assets/images/product_medicina_biologia_1797255918256.jpg',
    imageAlt: 'Apostila de biologia e química, cartões de revisão e tablet com anatomia humana',
    formatSummary: '92h de aulas · 180 flashcards',
    workloadLabel: 'Apostilas de discursivas incluídas',
    pricePix: 219,
    priceCard: 237,
    originalPrice: 380,
    installments: 12,
    popularityRank: 5,
    hoursCount: 92,
    modules: [
      {
        title: 'Biologia Molecular, Genética e Fisiologia',
        details: 'Expressão gênica, biotecnologia, imunologia e sistemas integrados com nível de 2ª fase.',
      },
      {
        title: 'Química Orgânica e Físico-Química Avançada',
        details: 'Mecanismos de reação, isomeria espacial, equilíbrio iônico e termodinâmica química.',
      },
      {
        title: 'Treino de Resposta Discursiva',
        details: 'Como redigir respostas curtas, precisas e técnicas que garantem pontuação máxima da banca.',
      },
    ],
    sampleExcerpt: {
      heading: 'Amostra · Flashcards de Organelas e Metabolismo',
      body: 'Conjunto de cartões frente-e-verso com perguntas diretas sobre fosforilação oxidativa, cadeia respiratória e regulação hormonal para revisão espaçada.',
      keyTakeaway: 'Compatível com impressão em papel cartão ou importação direta em leitor de PDF.',
    },
  },
  {
    id: 'caderno-questoes-comentadas',
    title: 'Caderno de 1.500 Questões Comentadas',
    category: 'apostilas',
    categoryLabel: 'Apostilas & Mapas',
    examFocus: 'ENEM, FUVEST e UNICAMP',
    shortDescription:
      'Coletânea selecionada por assunto e grau de dificuldade (TRI), com gabarito explicado passo a passo em cada alternativa.',
    fullDescription:
      'Não basta saber se marcou A ou C: é preciso entender por que os distratores estão errados. Este caderno reúne 1.500 questões oficiais e inéditas com comentário individual para todas as alternativas.',
    imageAlt: 'Capa editorial do Caderno de 1.500 Questões Comentadas APROVA',
    formatSummary: '620 páginas PDF · 1.500 itens',
    workloadLabel: 'Separado por nível Fácil, Médio e Difícil',
    pricePix: 97,
    priceCard: 105,
    originalPrice: 179,
    installments: 8,
    popularityRank: 6,
    hoursCount: 16,
    modules: [
      {
        title: 'Blocos de Coerência TRI (ENEM)',
        details: 'Listas graduadas para garantir segurança nas questões fáceis e médias antes de avançar às difíceis.',
      },
      {
        title: 'Comentário Completo de Distratores',
        details: 'Explicação clara do erro conceitual presente em cada alternativa incorreta.',
      },
      {
        title: 'Planilha de Controle de Erros',
        details: 'Guia prático para catalogar lacunas de conteúdo e direcionar a revisão semanal.',
      },
    ],
    sampleExcerpt: {
      heading: 'Amostra · Questão Comentada de Eletrodinâmica',
      body: 'Análise comparativa entre associação em série e paralelo em circuitos residenciais, mostrando como calcular potência dissipada em 30 segundos usando proporção de tensão.',
      keyTakeaway: 'Inclui índice remissivo clicável no PDF para ir direto ao tema desejado.',
    },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Mariana Costa Nogueira',
    approval: 'Aprovada em Medicina · USP Pinheiros',
    examYear: 'Turma 2025/2026',
    beforeState: 'Estava estagnada em 128 acertos no simulado',
    outcome: 'Alcançou 158 acertos e 980 na Redação em 7 meses',
    quote:
      'Eu perdia horas copiando resumos enormes. Quando passei a usar as apostilas esquematizadas da APROVA junto com as aulas curtas de exatas, finalmente sobrou tempo para resolver questões todos os dias.',
  },
  {
    id: 't2',
    name: 'Lucas Henrique Almeida',
    approval: 'Aprovado em Engenharia da Computação · UNICAMP',
    examYear: 'Turma 2025/2026',
    beforeState: 'Travava em Geometria e Física na segunda fase',
    outcome: 'Subiu de 580 para 842 pontos em Matemática no ENEM',
    quote:
      'A forma como o professor explica o porquê de cada passo mudou meu jeito de encarar a prova. O caderno de questões comentadas me mostrou exatamente onde eu caía nas pegadinhas.',
  },
  {
    id: 't3',
    name: 'Beatriz Fernandes Lima',
    approval: 'Aprovada em Direito · UFRJ',
    examYear: 'Turma 2025/2026',
    beforeState: 'Tirava entre 720 e 760 na Redação por falta de estrutura',
    outcome: 'Conquistou 960 na Redação oficial e vaga na 1ª chamada',
    quote:
      'Os modelos comentados da Oficina de Redação tiraram minha insegurança na hora de montar a argumentação. O material é limpo, direto e vai exatamente no que a banca avalia.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como recebo acesso às apostilas e videoaulas após a compra?',
    answer:
      'Assim que o pagamento via Pix ou cartão é confirmado, você recebe automaticamente no seu e-mail os dados de entrada na Área do Aluno APROVA. As apostilas em PDF ficam disponíveis para download imediato e as aulas já podem ser assistidas na hora.',
  },
  {
    id: 'faq-2',
    question: 'Posso imprimir as apostilas ou estudar pelo tablet e celular?',
    answer:
      'Sim. Todos os materiais didáticos são entregues em PDF de alta resolução diagramado no formato A4. Você pode ler e fazer anotações no iPad, tablet, computador ou celular, além de imprimir em casa ou na gráfica sem perda de nitidez.',
  },
  {
    id: 'faq-3',
    question: 'As aulas explicativas servem para quem está começando do zero?',
    answer:
      'Sim. Nossa trilha começa pelos fundamentos essenciais antes de avançar para questões de vestibulares concorridos. Cada módulo indica a ordem ideal entre leitura da apostila, videoaula explicativa e bateria de exercícios.',
  },
  {
    id: 'faq-4',
    question: 'Como funciona a garantia incondicional de 7 dias?',
    answer:
      'Você pode acessar o portal, baixar as primeiras apostilas de amostra e assistir às aulas iniciais por até 7 dias corridos. Se sentir que o método não combina com sua rotina, basta solicitar o reembolso integral com um clique, sem perguntas.',
  },
  {
    id: 'faq-5',
    question: 'Quais são as formas de pagamento disponíveis?',
    answer:
      'Aceitamos Pix com aprovação instantânea e desconto especial à vista, além de cartão de crédito em até 12x. Você também pode aplicar o cupom APROVA10 na sacola para garantir 10% de desconto adicional na primeira matrícula.',
  },
];
