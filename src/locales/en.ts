export const en = {
  common: {
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
  },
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
    privateNote:
      'Client and ERP work is confidential. See the case studies in projects.tsx.',
    viewAll: 'View all on GitHub',
    websites: 'Developed websites',
  },
  meta: {
    readme: 'Lucas Pedrozo Soares | Software Developer',
    projects: 'Projects | Lucas Pedrozo Soares',
    stacks: 'Stacks | Lucas Pedrozo Soares',
    contacts: 'Contact | Lucas Pedrozo Soares',
  },
  user: {
    role: 'Software Developer',
  },
  readme: {
    hero:
      'Software Developer with experience in WordPress, ERP, integrations, web development, and technical support.',
    downloadCv: 'Download CV',
    cvFile: '/cv/lucas-pedrozo-soares-cv-en.pdf',
    getInTouch: 'Get in touch',
    highlights: [
      '4+ years in software: ERP customization at WDi Digital (2022-2025) and WordPress development at Joinvix (2025-present).',
      'Hands-on work with ObjectScript, InterSystems IRIS, SQL, MySQL, JavaScript, PHP, React, and Node.js.',
      'Analytical, organized profile focused on solving technical problems directly with clients.',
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
          'Customization of the Consistem ERP with Caché ObjectScript and InterSystems IRIS ObjectScript, including requirements discovery, business rules, SQL, MySQL, routine maintenance, production issue investigation, and API integrations.',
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
    title: 'Projects and case studies',
    intro:
      'Professional case studies from my ERP and WordPress work, plus public projects with source code. Client code is confidential, so the case studies describe context, approach, and outcome.',
    stats: {
      items: 'Items',
      public: 'Open source',
      private: 'Confidential',
    },
    search: 'Search projects',
    category: 'Category',
    status: 'Status',
    all: 'All',
    context: 'Context',
    result: 'Result',
    highlights: 'Highlights',
    repository: 'Repository',
    preview: 'Live site',
    confidential: 'Confidential client code',
    empty: 'No projects match your search and filters.',
    clearFilters: 'Clear filters',
    images: {
      open: 'Screenshots',
      description: 'Screenshots of the published project and images from its repository.',
      repository: 'Repository image {{index}}',
      unavailable: 'This image could not be loaded.',
    },
    readme: {
      open: 'Read README',
      description: 'README from the public repository, read without leaving the portfolio.',
      loading: 'Loading README...',
      unavailable: 'README unavailable for this project.',
      openOnGitHub: 'Open on GitHub',
    },
    sites: {
      eyebrow: 'Client work',
      title: 'Websites in production',
      intro: 'Client websites I developed or maintain, published and online.',
      count: '{{count}} websites',
      open: 'See the {{count}} live websites',
      kinds: {
        institutional: 'Institutional website',
        landing: 'Landing page',
      },
    },
    statuses: {
      published: 'Published',
      evolving: 'In progress',
      study: 'Study',
      private: 'Confidential',
    },
    categories: {
      portfolio: 'Portfolio',
      erp: 'ERP',
      wordpress: 'WordPress',
      webApp: 'Web app',
      study: 'Study',
    },
    items: [
      {
        name: 'Consistem ERP customization',
        category: 'erp',
        status: 'private',
        year: '2022 - 2025',
        summary:
          'Case study: customization and maintenance of the Consistem ERP at WDi Digital, for client companies such as Colcci and SETI.',
        problem:
          'Client companies needed the ERP adapted to their own business rules, reliable production routines, and integrations with other systems.',
        result:
          'I gathered requirements, implemented custom routines in Caché and InterSystems IRIS ObjectScript, optimized SQL queries, investigated production issues, and built API integrations.',
        stack: ['ObjectScript', 'InterSystems IRIS', 'Caché', 'SQL', 'MySQL', 'REST APIs'],
        highlights: ['Business rules', 'Production support', 'API integrations', 'Query optimization'],
      },
      {
        name: 'WordPress websites at Joinvix',
        category: 'wordpress',
        status: 'private',
        year: '2025 - Present',
        summary:
          'Case study: institutional websites, portals, sales pages, and landing pages built and maintained for Joinvix clients.',
        problem:
          'Clients need websites that are fast to publish, easy to edit, secure, and supported after launch.',
        result:
          'I build responsive layouts with Elementor Pro, BeTheme, and BeBuilder, and handle migrations, DNS, SSL, plugins, forms, performance, security, and direct client support.',
        stack: ['WordPress', 'Elementor Pro', 'BeTheme', 'BeBuilder', 'PHP'],
        highlights: ['Responsive layouts', 'Migrations', 'DNS and SSL', 'Client support'],
        showsSites: true,
      },
      {
        name: 'Portfolio.2026',
        category: 'portfolio',
        status: 'published',
        year: '2026',
        summary:
          'This portfolio: a React application in a repository-inspired format that presents profile, stacks, projects, and contact channels.',
        problem:
          'Present my experience across software, WordPress, and ERP coherently, in two languages, in a format that feels familiar to developers.',
        result:
          'React and TypeScript application with shareable URLs per page, search, filters, light/dark theme, English/Portuguese content, and SEO metadata.',
        stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'i18next'],
        highlights: ['Repository layout', 'Bilingual', 'Light/dark theme', 'Reusable components'],
        repository: 'https://github.com/lucassPedrozo/Portifolio.2026',
        preview: 'https://lucas.pedrozo.dev.br/',
        images: [
          { src: '/screenshots/portfolio-desktop.png', caption: 'README page' },
          { src: '/screenshots/portfolio-projects.png', caption: 'Projects page with filters' },
          { src: '/screenshots/portfolio-mobile.png', caption: 'Mobile view' },
        ],
      },
      {
        name: 'joinvix-footer',
        category: 'wordpress',
        status: 'published',
        year: '2026',
        summary:
          'Public WordPress plugin that adds a non-removable footer to websites.',
        problem:
          'Standardize the agency credit area across client WordPress sites in a simple, controlled way.',
        result:
          'PHP plugin published on GitHub, built from my day-to-day work maintaining WordPress sites.',
        stack: ['WordPress', 'PHP'],
        highlights: ['WordPress plugin', 'PHP', 'Customization'],
        repository: 'https://github.com/lucassPedrozo/joinvix-footer',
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
          'Public project published on GitHub Pages, demonstrating front-end fundamentals.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['Events', 'Logic', 'GitHub Pages'],
        repository: 'https://github.com/lucassPedrozo/Calculator',
        preview: 'https://lucasspedrozo.github.io/Calculator/',
        images: [
          { src: '/screenshots/calculator-desktop.png', caption: 'Desktop view' },
          { src: '/screenshots/calculator-mobile.png', caption: 'Mobile view' },
        ],
      },
      {
        name: 'Study-of-Physics',
        category: 'study',
        status: 'study',
        year: '2024',
        summary:
          'Experiment with JavaScript, HTML, and CSS to study object generation and physics in the browser.',
        problem:
          'Explore visual logic, movement, and object behavior using web technologies.',
        result:
          'Public study published on GitHub Pages, connecting programming, visual experimentation, and problem solving.',
        stack: ['JavaScript', 'HTML', 'CSS'],
        highlights: ['Physics', 'Objects', 'GitHub Pages'],
        repository: 'https://github.com/lucassPedrozo/Study-of-Physics',
        preview: 'https://lucasspedrozo.github.io/Study-of-Physics/',
        images: [
          { src: '/screenshots/physics-desktop.png', caption: 'Desktop view' },
          { src: '/screenshots/physics-mobile.png', caption: 'Mobile view' },
        ],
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
    ],
  },
  stacks: {
    count: '{{shown}} of {{total}} stacks shown',
    title: 'Stacks, tools, and technical background',
    intro:
      'Technologies organized from my experience with ERP, WordPress, web development, integrations, databases, technical tools, and academic education.',
    search: 'Search stacks',
    empty: 'No stacks match your search and filters.',
    clearFilters: 'Clear filters',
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
          'I used Caché ObjectScript and InterSystems IRIS ObjectScript to develop and customize the Consistem ERP.',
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
          'My public GitHub profile brings together projects, studies, and this portfolio.',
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
    preferredValue: 'Email',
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
}
