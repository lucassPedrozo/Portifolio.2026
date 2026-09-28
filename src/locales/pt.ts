import type { en } from './en'

export const pt: typeof en = {
  common: {
    close: 'Fechar',
    previous: 'Anterior',
    next: 'Próxima',
    copyFailed: 'Não foi possível copiar',
    backToTop: 'Voltar ao topo',
    skipToContent: 'Pular para o conteúdo',
  },
  language: {
    label: 'Idioma',
    english: 'Inglês',
    portuguese: 'Português',
  },
  theme: {
    label: 'Tema escuro',
    light: 'Ativar tema claro',
    dark: 'Ativar tema escuro',
  },
  sidebar: {
    about: 'Sobre',
    repositories: 'Repositórios',
    privateNote:
      'Os trabalhos com clientes e ERP são confidenciais. Veja os estudos de caso em projects.tsx.',
    viewAll: 'Ver todos no GitHub',
    websites: 'Sites desenvolvidos',
  },
  meta: {
    readme: 'Lucas Pedrozo Soares | Desenvolvedor Web',
    projects: 'Projetos | Lucas Pedrozo Soares',
    stacks: 'Stacks | Lucas Pedrozo Soares',
    contacts: 'Contato | Lucas Pedrozo Soares',
    notFound: '404 | Lucas Pedrozo Soares',
    description: {
      readme:
        'Desenvolvedor Web em Joinville, SC, no time de inovação da Joinvix. Experiência com WordPress, PHP, JavaScript, integrações por APIs e customização de ERP em InterSystems IRIS.',
      projects:
        'Estudos de caso de ERP e WordPress, sites de clientes em produção e projetos de código aberto de Lucas Pedrozo Soares.',
      stacks:
        'Tecnologias e ferramentas: WordPress, PHP, JavaScript, TypeScript, React, InterSystems IRIS (ObjectScript), SQL e APIs REST.',
      contacts: 'Fale com Lucas Pedrozo Soares por e-mail, WhatsApp, LinkedIn ou GitHub.',
      notFound: 'Esta página não existe.',
    },
  },
  nav: {
    readme: 'Sobre',
    projects: 'Projetos',
    stacks: 'Stacks',
    contacts: 'Contato',
  },
  user: {
    role: 'Desenvolvedor Web',
  },
  readme: {
    hero: 'Desenvolvedor Web na Joinvix, onde integro o time de inovação. São mais de 4 anos em desenvolvimento de software, da customização de ERP a sites e soluções web.',
    downloadCv: 'Baixar currículo',
    getInTouch: 'Entrar em contato',
    highlights: [
      'Desenvolvimento web na Joinvix (2025-atual) e customização de ERP na WDi Digital (2022-2025).',
      'WordPress, PHP, JavaScript, TypeScript e React na web; InterSystems IRIS (ObjectScript) e SQL no ERP.',
      'Time de inovação: concepção e desenvolvimento de novas soluções, da ideia à entrega.',
    ],
    aboutLabel: 'Sobre mim',
    aboutTitle: 'Perfil profissional',
    aboutText:
      'Participo do ciclo completo dos projetos: levanto requisitos com o cliente, proponho a solução, desenvolvo, publico e acompanho após a entrega. Da experiência com ERP trago a atenção a regras de negócio e à integridade dos dados, base que hoje aplico no desenvolvimento web e na criação de novas soluções.',
    experienceLabel: 'Experiência',
    experienceTitle: 'Histórico profissional',
    contactTitle: 'Contato',
    summaryTitle: 'Resumo',
    summaryExperience: 'Experiência',
    summaryExperienceValue: '4+ anos',
    summaryFocus: 'Foco',
    summaryFocusValue: 'Web e inovação',
    metaFocus: 'Desenvolvimento web · Inovação · ERP',
    current: 'Atual',
    summaryFormation: 'Formação',
    formationTitle: 'Formação',
    formationText:
      'Bacharelado em Ciência e Tecnologia pela Universidade Federal de Santa Catarina, com base em lógica de programação, algoritmos, estruturas de dados, orientação a objetos, C e C++.',
    experiences: [
      {
        company: 'Joinvix',
        period: 'Abril de 2025 - Atual',
        role: 'Desenvolvedor Web',
        current: true,
        description:
          'Integro o time de inovação da empresa, concebendo e desenvolvendo novas soluções para os clientes e para a operação interna, como o plugin joinvix-footer. Desenvolvo sites institucionais, portais e landing pages em WordPress (Elementor Pro e BeTheme) e sou responsável pela sustentação desses sites: migrações, DNS e SSL, performance, segurança e suporte técnico ao cliente.',
      },
      {
        company: 'WDi Digital',
        period: 'Fevereiro de 2022 - Abril de 2025',
        role: 'Desenvolvedor de Software',
        current: false,
        description:
          'Customização do ERP Consistem em ObjectScript (InterSystems IRIS) para clientes como Colcci e SETI: levantamento de requisitos com o cliente, implementação de regras de negócio, otimização de consultas SQL, integrações por APIs e investigação de erros em produção.',
      },
      {
        company: 'Eletropoll - Unidade de Bandejamentos',
        period: 'Julho de 2020 - Outubro de 2021',
        role: 'Projetista',
        current: false,
        description:
          'Desenvolvimento de projetos de peças metálicas em SolidWorks, preparação para CNC e dobradeiras, revisão de desenhos técnicos e automação de projetos personalizados com DriveWorks.',
      },
      {
        company: 'Eletropoll - Unidade de Painéis',
        period: 'Fevereiro de 2019 - Maio de 2020',
        role: 'Jovem Aprendiz - Engenharia e PPCP',
        current: false,
        description:
          'Apoio ao controle de materiais e às ordens de produção, fazendo a ponte entre engenharia, planejamento e produção.',
      },
    ],
    available: 'Disponível para oportunidades',
  },
  projects: {
    count: '{{shown}} de {{total}} projetos exibidos',
    title: 'Projetos e estudos de caso',
    intro:
      'Estudos de caso do meu trabalho com ERP e WordPress, além de projetos públicos com código aberto. O código de clientes é confidencial, por isso os estudos de caso descrevem contexto, abordagem e resultado.',
    stats: {
      items: 'Itens',
      public: 'Código aberto',
      private: 'Confidenciais',
    },
    search: 'Buscar projetos',
    category: 'Categoria',
    status: 'Status',
    all: 'Todos',
    context: 'Contexto',
    result: 'Resultado',
    highlights: 'Destaques',
    repository: 'Repositório',
    preview: 'Ver site',
    confidential: 'Código confidencial de cliente',
    empty: 'Nenhum projeto corresponde à busca e aos filtros.',
    clearFilters: 'Limpar filtros',
    images: {
      open: 'Capturas de tela',
      description: 'Capturas de tela do projeto publicado e imagens do repositório.',
      repository: 'Imagem do repositório {{index}}',
      unavailable: 'Não foi possível carregar esta imagem.',
    },
    readme: {
      open: 'Ler README',
      description: 'README do repositório público, lido sem sair do portfólio.',
      loading: 'Carregando README...',
      unavailable: 'README indisponível para este projeto.',
      openOnGitHub: 'Abrir no GitHub',
    },
    sites: {
      eyebrow: 'Trabalho com clientes',
      title: 'Sites em produção',
      intro: 'Sites de clientes que desenvolvi ou mantenho, publicados e no ar.',
      count: '{{count}} sites',
      open: 'Ver os {{count}} sites no ar',
      kinds: {
        institutional: 'Site institucional',
        landing: 'Landing page',
      },
    },
    statuses: {
      published: 'Publicado',
      evolving: 'Em evolução',
      study: 'Estudo',
      private: 'Confidencial',
    },
    categories: {
      portfolio: 'Portfólio',
      erp: 'ERP',
      wordpress: 'WordPress',
      webApp: 'Aplicação web',
      study: 'Estudo',
    },
    items: {
      'erp-consistem': {
        name: 'Customização do ERP Consistem',
        year: '2022 - 2025',
        summary:
          'Estudo de caso: customização e manutenção do ERP Consistem na WDi Digital, para empresas clientes como Colcci e SETI.',
        problem:
          'As empresas clientes precisavam do ERP adaptado às próprias regras de negócio, com rotinas de produção confiáveis e integração com outros sistemas.',
        result:
          'Levantei requisitos, implementei rotinas personalizadas em ObjectScript (InterSystems IRIS), otimizei consultas SQL, investiguei erros em produção e construí integrações por APIs.',
        stack: ['InterSystems IRIS', 'ObjectScript', 'SQL', 'APIs REST'],
        highlights: [
          'Regras de negócio',
          'Suporte à produção',
          'Integrações por API',
          'Otimização de consultas',
        ],
      },
      'wordpress-joinvix': {
        name: 'Sites WordPress na Joinvix',
        year: '2025 - Atual',
        summary:
          'Estudo de caso: sites institucionais, portais, páginas de vendas e landing pages desenvolvidos e mantidos para clientes da Joinvix.',
        problem:
          'Os clientes precisam de sites rápidos de publicar, fáceis de editar, seguros e com suporte após o lançamento.',
        result:
          'Construo layouts responsivos em WordPress com Elementor Pro e BeTheme, estendo em PHP o que o construtor não resolve e cuido da sustentação: migrações, DNS e SSL, performance, segurança e suporte ao cliente.',
        stack: ['WordPress', 'Elementor Pro', 'PHP'],
        highlights: ['Layouts responsivos', 'Migrações', 'DNS e SSL', 'Suporte ao cliente'],
      },
      portfolio: {
        name: 'Portfolio.2026',
        year: '2026',
        summary:
          'Este portfólio: uma aplicação React em formato de repositório que apresenta perfil, stacks, projetos e canais de contato.',
        problem:
          'Apresentar minha trajetória em desenvolvimento web e ERP de forma coerente, em dois idiomas, num formato familiar para desenvolvedores.',
        result:
          'Aplicação React e TypeScript com URLs compartilháveis por página, busca, filtros, tema claro/escuro, conteúdo em português e inglês e metadados de SEO.',
        stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'i18next'],
        highlights: [
          'Layout de repositório',
          'Bilíngue',
          'Tema claro/escuro',
          'Componentes reutilizáveis',
        ],
        images: {
          desktop: 'Página README',
          projects: 'Página de projetos com filtros',
          mobile: 'Versão mobile',
        },
      },
      'joinvix-footer': {
        name: 'joinvix-footer',
        year: '2026',
        summary:
          'Plugin WordPress que padroniza a assinatura da Joinvix no rodapé dos sites de clientes.',
        problem:
          'A assinatura da agência era ajustada site a site, sem padrão e sem proteção contra alterações indevidas.',
        result:
          'Plugin PHP com painel de configuração (status, logo clara ou escura, cor de fundo e link), imagens servidas por CDN e bloqueio das configurações sensíveis para usuários de fora da empresa.',
        stack: ['WordPress', 'PHP'],
        highlights: ['Plugin WordPress', 'Painel de configuração', 'Controle de acesso'],
      },
      calculator: {
        name: 'Calculator',
        year: '2025',
        summary: 'Calculadora web em JavaScript puro, com layout responsivo.',
        problem:
          'Exercitar eventos, operações matemáticas e composição visual em um projeto pequeno e objetivo.',
        result:
          'Projeto público publicado no GitHub Pages, que demonstra fundamentos de front-end.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['Eventos', 'Lógica', 'GitHub Pages'],
        images: {
          desktop: 'Versão desktop',
          mobile: 'Versão mobile',
        },
      },
      'study-of-physics': {
        name: 'Study-of-Physics',
        year: '2024',
        summary:
          'Experimento com JavaScript, HTML e CSS para estudar geração de objetos e física no navegador.',
        problem:
          'Explorar lógica visual, movimento e comportamento de objetos usando tecnologias web.',
        result:
          'Estudo público publicado no GitHub Pages, que conecta programação, experimentação visual e resolução de problemas.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['Física', 'Objetos', 'GitHub Pages'],
        images: {
          desktop: 'Versão desktop',
          mobile: 'Versão mobile',
        },
      },
      'password-app': {
        name: 'passwordApp',
        year: '2024',
        summary:
          'Pequena aplicação web em JavaScript, HTML e CSS, desenvolvida como estudo de interface.',
        problem:
          'Praticar lógica de interface, manipulação de estado e organização de uma pequena ferramenta web.',
        result: 'Projeto publicado no GitHub, reforçando fundamentos de JavaScript, HTML e CSS.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['JavaScript', 'Interface web', 'Projeto público'],
      },
    },
    copyLink: 'Copiar link do projeto',
    linkCopied: 'Link copiado',
  },
  stacks: {
    count: '{{shown}} de {{total}} stacks exibidas',
    title: 'Stacks, ferramentas e repertório técnico',
    intro:
      'As tecnologias com que trabalho, com o nível de domínio de cada uma e onde as usei na prática.',
    search: 'Buscar stacks',
    empty: 'Nenhuma stack corresponde à busca e aos filtros.',
    clearFilters: 'Limpar filtros',
    category: 'Categoria',
    level: 'Nível',
    allCategories: 'Todas',
    allLevels: 'Todos',
    experience: 'Experiência',
    reason: 'Justificativa',
    levels: {
      advanced: 'Avançado',
      intermediate: 'Intermediário',
      exploratory: 'Exploratório',
    },
    categories: {
      erpBackend: 'ERP e Back-end',
      database: 'Banco de dados',
      webDevelopment: 'Desenvolvimento web',
      backend: 'Back-end',
      frontend: 'Front-end',
      integrations: 'Integrações',
      fundamentals: 'Fundamentos',
      tools: 'Ferramentas',
      engineering: 'Engenharia',
    },
    types: {
      language: 'Linguagem',
      data: 'Dados',
      cms: 'CMS',
      quality: 'Qualidade',
      library: 'Biblioteca',
      runtime: 'Runtime',
      integration: 'Integração',
      framework: 'Framework',
      languages: 'Linguagens',
      versioning: 'Versionamento',
      technicalProjects: 'Projetos técnicos',
    },
    items: {
      objectscript: {
        name: 'ObjectScript',
        years: '3+ anos',
        experience:
          'Linguagem da plataforma InterSystems IRIS, que usei por três anos na customização do ERP Consistem.',
        reason:
          'Foi a base da minha experiência com sistemas corporativos: regras de negócio, rotinas de produção e dados críticos.',
        proof:
          'Desenvolvi soluções para empresas como Colcci e SETI, corrigindo rotinas e investigando erros em produção.',
        tags: ['erp', 'intersystems', 'iris'],
      },
      sql: {
        name: 'SQL',
        years: '3+ anos',
        experience:
          'Consultas, otimização e cruzamento de dados no ERP (IRIS) e nos bancos MySQL/MariaDB do WordPress.',
        reason:
          'SQL sustenta boa parte da leitura, do tratamento e da validação de dados em sistemas corporativos.',
        proof:
          'Otimizei consultas de rotinas do ERP e trato dados direto no banco em migrações de sites WordPress.',
        tags: ['sql', 'mysql', 'dados'],
      },
      wordpress: {
        name: 'WordPress',
        years: 'Experiência profissional',
        experience:
          'Desenvolvo sites institucionais, portais e landing pages, com layouts em Elementor Pro e BeTheme e PHP quando o construtor visual não basta.',
        reason:
          'Entrega sites com autonomia editorial para o cliente, ecossistema maduro e publicação rápida.',
        proof:
          '20 sites de clientes no ar, além da sustentação: migrações, DNS e SSL, performance e segurança.',
        tags: ['cms', 'elementor', 'betheme'],
      },
      php: {
        name: 'PHP',
        years: 'Experiência profissional',
        experience: 'Uso no WordPress para plugins, hooks e recursos personalizados.',
        reason:
          'PHP permite adaptar o WordPress além do que o construtor visual e os plugins prontos oferecem.',
        proof:
          'Desenvolvi o plugin público joinvix-footer, usado nos sites de clientes da Joinvix.',
        tags: ['wordpress', 'plugin', 'web'],
      },
      javascript: {
        name: 'JavaScript',
        years: 'Experiência profissional',
        experience: 'Uso em interfaces, interações nos sites de clientes e consumo de APIs.',
        reason:
          'É a linguagem central da web, no navegador e também em scripts e automações com Node.js.',
        proof: 'Base deste portfólio e de projetos públicos como Calculator e Study-of-Physics.',
        tags: ['web', 'interfaces', 'api'],
      },
      typescript: {
        name: 'TypeScript',
        years: 'Projetos próprios',
        experience: 'Uso em projetos React para tipar componentes, dados e fluxos de interface.',
        reason:
          'Ajuda a reduzir erros, documentar contratos e deixar o código mais seguro para manutenção.',
        proof: 'Este portfólio usa React com TypeScript, Vite e componentes reutilizáveis.',
        tags: ['tipagem', 'react', 'manutenção'],
      },
      react: {
        name: 'React',
        years: 'Projetos próprios',
        experience: 'Uso para construir interfaces componentizadas e responsivas.',
        reason:
          'React combina bem com componentes reutilizáveis, estado local e interfaces que precisam evoluir por partes.',
        proof:
          'Este portfólio foi construído com React, com páginas independentes, busca, filtros, sidebar e tema claro/escuro.',
        tags: ['spa', 'componentes', 'ui'],
      },
      nodejs: {
        name: 'Node.js',
        years: 'Projetos próprios',
        experience:
          'Uso em scripts de build, automações e ferramentas de apoio ao desenvolvimento.',
        reason: 'Permite usar JavaScript fora do navegador para automatizar tarefas e criar APIs.',
        proof:
          'Os scripts deste portfólio (pré-renderização das páginas e geração do currículo em PDF) rodam em Node.js.',
        tags: ['api', 'scripts', 'backend'],
      },
      'rest-apis': {
        name: 'APIs REST e Postman',
        years: 'Experiência profissional',
        experience: 'Integro sistemas por APIs para consultar, tratar e cruzar informações.',
        reason:
          'Integrações conectam sistemas, eliminam operações manuais e mantêm os dados consistentes.',
        proof:
          'Construí integrações por API no ERP Consistem e uso o Postman para testar e documentar chamadas.',
        tags: ['api-rest', 'postman', 'integração'],
      },
      laravel: {
        name: 'Laravel',
        years: 'Em estudo',
        experience: 'Estudo Laravel como próximo passo no desenvolvimento de aplicações em PHP.',
        reason:
          'Organiza aplicações PHP com rotas, controllers, ORM e padrões consolidados do ecossistema.',
        proof: 'Ainda sem uso profissional; complementa a experiência com PHP no WordPress.',
        tags: ['php', 'framework', 'web'],
      },
      'c-cpp': {
        name: 'C e C++',
        years: 'Formação acadêmica',
        experience:
          'Usei no bacharelado em Ciência e Tecnologia (UFSC) em algoritmos, estruturas de dados e orientação a objetos.',
        reason:
          'Dá a base de fundamentos (memória, estruturas, complexidade) que aplico em qualquer linguagem.',
        proof:
          'Disciplinas de programação da UFSC, com projetos em equipe desenvolvidos em C e C++.',
        tags: ['algoritmos', 'poo', 'fundamentos'],
      },
      git: {
        name: 'Git e GitHub',
        years: 'Experiência profissional',
        experience:
          'Uso no dia a dia para versionar código, revisar alterações e publicar projetos.',
        reason:
          'Versionamento é essencial para colaboração, rastreabilidade e manutenção segura de código.',
        proof:
          'Meus projetos públicos estão no GitHub, incluindo este portfólio, com CI no GitHub Actions.',
        tags: ['git', 'github', 'versionamento'],
      },
      solidworks: {
        name: 'SolidWorks e DriveWorks',
        years: 'Experiência profissional',
        experience:
          'Usei como Projetista em peças metálicas para CNC e na automação de projetos personalizados com DriveWorks.',
        reason:
          'Foi meu primeiro contato com automação: regras que geram projetos, antes mesmo de programar profissionalmente.',
        proof: 'Atuei como Projetista na Eletropoll entre 2020 e 2021.',
        tags: ['solidworks', 'driveworks', 'engenharia'],
      },
    },
  },
  contacts: {
    role: 'Desenvolvedor Web · Time de Inovação',
    availability: 'Disponível para projetos e oportunidades',
    responseTime: '1-2 dias úteis',
    title: 'Contatos',
    intro:
      'Para propostas, projetos ou uma conversa sobre tecnologia, escolha o canal que preferir.',
    preference: 'Preferência',
    preferredValue: 'E-mail',
    response: 'Resposta',
    valid: 'válido',
    channels: 'Canais',
    phone: 'Telefone',
    briefing: 'Briefing rápido',
    briefingText:
      'Para projetos, envie o contexto, o objetivo, o prazo aproximado, o ambiente atual e referências. Isso me ajuda a avaliar escopo e abordagem já na primeira resposta.',
    location: 'Localização',
    sendEmail: 'Enviar e-mail',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Olá, Lucas! Vi seu portfólio e gostaria de conversar.',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
  },
  pageNav: {
    label: 'Navegação entre páginas',
    previous: 'Anterior',
    next: 'Próximo',
    source: 'Ver o código desta página',
  },
  notFound: {
    title: 'Arquivo não encontrado',
    message:
      'Este endereço não existe neste portfólio. Talvez você esteja procurando um destes arquivos:',
    back: 'Voltar ao README.md',
  },
  languageBanner: {
    text: 'Este portfólio também está disponível em português.',
    action: 'Ver em português',
    dismiss: 'Dispensar',
  },
  palette: {
    trigger: 'Buscar...',
    title: 'Paleta de comandos',
    description: 'Vá direto para páginas, projetos e tecnologias, ou execute ações rápidas.',
    placeholder: 'Busque páginas, projetos, tecnologias ou ações...',
    empty: 'Nenhum resultado.',
    groups: {
      pages: 'Páginas',
      projects: 'Projetos',
      stacks: 'Stacks',
      sites: 'Sites',
      actions: 'Ações',
    },
    actions: {
      toggleTheme: 'Alternar tema claro/escuro',
      switchLanguage: 'Switch to English',
      copyEmail: 'Copiar e-mail',
      downloadCv: 'Baixar currículo',
      whatsapp: 'Conversar no WhatsApp',
      linkedin: 'Abrir LinkedIn',
      github: 'Abrir GitHub',
    },
  },
}
