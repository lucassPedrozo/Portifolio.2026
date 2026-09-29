import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

import type { GitHubRepository } from '../src/lib/github-repository.ts'

// Lists the owner's public repositories from the GitHub API when the dev server or build
// starts and exposes them as `virtual:github-repositories`, newest push first. Forks and the
// profile repository (named after the owner) are left out: they are not the owner's projects.
//
// The unauthenticated API allows 60 requests per hour per IP; set GITHUB_TOKEN to raise it.
// If the request fails, the last good copy in node_modules/.cache is used, then `fallback`.

type ApiRepository = {
  name: string
  html_url: string
  description: string | null
  language: string | null
  pushed_at: string
  fork: boolean
  archived: boolean
  private: boolean
}

const moduleId = 'virtual:github-repositories'
const resolvedId = `\0${moduleId}`
const requestTimeoutMs = 10_000
// The client and SSR builds run back to back; reuse a fresh cache instead of refetching.
const cacheMaxAgeMs = 10 * 60_000

async function fetchRepositories(owner: string): Promise<GitHubRepository[] | null> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${owner}/repos?type=owner&per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        signal: AbortSignal.timeout(requestTimeoutMs),
      },
    )

    if (!response.ok) {
      return null
    }

    const repositories = (await response.json()) as ApiRepository[]

    return repositories
      .filter(
        (repository) =>
          !repository.private &&
          !repository.fork &&
          !repository.archived &&
          repository.name.toLowerCase() !== owner.toLowerCase(),
      )
      .map((repository) => ({
        name: repository.name,
        url: repository.html_url,
        description: repository.description?.trim() || null,
        language: repository.language,
        pushedAt: repository.pushed_at,
      }))
  } catch {
    // Network error or timeout: fall back to the cache.
    return null
  }
}

export function githubRepositories(owner: string, fallback: GitHubRepository[]): Plugin {
  const cacheFile = path.resolve('node_modules/.cache/github-repositories.json')
  let repositories: Promise<GitHubRepository[]> | undefined

  const load = () => {
    repositories ??= (async () => {
      let cache: GitHubRepository[] | null = null
      let cacheAge = Infinity

      try {
        cache = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'))
        cacheAge = Date.now() - fs.statSync(cacheFile).mtimeMs
      } catch {
        // No cache yet.
      }

      const fetched = cache && cacheAge < cacheMaxAgeMs ? null : await fetchRepositories(owner)

      if (fetched) {
        fs.mkdirSync(path.dirname(cacheFile), { recursive: true })
        fs.writeFileSync(cacheFile, JSON.stringify(fetched))
      }

      const list = fetched ?? cache ?? fallback

      // ISO 8601 timestamps sort chronologically as strings.
      return [...list].sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
    })()

    return repositories
  }

  return {
    name: 'github-repositories',
    resolveId(id) {
      if (id === moduleId) {
        return resolvedId
      }
    },
    async load(id) {
      if (id === resolvedId) {
        return `export default ${JSON.stringify(await load())}`
      }
    },
  }
}
