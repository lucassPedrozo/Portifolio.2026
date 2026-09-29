// Language-independent stack data. Text lives in src/locales under stacks.items.<id>.
export type StackLevel = 'advanced' | 'intermediate' | 'exploratory'
export type StackCategory =
  | 'erpBackend'
  | 'database'
  | 'webDevelopment'
  | 'backend'
  | 'frontend'
  | 'integrations'
  | 'fundamentals'
  | 'tools'
  | 'engineering'
export type StackType =
  | 'language'
  | 'data'
  | 'cms'
  | 'quality'
  | 'library'
  | 'runtime'
  | 'integration'
  | 'framework'
  | 'languages'
  | 'versioning'
  | 'technicalProjects'

export type StackData = {
  id: string
  category: StackCategory
  level: StackLevel
  type: StackType
}

export const stackLevels: StackLevel[] = ['advanced', 'intermediate', 'exploratory']

export const stacks = [
  { id: 'objectscript', category: 'erpBackend', level: 'advanced', type: 'language' },
  { id: 'sql', category: 'database', level: 'advanced', type: 'data' },
  { id: 'wordpress', category: 'webDevelopment', level: 'advanced', type: 'cms' },
  { id: 'php', category: 'backend', level: 'intermediate', type: 'language' },
  { id: 'javascript', category: 'frontend', level: 'advanced', type: 'language' },
  { id: 'typescript', category: 'frontend', level: 'intermediate', type: 'quality' },
  { id: 'react', category: 'frontend', level: 'intermediate', type: 'library' },
  { id: 'nodejs', category: 'backend', level: 'intermediate', type: 'runtime' },
  { id: 'python', category: 'backend', level: 'intermediate', type: 'language' },
  { id: 'rest-apis', category: 'integrations', level: 'advanced', type: 'integration' },
  { id: 'ai-apis', category: 'integrations', level: 'intermediate', type: 'integration' },
  { id: 'laravel', category: 'backend', level: 'exploratory', type: 'framework' },
  { id: 'c-cpp', category: 'fundamentals', level: 'intermediate', type: 'languages' },
  { id: 'git', category: 'tools', level: 'advanced', type: 'versioning' },
  { id: 'solidworks', category: 'engineering', level: 'intermediate', type: 'technicalProjects' },
] as const satisfies readonly StackData[]

export type StackId = (typeof stacks)[number]['id']
