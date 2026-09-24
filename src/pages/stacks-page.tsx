import { useMemo, useState } from 'react'
import {
  BriefcaseBusinessIcon,
  Code2Icon,
  FolderGit2Icon,
  SearchIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { PageContainer } from '@/components/page-container'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
      <section className="border-b px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div
              className="animate-rise-in inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground"
              style={stagger(0)}
            >
              <FolderGit2Icon className="size-4" />
              about/stacks.tsx
            </div>
            <p className="text-sm text-muted-foreground">
              {t('stacks.count', {
                shown: filteredStacks.length,
                total: stacks.length,
              })}
            </p>
          </div>
          <div className="space-y-3">
            <h1
              className="animate-rise-in max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl"
              style={stagger(1)}
            >
              {t('stacks.title')}
            </h1>
            <p
              className="animate-rise-in max-w-3xl text-lg leading-8 text-muted-foreground"
              style={stagger(2)}
            >
              {t('stacks.intro')}
            </p>
          </div>
        </PageContainer>
      </section>

      <section className="sticky top-0 z-10 border-b bg-background/95 px-6 py-5 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-10 md:py-6 lg:px-12">
        <PageContainer className="flex flex-col gap-4">
          <label className="relative block">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label={t('stacks.search')}
              className="h-9 rounded-md border-border bg-muted/30 pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('stacks.search')}
              value={query}
            />
          </label>

          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium uppercase text-muted-foreground">
                {t('stacks.category')}
              </span>
              {(['all', ...categoryIds] as Array<StackCategory | 'all'>).map(
                (category) => (
                  <Button
                    key={category}
                    className="h-7 rounded-md px-2 text-xs"
                    onClick={() => setActiveCategory(category)}
                    size="xs"
                    type="button"
                    variant={activeCategory === category ? 'secondary' : 'ghost'}
                  >
                    {category === 'all'
                      ? t('stacks.allCategories')
                      : t(`stacks.categories.${category}`)}
                  </Button>
                ),
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium uppercase text-muted-foreground">
                {t('stacks.level')}
              </span>
              {(['all', ...levelIds] as Array<StackLevel | 'all'>).map(
                (level) => (
                  <Button
                    key={level}
                    className="h-7 rounded-md px-2 text-xs"
                    onClick={() => setActiveLevel(level)}
                    size="xs"
                    type="button"
                    variant={activeLevel === level ? 'secondary' : 'ghost'}
                  >
                    {level === 'all'
                      ? t('stacks.allLevels')
                      : t(`stacks.levels.${level}`)}
                  </Button>
                ),
              )}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="px-6 py-8 md:px-10 lg:px-12">
        {/* Remount on filter change so the visible cards replay their entrance. */}
        <PageContainer
          key={`${activeCategory}-${activeLevel}`}
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredStacks.map((stack, index) => (
            <article
              key={stack.name}
              className="animate-rise-in card-hover flex min-h-[420px] flex-col rounded-lg border bg-card p-5 text-card-foreground"
              style={stagger(index + 2)}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t(`stacks.categories.${stack.category}`)} /{' '}
                    {t(`stacks.types.${stack.type}`)}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-normal">
                    {stack.name}
                  </h2>
                </div>
                <span className="rounded-md border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {t(`stacks.levels.${stack.level}`)}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                  {stack.years}
                </span>
                {stack.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-5">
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
                    <Code2Icon className="size-4 text-muted-foreground" />
                    {t('stacks.reason')}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {stack.reason}
                  </p>
                </section>
              </div>

              <div className="mt-auto border-t pt-5">
                <p className="text-sm leading-6 text-muted-foreground">
                  {stack.proof}
                </p>
              </div>
            </article>
          ))}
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
