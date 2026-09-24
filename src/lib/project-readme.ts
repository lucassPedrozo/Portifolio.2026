export type ProjectReadmeHook = {
  category?: string
  summary?: string
  context?: string
  result?: string
  highlights: string[]
  stacks: string[]
  images: string[]
}

export type GitHubRepositoryInfo = {
  owner: string
  repo: string
}

type GitHubRepositoryApiResponse = {
  default_branch?: string
}

type GitHubReadmeApiResponse = {
  content?: string
  encoding?: string
}

type ProjectReadmeField =
  | 'category'
  | 'summary'
  | 'context'
  | 'result'
  | 'highlights'
  | 'stacks'
  | 'images'

const fieldLabels = {
  category: ['categoria do projeto', 'project category'],
  summary: ['breve descricao', 'brief description'],
  context: ['contexto', 'context'],
  result: ['resultado', 'result'],
  highlights: ['destaques', 'highlights'],
  stacks: ['stacks', 'stack'],
  images: ['imagens', 'images'],
} satisfies Record<ProjectReadmeField, string[]>

const knownFieldLabels = new Set(Object.values(fieldLabels).flat())
const requestTimeoutMs = 8000

export function getGitHubRepositoryInfo(repositoryUrl?: string) {
  if (!repositoryUrl) {
    return null
  }

  const match = repositoryUrl.match(
    /^https:\/\/github\.com\/([^/\s]+)\/([^/\s#?]+)\/?$/i,
  )

  if (!match) {
    return null
  }

  return {
    owner: match[1],
    repo: match[2].replace(/\.git$/i, ''),
  } satisfies GitHubRepositoryInfo
}

export function getReadmeUrl(
  repository: GitHubRepositoryInfo,
  branch = 'main',
) {
  return `https://raw.githubusercontent.com/${repository.owner}/${repository.repo}/${branch}/README.md`
}

export function getRawRepositoryAssetUrl(
  repository: GitHubRepositoryInfo,
  assetPath: string,
  branch = 'main',
) {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath
  }

  const normalizedPath = assetPath
    .replace(/^\.?\//, '')
    .split('/')
    .map((pathSegment) => encodeURIComponent(pathSegment))
    .join('/')

  return `https://cdn.jsdelivr.net/gh/${repository.owner}/${repository.repo}@${branch}/${normalizedPath}`
}

export async function fetchGitHubReadme(repository: GitHubRepositoryInfo) {
  const defaultBranch = await fetchDefaultBranch(repository)
  const branches = [defaultBranch, 'main', 'master'].filter(
    (branch, index, branches) => branch && branches.indexOf(branch) === index,
  ) as string[]

  for (const branch of branches) {
    const apiReadme = await fetchReadmeFromApi(repository, branch)

    if (apiReadme) {
      return { branch, markdown: apiReadme }
    }

    const rawReadme = await fetchRawReadme(repository, branch)

    if (rawReadme) {
      return { branch, markdown: rawReadme }
    }
  }

  throw new Error('README.md not found')
}

async function fetchDefaultBranch(repository: GitHubRepositoryInfo) {
  try {
    const response = await fetchWithTimeout(
      `https://api.github.com/repos/${repository.owner}/${repository.repo}`,
      { cache: 'no-store' },
    )

    if (!response.ok) {
      return undefined
    }

    const data = (await response.json()) as GitHubRepositoryApiResponse

    return data.default_branch
  } catch {
    return undefined
  }
}

async function fetchRawReadme(
  repository: GitHubRepositoryInfo,
  branch: string,
) {
  try {
    const response = await fetchWithTimeout(getReadmeUrl(repository, branch), {
      cache: 'no-store',
    })

    return response.ok ? response.text() : undefined
  } catch {
    return undefined
  }
}

async function fetchReadmeFromApi(
  repository: GitHubRepositoryInfo,
  branch: string,
) {
  try {
    const response = await fetchWithTimeout(
      `https://api.github.com/repos/${repository.owner}/${repository.repo}/readme?ref=${branch}`,
      {
        cache: 'no-store',
        headers: {
          Accept: 'application/vnd.github+json',
        },
      },
    )

    if (!response.ok) {
      return undefined
    }

    const data = (await response.json()) as GitHubReadmeApiResponse

    if (data.encoding !== 'base64' || !data.content) {
      return undefined
    }

    return decodeBase64(data.content)
  } catch {
    return undefined
  }
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit = {},
) {
  const controller = new AbortController()
  const timeout = globalThis.setTimeout(
    () => controller.abort(),
    requestTimeoutMs,
  )

  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal,
    })
  } finally {
    globalThis.clearTimeout(timeout)
  }
}

