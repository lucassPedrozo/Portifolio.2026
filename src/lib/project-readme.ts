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
