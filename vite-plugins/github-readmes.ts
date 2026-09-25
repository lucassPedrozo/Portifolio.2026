import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

import { getGitHubRepositoryInfo, parseProjectReadmeHook } from '../src/lib/project-readme.ts'

// Fetches each project's README from GitHub when the dev server or build starts and
// exposes it through virtual modules, so visitors never hit the GitHub API (60 requests
// per hour per IP) and the "Hook para portfolio" content is part of the rendered page.
//
//   virtual:github-readmes          -> { [repositoryUrl]: { branch, hook } }  (small, eager)
//   virtual:github-readme-markdown  -> { [repositoryUrl]: markdown }         (lazy, dialog only)
//
// Results are cached in node_modules/.cache so offline builds reuse the last good copy.

type ReadmeEntry = {
  branch: string
  markdown: string
}

const hooksModuleId = 'virtual:github-readmes'
const markdownModuleId = 'virtual:github-readme-markdown'
const resolved = (id: string) => `\0${id}`
const requestTimeoutMs = 10_000
// The client and SSR builds run back to back; reuse a fresh cache instead of refetching.
const cacheMaxAgeMs = 10 * 60_000

async function fetchReadme(repositoryUrl: string): Promise<ReadmeEntry | null> {
  const repository = getGitHubRepositoryInfo(repositoryUrl)

  if (!repository) {
    return null
  }

  // raw.githubusercontent.com has no API rate limit; try the usual default branches.
  for (const branch of ['main', 'master']) {
    try {
      const response = await fetch(
        `https://raw.githubusercontent.com/${repository.owner}/${repository.repo}/${branch}/README.md`,
        { signal: AbortSignal.timeout(requestTimeoutMs) },
      )

      if (response.ok) {
        return { branch, markdown: await response.text() }
      }
    } catch {
      // Network error or timeout: try the next branch, then fall back to the cache.
    }
  }

  return null
}

export function githubReadmes(repositoryUrls: string[]): Plugin {
  const cacheFile = path.resolve('node_modules/.cache/github-readmes.json')
  let entries: Promise<Record<string, ReadmeEntry>> | undefined

  const load = () => {
    entries ??= (async () => {
      let cache: Record<string, ReadmeEntry> = {}
      let cacheAge = Infinity

      try {
        cache = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'))
        cacheAge = Date.now() - fs.statSync(cacheFile).mtimeMs
      } catch {
        // No cache yet.
      }

      if (cacheAge < cacheMaxAgeMs && repositoryUrls.every((url) => cache[url])) {
        return cache
      }

      const results = await Promise.all(
        repositoryUrls.map(async (url) => [url, (await fetchReadme(url)) ?? cache[url]] as const),
      )
      const data = Object.fromEntries(results.filter(([, entry]) => entry)) as Record<
        string,
        ReadmeEntry
      >

      fs.mkdirSync(path.dirname(cacheFile), { recursive: true })
      fs.writeFileSync(cacheFile, JSON.stringify(data))

      return data
    })()

    return entries
  }

  return {
    name: 'github-readmes',
    resolveId(id) {
      if (id === hooksModuleId || id === markdownModuleId) {
        return resolved(id)
      }
    },
    async load(id) {
      if (id === resolved(hooksModuleId)) {
        const data = await load()
        const hooks = Object.fromEntries(
          Object.entries(data).map(([url, entry]) => [
            url,
            { branch: entry.branch, hook: parseProjectReadmeHook(entry.markdown) },
          ]),
        )

        return `export default ${JSON.stringify(hooks)}`
      }

      if (id === resolved(markdownModuleId)) {
        const data = await load()
        const markdown = Object.fromEntries(
          Object.entries(data).map(([url, entry]) => [url, entry.markdown]),
        )

        return `export default ${JSON.stringify(markdown)}`
      }
    },
  }
}
