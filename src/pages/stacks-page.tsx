import { useMemo, useState } from 'react'
import {
  BadgeCheckIcon,
  BriefcaseBusinessIcon,
  ClockIcon,
  Code2Icon,
  CpuIcon,
  DatabaseIcon,
  FileCode2Icon,
  GaugeIcon,
  GitBranchIcon,
  GlobeIcon,
  LightbulbIcon,
  MonitorSmartphoneIcon,
  PlugIcon,
  RulerIcon,
  ServerCogIcon,
  ServerIcon,
  SignalHighIcon,
  SignalLowIcon,
  SignalMediumIcon,
  TagIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { FilterBar, FilterGroup } from '@/components/filter-bar'
import { IconTile } from '@/components/icon-tile'
import { PageContainer } from '@/components/page-container'
import { PageHeader } from '@/components/page-header'
import { Tag } from '@/components/tag'
import { getTechIcon, type IconComponent } from '@/lib/tech-icons'
import { stagger } from '@/lib/utils'

type StackLevel = 'advanced' | 'intermediate' | 'exploratory'
type StackCategory =
  | 'erpBackend'
  | 'database'
  | 'webDevelopment'
  | 'backend'
  | 'frontend'
  | 'integrations'
  | 'fundamentals'
  | 'tools'
  | 'engineering'
type StackType =
  | 'language'
  | 'data'
  | 'cms'
  | 'builders'
  | 'quality'
  | 'library'
  | 'runtime'
  | 'integration'
  | 'framework'
  | 'languages'
  | 'versioning'
  | 'technicalProjects'

type Stack = {
  name: string
  category: StackCategory
  level: StackLevel
  type: StackType
  years: string
  experience: string
  reason: string
  proof: string
  tags: string[]
}

const levelIds: StackLevel[] = ['advanced', 'intermediate', 'exploratory']

const levelIcons: Record<StackLevel, IconComponent> = {
  advanced: SignalHighIcon,
  intermediate: SignalMediumIcon,
  exploratory: SignalLowIcon,
}

const categoryIcons: Record<StackCategory, IconComponent> = {
  erpBackend: ServerCogIcon,
  database: DatabaseIcon,
  webDevelopment: GlobeIcon,
  backend: ServerIcon,
  frontend: MonitorSmartphoneIcon,
  integrations: PlugIcon,
  fundamentals: CpuIcon,
  tools: GitBranchIcon,
  engineering: RulerIcon,
}

export function StacksPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<StackCategory | 'all'>('all')
  const [activeLevel, setActiveLevel] = useState<StackLevel | 'all'>('all')
  const stacks = t('stacks.items', { returnObjects: true }) as Stack[]
  const categoryIds = Array.from(new Set(stacks.map((stack) => stack.category)))

  const filteredStacks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return stacks.filter((stack) => {
      const categoryLabel = t(`stacks.categories.${stack.category}`)
      const typeLabel = t(`stacks.types.${stack.type}`)
      const levelLabel = t(`stacks.levels.${stack.level}`)
      const matchesCategory =
        activeCategory === 'all' || stack.category === activeCategory
      const matchesLevel = activeLevel === 'all' || stack.level === activeLevel
      const searchableContent = [
        stack.name,
        categoryLabel,
        typeLabel,
        levelLabel,
        stack.experience,
        stack.reason,
        stack.proof,
        ...stack.tags,
      ]
        .join(' ')
        .toLowerCase()
      const matchesQuery =
        normalizedQuery.length === 0 ||
        searchableContent.includes(normalizedQuery)

      return matchesCategory && matchesLevel && matchesQuery
    })
  }, [activeCategory, activeLevel, query, stacks, t])

  return (
    <div className="flex flex-1 flex-col bg-background">
      <PageHeader
        icon={FileCode2Icon}
        intro={t('stacks.intro')}
        meta={t('stacks.count', {
          shown: filteredStacks.length,
          total: stacks.length,
        })}
        path="about/stacks.tsx"
        title={t('stacks.title')}
      />

      <FilterBar
        onQueryChange={setQuery}
        query={query}
        searchLabel={t('stacks.search')}
      >
        <FilterGroup
          icon={TagIcon}
          label={t('stacks.category')}
          onChange={setActiveCategory}
          options={[
            { id: 'all' as const, label: t('stacks.allCategories') },
            ...categoryIds.map((id) => ({ id, label: t(`stacks.categories.${id}`) })),
          ]}
          value={activeCategory}
        />
        <FilterGroup
          icon={GaugeIcon}
          label={t('stacks.level')}
          onChange={setActiveLevel}
          options={[
            { id: 'all' as const, label: t('stacks.allLevels') },
            ...levelIds.map((id) => ({ id, label: t(`stacks.levels.${id}`) })),
          ]}
          value={activeLevel}
        />
      </FilterBar>

      <section className="px-6 py-8 md:px-10 lg:px-12">
        {/* Remount on filter change so the visible cards replay their entrance. */}
        <PageContainer
          key={`${activeCategory}-${activeLevel}`}
          className="grid gap-4 @2xl/main:grid-cols-2 @6xl/main:grid-cols-3"
        >
          {filteredStacks.map((stack, index) => {
            const LevelIcon = levelIcons[stack.level]

            return (
              <article
                key={stack.name}
                className="animate-rise-in card-hover flex flex-col rounded-lg border bg-card p-5 text-card-foreground"
                style={stagger(index + 2)}
              >
                <div className="flex items-center justify-between gap-4">
                  <IconTile
                    icon={getTechIcon(stack.name) ?? categoryIcons[stack.category] ?? Code2Icon}
                    size="lg"
                  />
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    <LevelIcon className="size-3.5 text-brand-ink" />
                    {t(`stacks.levels.${stack.level}`)}
                  </span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  {t(`stacks.categories.${stack.category}`)} /{' '}
                  {t(`stacks.types.${stack.type}`)}
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-normal">
                  {stack.name}
                </h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Tag icon={ClockIcon} variant="muted">
                    {stack.years}
                  </Tag>
                  {stack.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <div className="mt-6 mb-6 space-y-5">
                  <section>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <BriefcaseBusinessIcon className="size-4 text-muted-foreground" />
                      {t('stacks.experience')}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {stack.experience}
                    </p>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <LightbulbIcon className="size-4 text-muted-foreground" />
                      {t('stacks.reason')}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {stack.reason}
                    </p>
                  </section>
                </div>

                <div className="mt-auto flex gap-2.5 border-t pt-5">
                  <BadgeCheckIcon className="mt-1 size-4 shrink-0 text-brand-ink" />
                  <p className="text-sm leading-6 text-muted-foreground">
                    {stack.proof}
                  </p>
                </div>
              </article>
            )
          })}
          {filteredStacks.length === 0 ? (
            <EmptyState
              actionLabel={t('stacks.clearFilters')}
              message={t('stacks.empty')}
              onAction={() => {
                setQuery('')
                setActiveCategory('all')
                setActiveLevel('all')
              }}
            />
          ) : null}
        </PageContainer>
      </section>
    </div>
  )
}
