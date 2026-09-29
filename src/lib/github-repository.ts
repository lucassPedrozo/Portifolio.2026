// A public repository listed in the sidebar, fetched at build time by
// vite-plugins/github-repositories.ts.
export type GitHubRepository = {
  name: string
  url: string
  description: string | null
  language: string | null
  /** ISO 8601 date of the last push. */
  pushedAt: string
}
