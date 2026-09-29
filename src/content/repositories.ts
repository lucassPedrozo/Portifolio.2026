import type { GitHubRepository } from '@/lib/github-repository'

// How the public repositories fetched from GitHub are shown in the sidebar. Names are
// compared without case. A new repository shows up under "products" until listed here.

// Not shown: course exercises and repositories without content.
export const hiddenRepositories = ['skills-introduction-to-github', 'pedrozo.dev.br']

// Smaller learning projects and exercises, listed apart from products and applications.
export const studyRepositories = [
  'Calculator',
  'Study-of-Physics',
  'passwordApp',
  'exercices_C',
  'ye',
]

export type RepositoryGroup = 'products' | 'studies'

const normalize = (name: string) => name.toLowerCase()
const hidden = new Set(hiddenRepositories.map(normalize))
const studies = new Set(studyRepositories.map(normalize))

export function groupRepositories(repositories: GitHubRepository[]) {
  const visible = repositories.filter((repository) => !hidden.has(normalize(repository.name)))
  const groups: { id: RepositoryGroup; repositories: GitHubRepository[] }[] = [
    {
      id: 'products',
      repositories: visible.filter((repository) => !studies.has(normalize(repository.name))),
    },
    {
      id: 'studies',
      repositories: visible.filter((repository) => studies.has(normalize(repository.name))),
    },
  ]

  return groups.filter((group) => group.repositories.length > 0)
}