function decodeBase64(value: string) {
  const binary = atob(value.replace(/\s/g, ''))
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))

  return new TextDecoder().decode(bytes)
}

export function parseProjectReadmeHook(markdown: string): ProjectReadmeHook | null {
  const section = getHookSection(markdown)

  if (!section) {
    return null
  }

  return {
    category: readTextField(section, fieldLabels.category),
    summary: readTextField(section, fieldLabels.summary),
    context: readTextField(section, fieldLabels.context),
    result: readTextField(section, fieldLabels.result),
    highlights: readListField(section, fieldLabels.highlights),
    stacks: readListField(section, fieldLabels.stacks),
    images: readListField(section, fieldLabels.images),
  }
}

function getHookSection(markdown: string) {
  const lines = markdown.split(/\r?\n/)
  const start = lines.findIndex((line) => {
    const trimmedLine = line.trim()

    return (
      /^##\s+/.test(trimmedLine) &&
      normalizeText(trimmedLine.replace(/^##\s+/, '')) === 'hook para portfolio'
    )
  })

  if (start === -1) {
    return null
  }

  const end = lines.findIndex(
    (line, index) => index > start && /^##\s+/.test(line.trim()),
  )

  return lines.slice(start + 1, end === -1 ? undefined : end).join('\n')
}

function readTextField(section: string, labels: readonly string[]) {
  const lines = section.split(/\r?\n/)
  const normalizedLabels = new Set(labels)

  for (const [index, line] of lines.entries()) {
    const field = getFieldLine(line)

    if (!field || !normalizedLabels.has(field.normalizedLabel)) {
      continue
    }

    if (field.value) {
      return stripMarkdown(field.value)
    }

    const valueLines = []

    for (const nextLine of lines.slice(index + 1)) {
      const trimmedLine = nextLine.trim()

      if (!trimmedLine) {
        if (valueLines.length > 0) {
          break
        }

        continue
      }

      if (isFieldLabel(trimmedLine) || isListItem(trimmedLine)) {
        break
      }

      valueLines.push(trimmedLine)
    }

    if (valueLines.length > 0) {
      return stripMarkdown(valueLines.join(' '))
    }
  }

  return undefined
}

function readListField(section: string, labels: readonly string[]) {
  const lines = section.split(/\r?\n/)
  const normalizedLabels = new Set(labels)

  for (const [index, line] of lines.entries()) {
    const field = getFieldLine(line)

    if (!field || !normalizedLabels.has(field.normalizedLabel)) {
      continue
    }

    const items = field.value
      ? field.value
          .split(',')
          .map((item) => stripMarkdown(item.trim()))
          .filter(Boolean)
      : []

    for (const nextLine of lines.slice(index + 1)) {
      const trimmedLine = nextLine.trim()

      if (!trimmedLine) {
        if (items.length > 0) {
          break
        }

        continue
      }

      if (isFieldLabel(trimmedLine) && items.length > 0) {
        break
      }

      if (isListItem(trimmedLine)) {
        items.push(stripMarkdown(trimmedLine.replace(/^[-*]\s+/, '').trim()))
      }
    }

    return items
  }

  return []
}

function getFieldLine(line: string) {
  const match = line.trim().match(/^\*\*(.+?)\*\*\s*(.*)$/)

  if (!match) {
    return null
  }

  return {
    normalizedLabel: normalizeText(match[1]),
    value: match[2].replace(/^:\s*/, '').trim(),
  }
}

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/:$/, '')
    .trim()
}

function isFieldLabel(line: string) {
  const match = getFieldLine(line)

  return match ? knownFieldLabels.has(match.normalizedLabel) : false
}

function isListItem(line: string) {
  return /^[-*]\s+/.test(line)
}

function stripMarkdown(value: string) {
  return value
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim()
}
