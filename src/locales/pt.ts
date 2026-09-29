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
    repositoryGroups: {
      products: 'Produtos e aplicações',
      studies: 'Estudos e exercícios',
    },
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
        'Produtos internos com IA e automação, estudos de caso de ERP e WordPress, sites de clientes em produção e projetos de código aberto de Lucas Pedrozo Soares.',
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
      'Time de inovação: produtos internos com IA (Gemini) e automação da produção de sites.',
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
        bullets: [
          'No time de inovação, desenvolvo produtos internos com IA (Gemini) e automação: plugins WordPress que conduzem o briefing do cliente e painéis que automatizam a produção e a publicação de sites.',
          'Desenvolvi 49 sites de clientes que estão no ar, 41 em WordPress (Elementor Pro e BeTheme) e 8 como SPA.',
          'Respondo pela sustentação dos sites: migrações, DNS e SSL, performance, segurança e suporte ao cliente.',
        ],
        description:
          'No time de inovação da empresa, desenvolvo produtos internos com IA e automação: a LetícIA e a LivIA, plugins WordPress com a API do Gemini que conduzem o briefing do cliente e tiram suas dúvidas, e painéis em React e Node.js que automatizam a produção e a publicação de sites. Também desenvolvo sites institucionais e landing pages em WordPress (Elementor Pro e BeTheme) e respondo pela sustentação deles: migrações, DNS e SSL, performance, segurança e suporte ao cliente.',
      },
      {
        company: 'WDi Digital',
        period: 'Fevereiro de 2022 - Abril de 2025',
        role: 'Desenvolvedor de Software',
        current: false,
        bullets: [
          'Customizei o ERP Consistem em ObjectScript (InterSystems IRIS) para clientes como Colcci e SETI.',
          'Levantei requisitos diretamente com os clientes e os traduzi em regras de negócio e rotinas do ERP.',
          'Otimizei consultas SQL e desenvolvi integrações por APIs REST com outros sistemas.',
          'Investiguei e corrigi erros em produção, mantendo rotinas críticas do negócio em funcionamento.',
        ],
        description:
          'Customização do ERP Consistem em ObjectScript (InterSystems IRIS) para clientes como Colcci e SETI: levantamento de requisitos com o cliente, implementação de regras de negócio, otimização de consultas SQL, integrações por APIs e investigação de erros em produção.',
      },
      {
        company: 'Eletropoll - Unidade de Bandejamentos',
        period: 'Julho de 2020 - Outubro de 2021',
        role: 'Projetista',
        current: false,
        bullets: [
          'Projetei peças metálicas em SolidWorks para produção em CNC e dobradeiras.',
          'Automatizei a geração de projetos personalizados com DriveWorks.',
        ],
        description:
          'Desenvolvimento de projetos de peças metálicas em SolidWorks, preparação para CNC e dobradeiras, revisão de desenhos técnicos e automação de projetos personalizados com DriveWorks.',
      },
      {
        company: 'Eletropoll - Unidade de Painéis',
        period: 'Fevereiro de 2019 - Maio de 2020',
        role: 'Jovem Aprendiz - Engenharia e PPCP',
        current: false,
        bullets: [
          'Apoiei o controle de materiais e as ordens de produção entre engenharia, planejamento e produção.',
        ],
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
      'Produtos internos que desenvolvi no time de inovação, com IA e automação, estudos de caso do trabalho com ERP e WordPress e projetos de código aberto. O código de clientes é confidencial, por isso esses estudos de caso descrevem contexto, abordagem e resultado.',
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
      scroll: 'Role para ver a página inteira',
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
      intro: 'Sites de clientes que desenvolvi e que estão no ar, organizados pela tecnologia.',
      notice:
        'Depois da entrega, cada cliente tem total autonomia para editar o próprio site. Por isso, o que está no ar hoje pode diferir tanto do layout inicial quanto da versão final que entreguei.',
      count: '{{count}} sites',
      open: 'Ver os {{count}} sites no ar',
      platforms: {
        wordpress: 'WordPress',
        spa: 'SPA',
      },
      platformDescriptions: {
        wordpress: 'Construídos com Elementor Pro ou BeTheme, editáveis pelo próprio cliente.',
        spa: 'Aplicações de página única em JavaScript, publicadas como sites estáticos.',
      },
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
      ai: 'IA aplicada',
      internalTool: 'Ferramenta interna',
      webApp: 'Aplicação web',
      study: 'Estudo',
    },
    items: {
      'erp-consistem': {
        name: 'Customização do ERP Consistem',
        year: '2022 - 2025',
        summary:
          'Estudo de caso: customização e manutenção do ERP Consistem na WDi Digital, para empresas como Colcci e SETI.',
        problem:
          'As empresas precisavam do ERP adaptado às próprias regras de negócio, com rotinas de produção confiáveis e integração com outros sistemas, sem interromper a operação.',
        result:
          'Levantei requisitos diretamente com os clientes e os implementei em ObjectScript (InterSystems IRIS). Otimizei consultas SQL de rotinas críticas, construí integrações por APIs REST e investiguei e corrigi erros em produção.',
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
          'Estudo de caso: desenvolvimento e sustentação de sites institucionais, portais e landing pages para clientes da Joinvix.',
        problem:
          'Os clientes precisam de sites publicados com rapidez, fáceis de editar pela própria equipe e acompanhados após o lançamento, sem depender de um desenvolvedor para cada ajuste.',
        result:
          'Construo os layouts em WordPress com Elementor Pro e BeTheme e estendo em PHP o que o construtor não cobre. Depois da entrega, cuido de migrações, DNS e SSL, atualizações, performance e segurança. São 41 sites de clientes em WordPress no ar.',
        stack: ['WordPress', 'Elementor Pro', 'PHP'],
        highlights: [
          'Layouts responsivos',
          'Extensões em PHP',
          'Migrações, DNS e SSL',
          'Sustentação pós-lançamento',
        ],
      },
      'painel-sites-express': {
        name: 'Painel Sites Express',
        year: '2026',
        summary:
          'Painel interno que centraliza a produção de sites institucionais: do material do cliente no Google Drive à geração no Lovable, à aprovação do cliente e à publicação por FTP via GitHub Actions.',
        problem:
          'Cada site passava por cinco ferramentas (Drive, Lovable, GitHub, hospedagem FTP e encurtador de links), com etapas manuais entre elas. Não havia uma visão única da etapa de cada cliente, e cada passo manual era uma fonte de erro e retrabalho.',
        result:
          'Cada projeto mostra a etapa atual e o próximo passo em um único botão, com geração e publicação em lote. O cliente recebe um link de aprovação que não muda quando o site é refeito, e a confirmação de que o site está no ar vem da execução real do workflow. Todas as credenciais ficam no backend, e a geração, única etapa com custo, só roda depois de liberada explicitamente.',
        stack: ['TypeScript', 'React', 'Node.js', 'Express', 'GitHub Actions', 'Google Drive API'],
        highlights: [
          'Credenciais restritas ao backend',
          'Trava contra gastos acidentais',
          'Permissões granulares por chave de acesso',
          'Mais de 430 testes automatizados no CI',
        ],
      },
      leticia: {
        name: 'LetícIA',
        year: '2026',
        summary:
          'Plugin WordPress que substitui o formulário de briefing por uma conversa guiada por IA (Gemini): uma pergunta por vez, com resposta por texto ou voz, envio de arquivos e retomada posterior.',
        problem:
          'O briefing define o prazo de entrega de um site, mas o formulário com 15 campos de uma vez era abandonado no meio ou voltava com respostas curtas demais para produzir o conteúdo.',
        result:
          'O servidor define o roteiro e valida cada resposta; o modelo apenas redige o texto exibido. Se a API ficar indisponível, o plugin segue em modo degradado, com as mesmas perguntas e o mesmo envio, e o briefing sempre chega à equipe por e-mail com os anexos. O painel mostra em que pergunta as pessoas desistem e quanto tempo levam em cada uma.',
        stack: ['PHP', 'WordPress', 'JavaScript', 'API do Gemini', 'Python'],
        highlights: [
          'Roteiro e validação no servidor',
          'Funciona mesmo sem a IA',
          'Links assinados com HMAC',
          '411 testes automatizados',
        ],
      },
      livia: {
        name: 'LivIA',
        year: '2026',
        summary:
          'Plugin WordPress com uma assistente virtual que responde, em streaming, às dúvidas de quem preenche o briefing, a partir de uma base de conhecimento mantida pela equipe.',
        problem:
          'Clientes sem familiaridade técnica travavam em perguntas simples, como o que é um domínio ou como anexar imagens, e abandonavam o preenchimento ou recorriam à equipe.',
        result:
          'As respostas usam apenas o que está na base, e perguntas sobre preço ou fora do escopo vão para o atendimento humano. Uma verificação no servidor bloqueia contatos, valores e links que não constem da base, inclusive durante o streaming. O painel agrupa as perguntas que ficaram sem boa resposta, para a base ser corrigida com dados.',
        stack: ['PHP', 'WordPress', 'JavaScript', 'API do Gemini', 'Python'],
        highlights: [
          'Bloqueio de respostas inventadas',
          'Streaming verificado no servidor',
          '54% menos tokens por mensagem',
          'Dados pessoais tratados conforme a LGPD',
        ],
      },
      'painel-jvx-dev': {
        name: 'JVX Desenvolvimento',
        year: '2026',
        summary:
          'Sistema full stack para gestão da operação de desenvolvimento de sites: projetos, entregas, pagamentos da equipe e indicadores.',
        problem:
          'O acompanhamento era feito em planilhas, sem histórico centralizado, sem controle de acesso e sem uma visão consolidada de produtividade e custos.',
        result:
          'Aplicação em React, Express e MySQL com autenticação JWT, perfis de acesso, dashboards, calendário de entregas, importação de CSV e relatórios em PDF. Inclui ferramentas de apoio à operação: monitoramento de disponibilidade, SSL e DNS dos sites e links de uso único para compartilhar credenciais.',
        stack: ['TypeScript', 'React', 'Node.js', 'Express', 'MySQL'],
        highlights: [
          'Perfis de acesso',
          'Relatórios exportáveis em PDF',
          'Monitoramento protegido contra SSRF',
          'Testes unitários e de integração',
        ],
      },
      'joinvix-deploy': {
        name: 'Joinvix Deploy',
        year: '2026',
        summary:
          'Ferramenta interna que automatiza a publicação de sites front-end em hospedagem FTP usando GitHub Actions.',
        problem:
          'Cada publicação exigia criar secrets, copiar workflows e identificar a pasta de build de cada framework, manualmente e repositório por repositório.',
        result:
          'Basta escolher o repositório e informar o domínio e as credenciais: o painel grava os secrets criptografados, gera os workflows de build e deploy e acompanha a execução em tempo real. O token do GitHub fica apenas no servidor local, que por padrão só aceita conexões da própria máquina.',
        stack: ['TypeScript', 'React', 'Node.js', 'GitHub Actions', 'libsodium'],
        highlights: [
          'Secrets criptografados com libsodium',
          'Detecção automática da pasta de build',
          'Acesso restrito à rede local',
          '52 testes automatizados',
        ],
      },
      joinlerite: {
        name: 'JoinLerite',
        year: '2026',
        summary:
          'Aplicação full stack que converte holerites em PDF para XML estruturado e apresenta os dados em dashboards, com controle financeiro mensal e análise opcional por IA.',
        problem:
          'Conferir holerites em PDF mês a mês é lento e sujeito a erro, e os dados ficam presos em documentos que não permitem comparação entre períodos.',
        result:
          'O backend em Flask extrai os lançamentos com pdfplumber e expressões regulares e os classifica em vencimentos e descontos. A interface em React mostra a evolução por competência, o detalhamento de cada holerite e o orçamento do mês. A análise por IA passa pelo backend, que só aceita conexões locais.',
        stack: ['Python', 'Flask', 'TypeScript', 'React', 'API do Gemini'],
        highlights: [
          'Extração de PDF para XML',
          'Dashboards com Recharts',
          'Chave da IA restrita ao backend',
          'Modo de privacidade dos valores',
        ],
      },
      portfolio: {
        name: 'Portfolio.2026',
        year: '2026',
        summary:
          'Este portfólio: aplicação React e TypeScript organizada como um repositório de código, com páginas pré-renderizadas em português e inglês.',
        problem:
          'Apresentar trajetória, projetos e competências de forma coerente em dois idiomas, com o mesmo conteúdo alimentando o site e o currículo em PDF.',
        result:
          'As páginas são pré-renderizadas no build, com metadados de SEO e dados estruturados. Os READMEs e a lista de repositórios vêm do GitHub durante o build, e o currículo e as imagens de compartilhamento são gerados a partir do mesmo conteúdo. Testes end-to-end com Playwright rodam no CI.',
        stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'i18next'],
        highlights: [
          'Pré-renderização e SEO',
          'Bilíngue',
          'Currículo gerado do conteúdo',
          'Testes end-to-end no CI',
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
          'A assinatura era ajustada site a site, sem padrão visual e sem proteção contra alterações indevidas.',
        result:
          'Painel de configuração com status, logo clara ou escura, cor de fundo e link de destino. As imagens vêm por CDN de um repositório autorizado, e as configurações sensíveis ficam bloqueadas para usuários de fora do domínio da empresa.',
        stack: ['WordPress', 'PHP'],
        highlights: ['Painel de configuração', 'Imagens via CDN', 'Controle de acesso por domínio'],
      },
      calculator: {
        name: 'Calculator',
        year: '2025',
        summary: 'Calculadora web em JavaScript puro, com layout responsivo.',
        problem:
          'Projeto de estudo para praticar manipulação do DOM, eventos e o encadeamento de operações.',
        result: 'Publicada no GitHub Pages, com interface adaptada a desktop e celular.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['JavaScript puro', 'Layout responsivo', 'GitHub Pages'],
        images: {
          desktop: 'Versão desktop',
          mobile: 'Versão mobile',
        },
      },
      'study-of-physics': {
        name: 'Study-of-Physics',
        year: '2024',
        summary:
          'Experimento em JavaScript para estudar geração de objetos e simulação de física no navegador.',
        problem:
          'Explorar animação, movimento e comportamento de objetos sem bibliotecas externas.',
        result:
          'Estudo publicado no GitHub Pages que gera objetos sob demanda e simula o movimento de cada um na tela.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['Animação', 'Simulação de física', 'GitHub Pages'],
        images: {
          desktop: 'Versão desktop',
          mobile: 'Versão mobile',
        },
      },
      'password-app': {
        name: 'passwordApp',
        year: '2024',
        summary:
          'Aplicativo mobile em React Native (Expo) para gerar senhas com tamanho ajustável e guardá-las no aparelho.',
        problem:
          'Projeto de estudo para praticar desenvolvimento mobile: navegação entre telas, estado e armazenamento local.',
        result:
          'O app gera a senha a partir de um controle deslizante, copia para a área de transferência e salva as senhas escolhidas com AsyncStorage, em uma aba própria.',
        stack: ['React Native', 'Expo', 'JavaScript'],
        highlights: ['Navegação por abas', 'Armazenamento local', 'Área de transferência'],
      },
    },
    updated: 'Última atualização do repositório',
    updatedOn: 'Atualizado em {{date}}',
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
          '41 sites de clientes em WordPress no ar, além da sustentação: migrações, DNS e SSL, performance e segurança.',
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
        years: 'Experiência profissional',
        experience:
          'Uso em aplicações React e APIs Node.js para tipar componentes, dados e contratos entre front-end e back-end.',
        reason:
          'Ajuda a reduzir erros, documentar contratos e deixar o código mais seguro para manutenção.',
        proof:
          'Painéis internos da Joinvix (Painel Sites Express, Joinvix Deploy e JVX Desenvolvimento) e este portfólio.',
        tags: ['tipagem', 'react', 'manutenção'],
      },
      react: {
        name: 'React',
        years: 'Experiência profissional',
        experience: 'Uso para construir painéis e interfaces componentizadas e responsivas.',
        reason: 'Combina bem com componentes reutilizáveis e interfaces que evoluem por partes.',
        proof: 'Interfaces dos painéis internos da Joinvix, do JoinLerite e deste portfólio.',
        tags: ['spa', 'componentes', 'ui'],
      },
      nodejs: {
        name: 'Node.js',
        years: 'Experiência profissional',
        experience: 'Uso em APIs com Express, integrações com serviços externos e automações.',
        reason:
          'Permite usar JavaScript no servidor, com um ecossistema maduro para APIs e ferramentas.',
        proof: 'APIs dos painéis internos da Joinvix, integradas a Google Drive, GitHub e FTP.',
        tags: ['express', 'api', 'backend'],
      },
      python: {
        name: 'Python',
        years: 'Projetos próprios',
        experience:
          'Uso em back-ends com Flask, extração de dados e ferramentas de teste e empacotamento.',
        reason: 'Linguagem direta para automação e processamento de dados.',
        proof:
          'Backend do JoinLerite (Flask e pdfplumber) e ferramentas de teste da LetícIA e da LivIA.',
        tags: ['flask', 'automação', 'dados'],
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
      'ai-apis': {
        name: 'API do Gemini',
        years: 'Experiência profissional',
        experience:
          'Integro modelos de linguagem em produtos, com streaming, cache de contexto, modelo reserva e controle de custo.',
        reason: 'IA só gera valor com guarda-corpos: o servidor decide o que o modelo pode dizer.',
        proof: 'LetícIA e LivIA, plugins WordPress em produção construídos sobre a API do Gemini.',
        tags: ['ia', 'llm', 'streaming'],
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
    role: 'Desenvolvedor Web',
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
    preferred: 'Preferencial',
    briefing: 'Para falar de um projeto',
    briefingText: 'Incluir estes pontos na primeira mensagem agiliza a conversa:',
    briefingItems: [
      'Contexto e objetivo do projeto',
      'Prazo aproximado',
      'Ambiente atual: hospedagem, sistemas e acessos',
      'Referências visuais ou de funcionalidades',
    ],
    details: 'Informações',
    location: 'Localização',
    timezone: 'Fuso horário',
    timezoneValue: 'UTC−3 (Brasília)',
    availabilityLabel: 'Disponibilidade',
    cv: 'Currículo',
    sendEmail: 'Enviar e-mail',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Olá, Lucas! Vi seu portfólio e gostaria de conversar.',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
  },
  cv: {
    view: 'Ver currículo',
    title: 'Currículo',
    description: 'Visualização do PDF. Você também pode abrir em uma nova aba ou baixar o arquivo.',
    mobile: 'No celular, o currículo abre melhor no leitor de PDF do aparelho.',
    openInNewTab: 'Abrir em nova aba',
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
      viewCv: 'Ver currículo',
      whatsapp: 'Conversar no WhatsApp',
      linkedin: 'Abrir LinkedIn',
      github: 'Abrir GitHub',
    },
  },
}
