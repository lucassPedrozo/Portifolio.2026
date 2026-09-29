declare module 'virtual:github-readmes' {
  import type { ProjectReadmeHook } from '@/lib/project-readme'

  const readmes: Record<string, { branch: string; hook: ProjectReadmeHook | null }>
  export default readmes
}

declare module 'virtual:github-repositories' {
  import type { GitHubRepository } from '@/lib/github-repository'

  // Public repositories, most recently pushed first.
  const repositories: GitHubRepository[]
  export default repositories
}

declare module 'virtual:github-readme-markdown' {
  const markdown: Record<string, string>
  export default markdown
}
