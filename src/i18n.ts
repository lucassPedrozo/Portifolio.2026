import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const languageKey = 'portfolio-language'
const supportedLanguages = ['en', 'pt'] as const
type SupportedLanguage = (typeof supportedLanguages)[number]

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const storedLanguage = window.localStorage.getItem(languageKey)

  return supportedLanguages.includes(storedLanguage as SupportedLanguage)
    ? (storedLanguage as SupportedLanguage)
    : 'en'
}

export const resources = {
  en: {
    translation: {
      language: {
        label: 'Language',
        english: 'English',
        portuguese: 'Portuguese',
      },
      theme: {
        light: 'Activate light theme',
        dark: 'Activate dark theme',
      },
      externalLink: {
        title: 'External link',
        description: 'You will be redirected to {{site}}.',
        cancel: 'Cancel',
        continue: 'Continue',
      },
      sidebar: {
        about: 'About',
        repositories: 'Repositories',
        websites: 'Developed websites',
        websitesNote:
          'Public links to websites and pages I developed or maintain as portfolio references.',
        privateNote:
          'Projects in progress and study projects are kept in private repositories.',
      },
      user: {
        role: 'Software Developer',
      },
      readme: {
        hero:
          'Software Developer with experience in WordPress, ERP, integrations, web development, and technical support.',
        highlights: [
          'Software Developer with experience in ERP, WordPress, integrations, and web development.',
          'Hands-on work with ObjectScript, InterSystems IRIS, SQL, MySQL, JavaScript, PHP, React, and Node.js.',
          'Analytical, organized profile focused on solving technical problems with clients.',
        ],
        aboutLabel: 'About me',
        aboutTitle: 'Professional profile',
        aboutText:
          'I work on requirements discovery and analysis, custom solution development, API integrations, system maintenance, website publishing, and direct client support. I aim to build efficient, scalable solutions aligned with each project need.',
        experienceLabel: 'Experience',
        experienceTitle: 'Professional history',
        contactTitle: 'Contact',
        summaryTitle: 'Summary',
        summaryExperience: 'Experience',
        summaryExperienceValue: '4+ years',
        summaryFocus: 'Focus',
        summaryFormation: 'Education',
        formationTitle: 'Education',
        formationText:
          'Bachelor in Science and Technology from the Federal University of Santa Catarina, with foundations in programming logic, algorithms, data structures, object-oriented programming, C, and C++.',
        experiences: [
          {
            company: 'Joinvix',
            period: 'April 2025 - Present',
            role: 'WordPress Developer',
            description:
              'Development of institutional websites, portals, sales pages, and landing pages with WordPress, Elementor Pro, BeTheme, and BeBuilder. I also work with maintenance, migration, DNS, SSL, plugins, forms, performance, security, and direct technical support for clients.',
          },
          {
            company: 'WDi Digital',
            period: 'February 2022 - April 2025',
            role: 'Software Developer',
            description:
              'Customization of the Consistem ERP with Cache ObjectScript and InterSystems IRIS ObjectScript, including requirements discovery, business rules, SQL, MySQL, routine maintenance, production issue investigation, and API integrations.',
          },
          {
            company: 'Eletropoll - Cable Tray Unit',
            period: 'July 2020 - October 2021',
            role: 'Designer',
            description:
              'Development of metal part projects in SolidWorks, preparation for CNC and press brakes, technical drawing review, and automation of custom projects with DriveWorks.',
          },
          {
            company: 'Eletropoll - Panel Unit',
            period: 'February 2019 - May 2020',
            role: 'Young Apprentice - Engineering and PPCP',
            description:
              'Support for material control, production orders, document organization, and demand tracking between engineering, planning, and production.',
          },
        ],
      },
      projects: {
        count: '{{shown}} of {{total}} projects shown',
        title: 'Projects and public repositories',
        intro:
          'Public projects connected to my background in WordPress, web development, JavaScript, and portfolio work. Professional work, internal studies, and projects in progress remain in private repositories.',
        stats: {
          items: 'Items',
          public: 'Public',
          private: 'Private',
        },
        search: 'Search projects',
        category: 'Category',
        status: 'Status',
        all: 'All',
        context: 'Context',
        result: 'Result',
        highlights: 'Highlights',
        repository: 'Repository',
        preview: 'Preview',
        readme: {
          open: 'Read README',
          description:
            'README loaded from the public repository, without leaving the portfolio.',
          loading: 'Loading README...',
          unavailable: 'README unavailable for this project.',
        },
        images: {
          open: 'Images',
          description:
            'Images listed in the project portfolio hook, loaded from the public repository when available.',
          placeholder: 'Placeholder image {{index}}',
          unavailable: 'Image could not be loaded from the repository path.',
          slides: {
            overview: 'Project overview',
            detail: 'Interface detail',
            mobile: 'Responsive view',
          },
        },
        statuses: {
          published: 'Published',
          evolving: 'In progress',
          study: 'Study',
          private: 'Private',
        },
        categories: {
          portfolio: 'Portfolio',
          wordpress: 'WordPress',
          website: 'Website',
          webApp: 'Web app',
          study: 'Study',
          private: 'Private',
        },
        items: [
          {
            name: 'Portifolio.2026',
            category: 'portfolio',
            status: 'evolving',
            year: '2026',
            summary:
              'Personal portfolio in a repository-inspired format, built to present profile, stacks, projects, and contact channels in a technical way.',
            problem:
              'Organize my professional presentation with more coherence across software, WordPress, ERP, and public project experience.',
            result:
              'React application with independent pages, repository sidebar, search, filters, light/dark theme, and content aligned with my resume.',
            stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
            highlights: ['Repository layout', 'Light/dark theme', 'Reusable components'],
            repository: '#',
          },
          {
            name: 'joinvix-footer',
            category: 'wordpress',
            status: 'published',
            year: '2026',
            summary:
              'Public WordPress plugin for adding a non-removable footer to websites.',
            problem:
              'Create a simple, controlled feature to standardize a footer area on WordPress sites.',
            result:
              'PHP plugin published on GitHub and connected to my WordPress, plugin, and website maintenance experience.',
            stack: ['PHP', 'WordPress'],
            highlights: ['WordPress plugin', 'PHP', 'Customization'],
            repository: 'https://github.com/lucassPedrozo/joinvix-footer',
          },
          {
            name: 'landingPage',
            category: 'website',
            status: 'published',
            year: '2025',
            summary:
              'Public landing page used as a previous portfolio and web publishing exercise.',
            problem:
              'Create a direct online presence to present professional information and test page structure.',
            result:
              'Page published on GitHub Pages with HTML, CSS, and interface resources.',
            stack: ['HTML', 'CSS', 'JavaScript'],
            highlights: ['GitHub Pages', 'Responsive design', 'Portfolio'],
            repository: 'https://github.com/lucassPedrozo/landingPage',
            preview: 'https://lucasspedrozo.github.io/landingPage/',
          },
          {
            name: 'passwordApp',
            category: 'webApp',
            status: 'published',
            year: '2024',
            summary:
              'Public JavaScript application focused on studying and practicing web interfaces.',
            problem:
              'Practice interface logic, state manipulation, and organization of a small web tool.',
            result:
              'Project published on GitHub, reinforcing JavaScript, HTML, and CSS fundamentals.',
            stack: ['JavaScript', 'HTML', 'CSS'],
            highlights: ['JavaScript', 'Web interface', 'Public project'],
            repository: 'https://github.com/lucassPedrozo/passwordApp',
          },
          {
            name: 'Calculator',
            category: 'webApp',
            status: 'published',
            year: '2025',
            summary:
              'Calculator built with JavaScript, HTML, and CSS to practice logic and interface work.',
            problem:
              'Practice events, math operations, and visual composition in a small, focused project.',
            result:
              'Public project demonstrating front-end programming fundamentals.',
            stack: ['JavaScript', 'HTML', 'CSS'],
            highlights: ['Events', 'Logic', 'UI'],
            repository: 'https://github.com/lucassPedrozo/Calculator',
          },
          {
            name: 'Study-of-Physics',
            category: 'study',
            status: 'study',
            year: '2024',
            summary:
              'Experiment with JavaScript, HTML, and CSS to study object generation and physics in a web environment.',
            problem:
              'Explore visual logic, movement, and object behavior using web technologies.',
            result:
              'Public study repository connecting programming, visual experimentation, and problem solving.',
            stack: ['JavaScript', 'HTML', 'CSS'],
            highlights: ['Physics', 'Objects', 'Canvas/web'],
            repository: 'https://github.com/lucassPedrozo/Study-of-Physics',
          },
          {
            name: 'Professional projects and private studies',
            category: 'private',
            status: 'private',
            year: '2022 - Present',
            summary:
              'ERP work, WordPress work, integrations, projects in progress, and technical studies kept in private repositories.',
            problem:
              'Many projects involve clients, business rules, internal environments, operational data, or studies still in progress.',
            result:
              'The experience appears in my resume and stacks, while public repositories are reserved for open and demonstrable projects.',
            stack: ['ObjectScript', 'InterSystems IRIS', 'WordPress', 'SQL', 'REST APIs'],
            highlights: ['Consistem ERP', 'WordPress sites', 'Integrations', 'Technical support'],
          },
        ],
      },
      stacks: {
        count: '{{shown}} of {{total}} stacks shown',
        title: 'Stacks, tools, and technical background',
        intro:
          'Technologies organized from my experience with ERP, WordPress, web development, integrations, databases, technical tools, and academic education.',
        search: 'Search stacks',
        category: 'Category',
        level: 'Level',
        allCategories: 'All',
        allLevels: 'All',
        experience: 'Experience',
        reason: 'Reason',
        levels: {
          advanced: 'Advanced',
          intermediate: 'Intermediate',
          exploratory: 'Exploratory',
        },
        categories: {
          erpBackend: 'ERP and Back-end',
          database: 'Database',
          webDevelopment: 'Web development',
          backend: 'Back-end',
          frontend: 'Front-end',
          integrations: 'Integrations',
          fundamentals: 'Fundamentals',
          tools: 'Tools',
          engineering: 'Engineering',
        },
        types: {
          language: 'Language',
          data: 'Data',
          cms: 'CMS',
          builders: 'Builders',
          quality: 'Quality',
          library: 'Library',
          runtime: 'Runtime',
          integration: 'Integration',
          framework: 'Framework',
          languages: 'Languages',
          versioning: 'Versioning',
          technicalProjects: 'Technical projects',
        },
        items: [
          {
            name: 'ObjectScript',
            category: 'erpBackend',
            level: 'advanced',
            type: 'language',
            years: '3+ years',
            experience:
              'I used Cache ObjectScript and InterSystems IRIS ObjectScript to develop and customize the Consistem ERP.',
            reason:
              'It is the foundation of my professional experience in ERP, business rules, production routines, and corporate system maintenance.',
            proof:
              'I worked on projects for companies such as Colcci and SETI, creating custom solutions, fixing routines, and investigating production issues.',
            tags: ['erp', 'cache', 'iris'],
          },
          {
            name: 'SQL and MySQL',
            category: 'database',
            level: 'advanced',
            type: 'data',
            years: '3+ years',
            experience:
              'I use them in queries, optimizations, information crossing, and support for ERP routines.',
            reason:
              'SQL supports much of the reading, treatment, and validation of data in corporate systems.',
            proof:
              'I implemented and optimized SQL and MySQL queries during system customizations and maintenance.',
            tags: ['sql', 'mysql', 'data'],
          },
          {
            name: 'WordPress',
            category: 'webDevelopment',
            level: 'advanced',
            type: 'cms',
            years: 'Professional experience',
            experience:
              'I develop institutional websites, portals, sales pages, and landing pages in WordPress.',
            reason:
              'WordPress enables websites with editorial autonomy, a strong plugin ecosystem, and fast publishing.',
            proof:
              'I work with maintenance, migration, DNS, SSL, plugins, forms, performance, security, and client support.',
            tags: ['cms', 'sites', 'plugins'],
          },
          {
            name: 'Elementor Pro and BeBuilder',
            category: 'webDevelopment',
            level: 'advanced',
            type: 'builders',
            years: 'Professional experience',
            experience:
              'I use Elementor Pro, BeTheme, and BeBuilder to build and adapt responsive layouts.',
            reason:
              'They are important tools for turning scope, content, and visual identity into published pages quickly.',
            proof:
              'I created and adjusted layouts for different devices, focusing on usability, compatibility, and publishing.',
            tags: ['elementor', 'betheme', 'responsive'],
          },
          {
            name: 'PHP',
            category: 'backend',
            level: 'intermediate',
            type: 'language',
            years: 'Professional experience',
            experience:
              'I use it in WordPress contexts, plugins, and custom website features.',
            reason:
              'PHP expands the ability to adapt WordPress beyond visual configuration and ready-made plugins.',
            proof:
              'I developed the public joinvix-footer plugin and perform technical adjustments in WordPress environments.',
            tags: ['wordpress', 'plugin', 'web'],
          },
          {
            name: 'JavaScript',
            category: 'frontend',
            level: 'advanced',
            type: 'language',
            years: 'Professional experience',
            experience:
              'I use it in web development, interface interactions, personal projects, and integrations.',
            reason:
              'JavaScript is the central language for web interfaces and also supports automations and API consumption.',
            proof:
              'It appears in public projects such as passwordApp, Study-of-Physics, and web studies/projects.',
            tags: ['web', 'interfaces', 'api'],
          },
          {
            name: 'TypeScript',
            category: 'frontend',
            level: 'intermediate',
            type: 'quality',
            years: 'Practical experience',
            experience:
              'I use it in modern React projects to type components, data, and interface flows.',
            reason:
              'It helps reduce errors, document contracts, and make code safer to maintain.',
            proof:
              'This portfolio uses React with TypeScript, Vite, and reusable components.',
            tags: ['typing', 'react', 'maintenance'],
          },
          {
            name: 'React',
            category: 'frontend',
            level: 'intermediate',
            type: 'library',
            years: 'Practical knowledge',
            experience:
              'I use it to build componentized interfaces, portfolio pages, and responsive web experiences.',
            reason:
              'React fits well with reusable components, local state, and interfaces that need to evolve in parts.',
            proof:
              'This portfolio was built with React, independent pages, search, filters, sidebar, and light/dark theme.',
            tags: ['spa', 'components', 'ui'],
          },
          {
            name: 'Node.js',
            category: 'backend',
            level: 'intermediate',
            type: 'runtime',
            years: 'Practical knowledge',
            experience:
              'I have Node.js knowledge for web development support, scripts, and integrations.',
            reason:
              'Node.js allows JavaScript to be used outside the browser as well, creating APIs and auxiliary routines.',
            proof:
              'It is part of my declared technical base alongside JavaScript, React, Laravel, and REST APIs.',
            tags: ['api', 'scripts', 'backend'],
          },
          {
            name: 'REST APIs and Postman',
            category: 'integrations',
            level: 'advanced',
            type: 'integration',
            years: 'Professional experience',
            experience:
              'I consume and integrate APIs to query, process, and cross-reference information.',
            reason:
              'Integrations connect systems, reduce manual operations, and enable solutions aligned with business rules.',
            proof:
              'I worked with APIs in ERP environments and use Postman as a technical support tool.',
            tags: ['rest-api', 'postman', 'integration'],
          },
          {
            name: 'Laravel',
            category: 'backend',
            level: 'exploratory',
            type: 'framework',
            years: 'Knowledge',
            experience:
              'I have Laravel knowledge as part of my PHP web development background.',
            reason:
              'Laravel organizes PHP projects with routes, controllers, and known patterns from the web ecosystem.',
            proof:
              'It appears in my technical knowledge set alongside PHP, WordPress, and Node.js.',
            tags: ['php', 'framework', 'web'],
          },
          {
            name: 'C and C++',
            category: 'fundamentals',
            level: 'intermediate',
            type: 'languages',
            years: 'Academic education',
            experience:
              'I used them during the Bachelor in Science and Technology for logic, algorithms, data structures, and object-oriented programming.',
            reason:
              'The C and C++ foundation strengthens logical reasoning, understanding of structures, and problem solving.',
            proof:
              'My education at UFSC involved programming, algorithms, and problem solving with C and C++.',
            tags: ['algorithms', 'oop', 'fundamentals'],
          },
          {
            name: 'Git and GitHub',
            category: 'tools',
            level: 'advanced',
            type: 'versioning',
            years: 'Professional experience',
            experience:
              'I use them to version code, organize projects, track changes, and maintain public repositories.',
            reason:
              'Version control is essential for collaboration, traceability, and safe code maintenance.',
            proof:
              'My public GitHub profile brings together projects, studies, forks, and this portfolio.',
            tags: ['git', 'github', 'versioning'],
          },
          {
            name: 'SolidWorks and DriveWorks',
            category: 'engineering',
            level: 'intermediate',
            type: 'technicalProjects',
            years: 'Professional experience',
            experience:
              'I used them in metal part projects, technical drawings, CNC preparation, and custom project automation.',
            reason:
              'This experience reinforces technical organization, requirements reading, and work between engineering and production.',
            proof:
              'I worked as a Designer at Eletropoll, collaborating with engineering and production.',
            tags: ['solidworks', 'driveworks', 'engineering'],
          },
        ],
      },
      contacts: {
        role: 'Software Developer | WordPress | ERP',
        availability: 'Available for projects and opportunities',
        responseTime: '1-2 business days',
        title: 'Contacts',
        intro:
          'Updated professional channels from my resume: phone, email, LinkedIn, GitHub, and public portfolio.',
        preference: 'Preference',
        response: 'Response',
        valid: 'valid',
        channels: 'Channels',
        phone: 'Phone',
        briefing: 'Quick briefing',
        briefingText:
          'For projects, send context, goal, approximate timeline, current environment, and references. This helps evaluate scope, integrations, WordPress, ERP, or technical needs more clearly.',
        location: 'Location',
        sendEmail: 'Send email',
      },
    },
  },
  pt: {
    translation: {
      language: {
        label: 'Idioma',
        english: 'Ingles',
        portuguese: 'Portugues',
      },
      theme: {
        light: 'Ativar tema claro',
        dark: 'Ativar tema escuro',
      },
      externalLink: {
        title: 'Link externo',
        description: 'Voce sera direcionado para {{site}}.',
        cancel: 'Cancelar',
        continue: 'Continuar',
      },
      sidebar: {
        about: 'Sobre',
        repositories: 'Repositorios',
        websites: 'Sites desenvolvidos',
        websitesNote:
          'Links publicos de sites e paginas que desenvolvi ou mantenho como referencias de portfolio.',
        privateNote:
          'Projetos em desenvolvimento e projetos de estudo sao mantidos em repositorios privados.',
      },
      user: {
        role: 'Desenvolvedor de Software',
      },
      readme: {
        hero:
          'Desenvolvedor de Software com experiencia em WordPress, ERP, integracoes, desenvolvimento web e suporte tecnico.',
        highlights: [
          'Desenvolvedor de Software com experiencia em ERP, WordPress, integracoes e desenvolvimento web.',
          'Atuacao com ObjectScript, InterSystems IRIS, SQL, MySQL, JavaScript, PHP, React e Node.js.',
          'Perfil analitico, organizado e orientado a resolver problemas tecnicos junto ao cliente.',
        ],
        aboutLabel: 'Sobre mim',
        aboutTitle: 'Perfil profissional',
        aboutText:
          'Atuo no levantamento e analise de requisitos, desenvolvimento de solucoes personalizadas, integracoes por APIs, manutencao de sistemas, publicacao de sites e atendimento direto ao cliente. Busco construir solucoes eficientes, escalaveis e alinhadas as necessidades de cada projeto.',
        experienceLabel: 'Experiencia',
        experienceTitle: 'Historico profissional',
        contactTitle: 'Contato',
        summaryTitle: 'Resumo',
        summaryExperience: 'Experiencia',
        summaryExperienceValue: '4+ anos',
        summaryFocus: 'Foco',
        summaryFormation: 'Formacao',
        formationTitle: 'Formacao',
        formationText:
          'Bacharelado em Ciencia e Tecnologia pela Universidade Federal de Santa Catarina, com base em logica de programacao, algoritmos, estruturas de dados, orientacao a objetos, C e C++.',
        experiences: [
          {
            company: 'Joinvix',
            period: 'Abril de 2025 - Atual',
            role: 'Desenvolvedor WordPress',
            description:
              'Desenvolvimento de sites institucionais, portais, paginas de vendas e landing pages com WordPress, Elementor Pro, BeTheme e BeBuilder. Atuo tambem com manutencao, migracao, DNS, SSL, plugins, formularios, performance, seguranca e atendimento tecnico direto aos clientes.',
          },
          {
            company: 'WDi Digital',
            period: 'Fevereiro de 2022 - Abril de 2025',
            role: 'Desenvolvedor de Software',
            description:
              'Customizacao do ERP Consistem com Cache ObjectScript e InterSystems IRIS ObjectScript, incluindo levantamento de requisitos, regras de negocio, SQL, MySQL, manutencao de rotinas, investigacao de erros em producao e integracoes por APIs.',
          },
          {
            company: 'Eletropoll - Unidade de Bandejamentos',
            period: 'Julho de 2020 - Outubro de 2021',
            role: 'Projetista',
            description:
              'Desenvolvimento de projetos de pecas metalicas em SolidWorks, preparacao para CNC e dobradeiras, revisao de desenhos tecnicos e automacao de projetos personalizados com DriveWorks.',
          },
          {
            company: 'Eletropoll - Unidade de Paineis',
            period: 'Fevereiro de 2019 - Maio de 2020',
            role: 'Jovem Aprendiz - Engenharia e PPCP',
            description:
              'Apoio ao controle de materiais, ordens de producao, organizacao de documentos e acompanhamento de demandas entre engenharia, planejamento e producao.',
          },
        ],
      },
      projects: {
        count: '{{shown}} de {{total}} projetos exibidos',
        title: 'Projetos e repositorios publicos',
        intro:
          'Projetos publicos conectados ao meu repertorio em WordPress, desenvolvimento web, JavaScript e portfolio. Trabalhos profissionais, estudos internos e projetos em desenvolvimento ficam em repositorios privados.',
        stats: {
          items: 'Itens',
          public: 'Publicos',
          private: 'Privados',
        },
        search: 'Buscar projetos',
        category: 'Categoria',
        status: 'Status',
        all: 'Todos',
        context: 'Contexto',
        result: 'Resultado',
        highlights: 'Destaques',
        repository: 'Repositorio',
        preview: 'Preview',
        readme: {
          open: 'Ler README',
          description:
            'README carregado a partir do repositorio publico, sem sair do portfolio.',
          loading: 'Carregando README...',
          unavailable: 'README indisponivel para este projeto.',
        },
        images: {
          open: 'Imagens',
          description:
            'Imagens listadas no hook para portfolio do projeto, carregadas do repositorio publico quando disponiveis.',
          placeholder: 'Imagem placeholder {{index}}',
          unavailable: 'A imagem nao pode ser carregada pelo caminho do repositorio.',
          slides: {
            overview: 'Visao geral do projeto',
            detail: 'Detalhe da interface',
            mobile: 'Visualizacao responsiva',
          },
        },
        statuses: {
          published: 'Publicado',
          evolving: 'Em evolucao',
          study: 'Estudo',
          private: 'Privado',
        },
        categories: {
          portfolio: 'Portfolio',
          wordpress: 'WordPress',
          website: 'Website',
          webApp: 'Aplicacao web',
          study: 'Estudo',
          private: 'Privado',
        },
        items: [
          {
            name: 'Portifolio.2026',
            category: 'portfolio',
            status: 'evolving',
            year: '2026',
            summary:
              'Portfolio pessoal em formato de repositorio, criado para apresentar perfil, stacks, projetos e contatos de forma tecnica.',
            problem:
              'Organizar minha apresentacao profissional com mais coerencia entre experiencia em software, WordPress, ERP e projetos publicos.',
            result:
              'Aplicacao React com paginas independentes, sidebar de repositorios, busca, filtros, tema claro/escuro e conteudo alinhado ao curriculo.',
            stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
            highlights: ['Layout de repositorio', 'Tema claro/escuro', 'Componentes reutilizaveis'],
            repository: '#',
          },
          {
            name: 'joinvix-footer',
            category: 'wordpress',
            status: 'published',
            year: '2026',
            summary:
              'Plugin WordPress publico para adicionar um footer irremovivel em sites.',
            problem:
              'Criar um recurso simples e controlado para padronizar uma area de footer em sites WordPress.',
            result:
              'Plugin PHP publicado no GitHub e conectado a minha experiencia com WordPress, plugins e manutencao de sites.',
            stack: ['PHP', 'WordPress'],
            highlights: ['Plugin WordPress', 'PHP', 'Customizacao'],
            repository: 'https://github.com/lucassPedrozo/joinvix-footer',
          },
          {
            name: 'landingPage',
            category: 'website',
            status: 'published',
            year: '2025',
            summary:
              'Landing page publica usada como portfolio anterior e exercicio de publicacao web.',
            problem:
              'Criar uma presenca online direta para apresentar informacoes profissionais e testar estrutura de pagina.',
            result:
              'Pagina publicada no GitHub Pages com base em HTML, CSS e recursos de interface.',
            stack: ['HTML', 'CSS', 'JavaScript'],
            highlights: ['GitHub Pages', 'Responsividade', 'Portfolio'],
            repository: 'https://github.com/lucassPedrozo/landingPage',
            preview: 'https://lucasspedrozo.github.io/landingPage/',
          },
          {
            name: 'passwordApp',
            category: 'webApp',
            status: 'published',
            year: '2024',
            summary:
              'Aplicacao publica em JavaScript voltada a estudo e pratica de interfaces web.',
            problem:
              'Praticar logica de interface, manipulacao de estado e organizacao de uma pequena ferramenta web.',
            result:
              'Projeto publicado no GitHub, reforcando fundamentos de JavaScript, HTML e CSS.',
            stack: ['JavaScript', 'HTML', 'CSS'],
            highlights: ['JavaScript', 'Interface web', 'Projeto publico'],
            repository: 'https://github.com/lucassPedrozo/passwordApp',
          },
          {
            name: 'Calculator',
            category: 'webApp',
            status: 'published',
            year: '2025',
            summary:
              'Calculadora desenvolvida com JavaScript, HTML e CSS para pratica de logica e interface.',
            problem:
              'Exercitar eventos, operacoes matematicas e composicao visual em um projeto pequeno e objetivo.',
            result:
              'Projeto publico que demonstra fundamentos de programacao front-end.',
            stack: ['JavaScript', 'HTML', 'CSS'],
            highlights: ['Eventos', 'Logica', 'UI'],
            repository: 'https://github.com/lucassPedrozo/Calculator',
          },
          {
            name: 'Study-of-Physics',
            category: 'study',
            status: 'study',
            year: '2024',
            summary:
              'Experimento com JavaScript, HTML e CSS para estudar geracao de objetos e fisica em ambiente web.',
            problem:
              'Explorar logica visual, movimento e comportamento de objetos usando tecnologias web.',
            result:
              'Repositorio publico de estudo que conecta programacao, experimentacao visual e resolucao de problemas.',
            stack: ['JavaScript', 'HTML', 'CSS'],
            highlights: ['Fisica', 'Objetos', 'Canvas/web'],
            repository: 'https://github.com/lucassPedrozo/Study-of-Physics',
          },
          {
            name: 'Projetos profissionais e estudos privados',
            category: 'private',
            status: 'private',
            year: '2022 - Atual',
            summary:
              'Trabalhos de ERP, WordPress, integracoes, projetos em desenvolvimento e estudos tecnicos mantidos em repositorios privados.',
            problem:
              'Muitos projetos envolvem clientes, regras de negocio, ambientes internos, dados operacionais ou estudos ainda em evolucao.',
            result:
              'A experiencia aparece no curriculo e nas stacks, enquanto os repositorios publicos ficam reservados a projetos abertos e demonstraveis.',
            stack: ['ObjectScript', 'InterSystems IRIS', 'WordPress', 'SQL', 'APIs REST'],
            highlights: ['ERP Consistem', 'Sites WordPress', 'Integracoes', 'Suporte tecnico'],
          },
        ],
      },
      stacks: {
        count: '{{shown}} de {{total}} stacks exibidas',
        title: 'Stacks, ferramentas e repertorio tecnico',
        intro:
          'Tecnologias organizadas a partir da minha experiencia com ERP, WordPress, desenvolvimento web, integracoes, bancos de dados, ferramentas tecnicas e formacao academica.',
        search: 'Buscar stacks',
        category: 'Categoria',
        level: 'Nivel',
        allCategories: 'Todas',
        allLevels: 'Todos',
        experience: 'Experiencia',
        reason: 'Justificativa',
        levels: {
          advanced: 'Avancado',
          intermediate: 'Intermediario',
          exploratory: 'Exploratorio',
        },
        categories: {
          erpBackend: 'ERP e Back-end',
          database: 'Banco de dados',
          webDevelopment: 'Desenvolvimento web',
          backend: 'Back-end',
          frontend: 'Front-end',
          integrations: 'Integracoes',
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
          integration: 'Integracao',
          framework: 'Framework',
          languages: 'Linguagens',
          versioning: 'Versionamento',
          technicalProjects: 'Projetos tecnicos',
        },
        items: [
          {
            name: 'ObjectScript',
            category: 'erpBackend',
            level: 'advanced',
            type: 'language',
            years: '3+ anos',
            experience:
              'Usei Cache ObjectScript e InterSystems IRIS ObjectScript no desenvolvimento e customizacao do ERP Consistem.',
            reason:
              'E a base da minha experiencia profissional em ERP, regras de negocio, rotinas produtivas e manutencao de sistemas corporativos.',
            proof:
              'Atuei em projetos para empresas como Colcci e SETI, criando solucoes personalizadas, corrigindo rotinas e investigando erros em producao.',
            tags: ['erp', 'cache', 'iris'],
          },
          {
            name: 'SQL e MySQL',
            category: 'database',
            level: 'advanced',
            type: 'data',
            years: '3+ anos',
            experience:
              'Uso em consultas, otimizacoes, cruzamento de informacoes e apoio a rotinas de ERP.',
            reason:
              'SQL sustenta boa parte da leitura, tratamento e validacao de dados em sistemas corporativos.',
            proof:
              'Implementei e otimizei consultas SQL e MySQL durante customizacoes e manutencoes de sistemas.',
            tags: ['sql', 'mysql', 'dados'],
          },
          {
            name: 'WordPress',
            category: 'webDevelopment',
            level: 'advanced',
            type: 'cms',
            years: 'Experiencia profissional',
            experience:
              'Desenvolvo sites institucionais, portais, paginas de vendas e landing pages em WordPress.',
            reason:
              'WordPress permite entregar sites com autonomia editorial, bom ecossistema de plugins e velocidade de publicacao.',
            proof:
              'Atuo com manutencao, migracao, DNS, SSL, plugins, formularios, desempenho, seguranca e atendimento ao cliente.',
            tags: ['cms', 'sites', 'plugins'],
          },
          {
            name: 'Elementor Pro e BeBuilder',
            category: 'webDevelopment',
            level: 'advanced',
            type: 'builders',
            years: 'Experiencia profissional',
            experience:
              'Uso Elementor Pro, BeTheme e BeBuilder para construir e adaptar layouts responsivos.',
            reason:
              'Sao ferramentas importantes para transformar escopo, conteudo e identidade visual em paginas publicadas com agilidade.',
            proof:
              'Criei e ajustei layouts para diferentes dispositivos, com foco em usabilidade, compatibilidade e publicacao.',
            tags: ['elementor', 'betheme', 'responsivo'],
          },
          {
            name: 'PHP',
            category: 'backend',
            level: 'intermediate',
            type: 'language',
            years: 'Experiencia profissional',
            experience:
              'Uso em contexto WordPress, plugins e recursos personalizados para sites.',
            reason:
              'PHP amplia a capacidade de adaptar WordPress alem da configuracao visual e de plugins prontos.',
            proof:
              'Desenvolvi o plugin publico joinvix-footer e realizo ajustes tecnicos em ambientes WordPress.',
            tags: ['wordpress', 'plugin', 'web'],
          },
          {
            name: 'JavaScript',
            category: 'frontend',
            level: 'advanced',
            type: 'language',
            years: 'Experiencia profissional',
            experience:
              'Uso em desenvolvimento web, interacoes de interface, projetos pessoais e integracoes.',
            reason:
              'JavaScript e a linguagem central para interfaces web e tambem apoia automacoes e consumo de APIs.',
            proof:
              'Esta presente em projetos publicos como passwordApp, Study-of-Physics e em estudos/projetos web.',
            tags: ['web', 'interfaces', 'api'],
          },
          {
            name: 'TypeScript',
            category: 'frontend',
            level: 'intermediate',
            type: 'quality',
            years: 'Experiencia pratica',
            experience:
              'Uso em projetos React modernos para tipar componentes, dados e fluxos de interface.',
            reason:
              'Ajuda a reduzir erros, documentar contratos e deixar o codigo mais seguro para manutencao.',
            proof:
              'Este portfolio usa React com TypeScript, Vite e componentes reutilizaveis.',
            tags: ['tipagem', 'react', 'manutencao'],
          },
          {
            name: 'React',
            category: 'frontend',
            level: 'intermediate',
            type: 'library',
            years: 'Conhecimento pratico',
            experience:
              'Uso para construir interfaces componentizadas, paginas de portfolio e experiencias web responsivas.',
            reason:
              'React combina bem com componentes reutilizaveis, estado local e interfaces que precisam evoluir por partes.',
            proof:
              'Este portfolio foi construido com React, com paginas independentes, busca, filtros, sidebar e tema claro/escuro.',
            tags: ['spa', 'componentes', 'ui'],
          },
          {
            name: 'Node.js',
            category: 'backend',
            level: 'intermediate',
            type: 'runtime',
            years: 'Conhecimento pratico',
            experience:
              'Tenho conhecimento em Node.js para apoio ao desenvolvimento web, scripts e integracoes.',
            reason:
              'Node.js permite trabalhar com JavaScript tambem fora do navegador, criando APIs e rotinas auxiliares.',
            proof:
              'Faz parte da minha base tecnica declarada junto a JavaScript, React, Laravel e APIs REST.',
            tags: ['api', 'scripts', 'backend'],
          },
          {
            name: 'APIs REST e Postman',
            category: 'integrations',
            level: 'advanced',
            type: 'integration',
            years: 'Experiencia profissional',
            experience:
              'Consumo e integro APIs para consulta, tratamento e cruzamento de informacoes.',
            reason:
              'Integracoes conectam sistemas, reduzem operacoes manuais e viabilizam solucoes alinhadas a regras de negocio.',
            proof:
              'Atuei com APIs em ambiente de ERP e uso Postman como ferramenta de apoio tecnico.',
            tags: ['api-rest', 'postman', 'integracao'],
          },
          {
            name: 'Laravel',
            category: 'backend',
            level: 'exploratory',
            type: 'framework',
            years: 'Conhecimento',
            experience:
              'Tenho conhecimentos em Laravel como parte do repertorio de desenvolvimento web em PHP.',
            reason:
              'Laravel organiza projetos PHP com rotas, controllers e padroes conhecidos do ecossistema web.',
            proof:
              'Aparece no meu conjunto de conhecimentos tecnicos junto a PHP, WordPress e Node.js.',
            tags: ['php', 'framework', 'web'],
          },
          {
            name: 'C e C++',
            category: 'fundamentals',
            level: 'intermediate',
            type: 'languages',
            years: 'Formacao academica',
            experience:
              'Usei durante o bacharelado em Ciencia e Tecnologia em logica, algoritmos, estruturas de dados e orientacao a objetos.',
            reason:
              'A base em C e C++ fortalece raciocinio logico, entendimento de estruturas e resolucao de problemas.',
            proof:
              'A formacao na UFSC envolveu programacao, algoritmos e resolucao de problemas com C e C++.',
            tags: ['algoritmos', 'poo', 'fundamentos'],
          },
          {
            name: 'Git e GitHub',
            category: 'tools',
            level: 'advanced',
            type: 'versioning',
            years: 'Experiencia profissional',
            experience:
              'Uso para versionar codigo, organizar projetos, acompanhar alteracoes e manter repositorios publicos.',
            reason:
              'Versionamento e essencial para colaboracao, rastreabilidade e manutencao segura de codigo.',
            proof:
              'Meu perfil publico no GitHub reune projetos, estudos, forks e este portfolio.',
            tags: ['git', 'github', 'versionamento'],
          },
          {
            name: 'SolidWorks e DriveWorks',
            category: 'engineering',
            level: 'intermediate',
            type: 'technicalProjects',
            years: 'Experiencia profissional',
            experience:
              'Usei em projetos de pecas metalicas, desenhos tecnicos, preparacao para CNC e automacao de projetos personalizados.',
            reason:
              'Essa experiencia reforca organizacao tecnica, leitura de requisitos e trabalho entre engenharia e producao.',
            proof:
              'Atuei como Projetista na Eletropoll, colaborando com engenharia e producao.',
            tags: ['solidworks', 'driveworks', 'engenharia'],
          },
        ],
      },
      contacts: {
        role: 'Desenvolvedor de Software | WordPress | ERP',
        availability: 'Disponivel para projetos e oportunidades',
        responseTime: '1-2 dias uteis',
        title: 'Contatos',
        intro:
          'Canais profissionais atualizados a partir do curriculo: telefone, e-mail, LinkedIn, GitHub e portfolio publico.',
        preference: 'Preferencia',
        response: 'Resposta',
        valid: 'valid',
        channels: 'Canais',
        phone: 'Telefone',
        briefing: 'Briefing rapido',
        briefingText:
          'Para projetos, envie contexto, objetivo, prazo aproximado, ambiente atual e referencias. Isso ajuda a avaliar melhor escopo, integracoes, WordPress, ERP ou necessidades tecnicas.',
        location: 'Localizacao',
        sendEmail: 'Enviar email',
      },
    },
  },
} as const

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (language) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(languageKey, language)
  }

  if (typeof document !== 'undefined') {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language === 'pt' ? 'pt-BR' : 'en'
}

export default i18n
