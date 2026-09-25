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
    readme: 'Lucas Pedrozo Soares | Desenvolvedor de Software',
    projects: 'Projetos | Lucas Pedrozo Soares',
    stacks: 'Stacks | Lucas Pedrozo Soares',
    contacts: 'Contato | Lucas Pedrozo Soares',
    notFound: '404 | Lucas Pedrozo Soares',
    description: {
      readme:
        'Desenvolvedor de Software em Joinville, SC, com experiência em ERP (InterSystems IRIS, ObjectScript), WordPress, integrações por APIs e desenvolvimento web.',
      projects:
        'Estudos de caso de ERP e WordPress, sites de clientes em produção e projetos de código aberto de Lucas Pedrozo Soares.',
      stacks:
        'Tecnologias e ferramentas: ObjectScript, InterSystems IRIS, SQL, WordPress, PHP, JavaScript, React e mais.',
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
    role: 'Desenvolvedor de Software',
  },
  readme: {
    hero: 'Desenvolvedor de Software com experiência em WordPress, ERP, integrações, desenvolvimento web e suporte técnico.',
    downloadCv: 'Baixar currículo',
    getInTouch: 'Entrar em contato',
    highlights: [
      'Mais de 4 anos em software: customização de ERP na WDi Digital (2022-2025) e desenvolvimento WordPress na Joinvix (2025-atual).',
      'Atuação com ObjectScript, InterSystems IRIS, SQL, MySQL, JavaScript, PHP, React e Node.js.',
      'Perfil analítico e organizado, orientado a resolver problemas técnicos diretamente com o cliente.',
    ],
    aboutLabel: 'Sobre mim',
    aboutTitle: 'Perfil profissional',
    aboutText:
      'Atuo no levantamento e análise de requisitos, desenvolvimento de soluções personalizadas, integrações por APIs, manutenção de sistemas, publicação de sites e atendimento direto ao cliente. Busco construir soluções eficientes, escaláveis e alinhadas às necessidades de cada projeto.',
    experienceLabel: 'Experiência',
    experienceTitle: 'Histórico profissional',
    contactTitle: 'Contato',
    summaryTitle: 'Resumo',
    summaryExperience: 'Experiência',
    summaryExperienceValue: '4+ anos',
    summaryFocus: 'Foco',
    summaryFormation: 'Formação',
    formationTitle: 'Formação',
    formationText:
      'Bacharelado em Ciência e Tecnologia pela Universidade Federal de Santa Catarina, com base em lógica de programação, algoritmos, estruturas de dados, orientação a objetos, C e C++.',
    experiences: [
      {
        company: 'Joinvix',
        period: 'Abril de 2025 - Atual',
        role: 'Desenvolvedor WordPress',
        description:
          'Desenvolvimento de sites institucionais, portais, páginas de vendas e landing pages com WordPress, Elementor Pro, BeTheme e BeBuilder. Atuo também com manutenção, migração, DNS, SSL, plugins, formulários, performance, segurança e atendimento técnico direto aos clientes.',
      },
      {
        company: 'WDi Digital',
        period: 'Fevereiro de 2022 - Abril de 2025',
        role: 'Desenvolvedor de Software',
        description:
          'Customização do ERP Consistem com Caché ObjectScript e InterSystems IRIS ObjectScript, incluindo levantamento de requisitos, regras de negócio, SQL, MySQL, manutenção de rotinas, investigação de erros em produção e integrações por APIs.',
      },
      {
        company: 'Eletropoll - Unidade de Bandejamentos',
        period: 'Julho de 2020 - Outubro de 2021',
        role: 'Projetista',
        description:
          'Desenvolvimento de projetos de peças metálicas em SolidWorks, preparação para CNC e dobradeiras, revisão de desenhos técnicos e automação de projetos personalizados com DriveWorks.',
      },
      {
        company: 'Eletropoll - Unidade de Painéis',
        period: 'Fevereiro de 2019 - Maio de 2020',
        role: 'Jovem Aprendiz - Engenharia e PPCP',
        description:
          'Apoio ao controle de materiais, ordens de produção, organização de documentos e acompanhamento de demandas entre engenharia, planejamento e produção.',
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
          'Levantei requisitos, implementei rotinas personalizadas em Caché e InterSystems IRIS ObjectScript, otimizei consultas SQL, investiguei erros em produção e construí integrações por APIs.',
        stack: ['ObjectScript', 'InterSystems IRIS', 'Caché', 'SQL', 'MySQL', 'APIs REST'],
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
          'Construo layouts responsivos com Elementor Pro, BeTheme e BeBuilder, e cuido de migrações, DNS, SSL, plugins, formulários, performance, segurança e atendimento direto ao cliente.',
        stack: ['WordPress', 'Elementor Pro', 'BeTheme', 'BeBuilder', 'PHP'],
        highlights: ['Layouts responsivos', 'Migrações', 'DNS e SSL', 'Atendimento ao cliente'],
      },
      portfolio: {
        name: 'Portfolio.2026',
        year: '2026',
        summary:
          'Este portfólio: uma aplicação React em formato de repositório que apresenta perfil, stacks, projetos e canais de contato.',
        problem:
          'Apresentar minha experiência em software, WordPress e ERP de forma coerente, em dois idiomas, num formato familiar para desenvolvedores.',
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
        summary: 'Plugin WordPress público que adiciona um rodapé irremovível aos sites.',
        problem:
          'Padronizar a área de créditos da agência nos sites WordPress dos clientes de forma simples e controlada.',
        result:
          'Plugin PHP publicado no GitHub, criado a partir do meu dia a dia na manutenção de sites WordPress.',
        stack: ['WordPress', 'PHP'],
        highlights: ['Plugin WordPress', 'PHP', 'Customização'],
      },
      calculator: {
        name: 'Calculator',
        year: '2025',
        summary:
          'Calculadora desenvolvida com JavaScript, HTML e CSS para praticar lógica e interface.',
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
        summary: 'Aplicação pública em JavaScript voltada ao estudo e à prática de interfaces web.',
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
      'Tecnologias organizadas a partir da minha experiência com ERP, WordPress, desenvolvimento web, integrações, bancos de dados, ferramentas técnicas e formação acadêmica.',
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
      builders: 'Construtores',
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
          'Usei Caché ObjectScript e InterSystems IRIS ObjectScript no desenvolvimento e na customização do ERP Consistem.',
        reason:
          'É a base da minha experiência profissional em ERP, regras de negócio, rotinas produtivas e manutenção de sistemas corporativos.',
        proof:
          'Atuei em projetos para empresas como Colcci e SETI, criando soluções personalizadas, corrigindo rotinas e investigando erros em produção.',
        tags: ['erp', 'cache', 'iris'],
      },
      sql: {
        name: 'SQL e MySQL',
        years: '3+ anos',
        experience:
          'Uso em consultas, otimizações, cruzamento de informações e apoio a rotinas de ERP.',
        reason:
          'SQL sustenta boa parte da leitura, do tratamento e da validação de dados em sistemas corporativos.',
        proof:
          'Implementei e otimizei consultas SQL e MySQL durante customizações e manutenções de sistemas.',
        tags: ['sql', 'mysql', 'dados'],
      },
      wordpress: {
        name: 'WordPress',
        years: 'Experiência profissional',
        experience:
          'Desenvolvo sites institucionais, portais, páginas de vendas e landing pages em WordPress.',
        reason:
          'WordPress permite entregar sites com autonomia editorial, bom ecossistema de plugins e agilidade de publicação.',
        proof:
          'Atuo com manutenção, migração, DNS, SSL, plugins, formulários, desempenho, segurança e atendimento ao cliente.',
        tags: ['cms', 'sites', 'plugins'],
      },
      elementor: {
        name: 'Elementor Pro e BeBuilder',
        years: 'Experiência profissional',
        experience:
          'Uso Elementor Pro, BeTheme e BeBuilder para construir e adaptar layouts responsivos.',
        reason:
          'São ferramentas importantes para transformar escopo, conteúdo e identidade visual em páginas publicadas com agilidade.',
        proof:
          'Criei e ajustei layouts para diferentes dispositivos, com foco em usabilidade, compatibilidade e publicação.',
        tags: ['elementor', 'betheme', 'responsivo'],
      },
      php: {
        name: 'PHP',
        years: 'Experiência profissional',
        experience:
          'Uso no contexto WordPress, em plugins e em recursos personalizados para sites.',
        reason:
          'PHP amplia a capacidade de adaptar o WordPress além da configuração visual e dos plugins prontos.',
        proof:
          'Desenvolvi o plugin público joinvix-footer e realizo ajustes técnicos em ambientes WordPress.',
        tags: ['wordpress', 'plugin', 'web'],
      },
      javascript: {
        name: 'JavaScript',
        years: 'Experiência profissional',
        experience:
          'Uso em desenvolvimento web, interações de interface, projetos pessoais e integrações.',
        reason:
          'JavaScript é a linguagem central para interfaces web e também apoia automações e consumo de APIs.',
        proof:
          'Está presente em projetos públicos como passwordApp, Study-of-Physics e em estudos e projetos web.',
        tags: ['web', 'interfaces', 'api'],
      },
      typescript: {
        name: 'TypeScript',
        years: 'Experiência prática',
        experience:
          'Uso em projetos React modernos para tipar componentes, dados e fluxos de interface.',
        reason:
          'Ajuda a reduzir erros, documentar contratos e deixar o código mais seguro para manutenção.',
        proof: 'Este portfólio usa React com TypeScript, Vite e componentes reutilizáveis.',
        tags: ['tipagem', 'react', 'manutenção'],
      },
      react: {
        name: 'React',
        years: 'Conhecimento prático',
        experience:
          'Uso para construir interfaces componentizadas, páginas de portfólio e experiências web responsivas.',
        reason:
          'React combina bem com componentes reutilizáveis, estado local e interfaces que precisam evoluir por partes.',
        proof:
          'Este portfólio foi construído com React, com páginas independentes, busca, filtros, sidebar e tema claro/escuro.',
        tags: ['spa', 'componentes', 'ui'],
      },
      nodejs: {
        name: 'Node.js',
        years: 'Conhecimento prático',
        experience:
          'Tenho conhecimento em Node.js para apoio ao desenvolvimento web, scripts e integrações.',
        reason:
          'Node.js permite usar JavaScript também fora do navegador, criando APIs e rotinas auxiliares.',
        proof: 'Faz parte da minha base técnica, junto com JavaScript, React, Laravel e APIs REST.',
        tags: ['api', 'scripts', 'backend'],
      },
      'rest-apis': {
        name: 'APIs REST e Postman',
        years: 'Experiência profissional',
        experience: 'Consumo e integro APIs para consulta, tratamento e cruzamento de informações.',
        reason:
          'Integrações conectam sistemas, reduzem operações manuais e viabilizam soluções alinhadas às regras de negócio.',
        proof:
          'Atuei com APIs em ambiente de ERP e uso o Postman como ferramenta de apoio técnico.',
        tags: ['api-rest', 'postman', 'integração'],
      },
      laravel: {
        name: 'Laravel',
        years: 'Conhecimento',
        experience:
          'Tenho conhecimentos em Laravel como parte do repertório de desenvolvimento web em PHP.',
        reason:
          'Laravel organiza projetos PHP com rotas, controllers e padrões conhecidos do ecossistema web.',
        proof:
          'Aparece no meu conjunto de conhecimentos técnicos, junto com PHP, WordPress e Node.js.',
        tags: ['php', 'framework', 'web'],
      },
      'c-cpp': {
        name: 'C e C++',
        years: 'Formação acadêmica',
        experience:
          'Usei durante o bacharelado em Ciência e Tecnologia em lógica, algoritmos, estruturas de dados e orientação a objetos.',
        reason:
          'A base em C e C++ fortalece o raciocínio lógico, o entendimento de estruturas e a resolução de problemas.',
        proof:
          'A formação na UFSC envolveu programação, algoritmos e resolução de problemas com C e C++.',
        tags: ['algoritmos', 'poo', 'fundamentos'],
      },
      git: {
        name: 'Git e GitHub',
        years: 'Experiência profissional',
        experience:
          'Uso para versionar código, organizar projetos, acompanhar alterações e manter repositórios públicos.',
        reason:
          'Versionamento é essencial para colaboração, rastreabilidade e manutenção segura de código.',
        proof: 'Meu perfil público no GitHub reúne projetos, estudos e este portfólio.',
        tags: ['git', 'github', 'versionamento'],
      },
      solidworks: {
        name: 'SolidWorks e DriveWorks',
        years: 'Experiência profissional',
        experience:
          'Usei em projetos de peças metálicas, desenhos técnicos, preparação para CNC e automação de projetos personalizados.',
        reason:
          'Essa experiência reforça organização técnica, leitura de requisitos e trabalho entre engenharia e produção.',
        proof: 'Atuei como Projetista na Eletropoll, colaborando com engenharia e produção.',
        tags: ['solidworks', 'driveworks', 'engenharia'],
      },
    },
  },
  contacts: {
    role: 'Desenvolvedor de Software | WordPress | ERP',
    availability: 'Disponível para projetos e oportunidades',
    responseTime: '1-2 dias úteis',
    title: 'Contatos',
    intro:
      'Canais profissionais atualizados: telefone, e-mail, LinkedIn, GitHub e portfólio público.',
    preference: 'Preferência',
    preferredValue: 'E-mail',
    response: 'Resposta',
    valid: 'válido',
    channels: 'Canais',
    phone: 'Telefone',
    briefing: 'Briefing rápido',
    briefingText:
      'Para projetos, envie contexto, objetivo, prazo aproximado, ambiente atual e referências. Isso ajuda a avaliar melhor escopo, integrações, WordPress, ERP ou necessidades técnicas.',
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
