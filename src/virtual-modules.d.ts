declare module 'virtual:github-readmes' {
  import type { ProjectReadmeHook } from '@/lib/project-readme'

  const readmes: Record<string, { branch: string; hook: ProjectReadmeHook | null }>
  export default readmes
}

declare module 'virtual:github-readme-markdown' {
  const markdown: Record<string, string>
  export default markdown
}
