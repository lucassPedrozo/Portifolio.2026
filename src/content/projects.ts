// Language-independent project data. Text (names, descriptions, stack labels) lives in
// src/locales under projects.items.<id>.
export type ProjectStatus = 'published' | 'evolving' | 'study' | 'private'
export type ProjectCategory = 'portfolio' | 'erp' | 'wordpress' | 'webApp' | 'study'

export type ProjectImageData = {
  id: string
  src: string
}

export type ProjectData = {
  id: string
  category: ProjectCategory
  status: ProjectStatus
  repository?: string
  /** Main language badge shown next to the repository in the sidebar. */
  language?: string
  preview?: string
  images?: ProjectImageData[]
  /** Links to the "Websites in production" section. */
  showsSites?: boolean
}

export const projectStatuses: ProjectStatus[] = ['published', 'evolving', 'study', 'private']

export const projects = [
  { id: 'erp-consistem', category: 'erp', status: 'private' },
  { id: 'wordpress-joinvix', category: 'wordpress', status: 'private', showsSites: true },
  {
    id: 'portfolio',
    category: 'portfolio',
    status: 'published',
    repository: 'https://github.com/lucassPedrozo/Portifolio.2026',
    language: 'TS',
    preview: 'https://lucas.pedrozo.dev.br/',
    images: [
      { id: 'desktop', src: '/screenshots/portfolio-desktop.png' },
      { id: 'projects', src: '/screenshots/portfolio-projects.png' },
      { id: 'mobile', src: '/screenshots/portfolio-mobile.png' },
    ],
  },
  {
    id: 'joinvix-footer',
    category: 'wordpress',
    status: 'published',
    repository: 'https://github.com/lucassPedrozo/joinvix-footer',
    language: 'PHP',
  },
  {
    id: 'calculator',
    category: 'webApp',
    status: 'published',
    repository: 'https://github.com/lucassPedrozo/Calculator',
    language: 'JS',
    preview: 'https://lucasspedrozo.github.io/Calculator/',
    images: [
      { id: 'desktop', src: '/screenshots/calculator-desktop.png' },
      { id: 'mobile', src: '/screenshots/calculator-mobile.png' },
    ],
  },
  {
    id: 'study-of-physics',
    category: 'study',
    status: 'study',
    repository: 'https://github.com/lucassPedrozo/Study-of-Physics',
    language: 'JS',
    preview: 'https://lucasspedrozo.github.io/Study-of-Physics/',
    images: [
      { id: 'desktop', src: '/screenshots/physics-desktop.png' },
      { id: 'mobile', src: '/screenshots/physics-mobile.png' },
    ],
  },
  {
    id: 'password-app',
    category: 'webApp',
    status: 'published',
    repository: 'https://github.com/lucassPedrozo/passwordApp',
    language: 'JS',
  },
] as const satisfies readonly ProjectData[]

export type ProjectId = (typeof projects)[number]['id']

export const projectRepositories = projects.flatMap((project) =>
  'repository' in project ? [project.repository] : [],
)
