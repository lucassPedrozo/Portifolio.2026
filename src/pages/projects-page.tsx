import { useMemo, useState } from 'react'
import {
  AppWindowIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  CalendarIcon,
  CircleCheckIcon,
  CircleDotIcon,
  Code2Icon,
  DatabaseIcon,
  FileCode2Icon,
  FlaskConicalIcon,
  FolderGit2Icon,
  FolderKanbanIcon,
  GlobeIcon,
  HammerIcon,
  ImagesIcon,
  Layers3Icon,
  LayoutTemplateIcon,
  LockIcon,
  RocketIcon,
  SparklesIcon,
  TagIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SiGithub, SiWordpress } from 'react-icons/si'
import readmes from 'virtual:github-readmes'

import { CopyButton } from '@/components/copy-button'
import { EmptyState } from '@/components/empty-state'
import { FilterBar, FilterGroup } from '@/components/filter-bar'
import { IconTile, SectionHeading } from '@/components/icon-tile'
import { PageContainer } from '@/components/page-container'
import { PageHeader } from '@/components/page-header'
import { ReadmeDialog } from '@/components/readme-dialog'
import { Tag } from '@/components/tag'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  projects as projectData,
  projectStatuses,
  type ProjectCategory,
  type ProjectData,
  type ProjectStatus,
} from '@/content/projects'
import { site } from '@/config/site'
import { developedSites, getSiteUrl } from '@/content/sites'
import { getGitHubRepositoryInfo, getRawRepositoryAssetUrl } from '@/lib/project-readme'
import { useEnumParam, useQueryParam, useRevealFilteredResults } from '@/lib/router'
import { getPagePath, isLanguage } from '@/lib/routes'
import { getTechIcon, type IconComponent } from '@/lib/tech-icons'
import { cn, stagger } from '@/lib/utils'

type ProjectImage = {
  src: string
  caption: string
}

// Text stored in the locale files under projects.items.<id>.
type ProjectText = {
  name: string
  year: string
  summary: string
  problem: string
  result: string
  stack: string[]
  highlights: string[]
  images?: Record<string, string>
}

type Project = Omit<ProjectData, 'images'> &
  Omit<ProjectText, 'images'> & {
    images: ProjectImage[]
  }

const categoryIds = Array.from(new Set(projectData.map((project) => project.category)))

type ProjectView = Project & {
  categoryLabel: string
  readmeBranch?: string
}

const categoryIcons: Record<ProjectCategory, IconComponent> = {
  portfolio: LayoutTemplateIcon,
  erp: DatabaseIcon,
  wordpress: SiWordpress,
  webApp: AppWindowIcon,
  study: FlaskConicalIcon,
}

const statusStyles: Record<ProjectStatus, { icon: IconComponent; className: string }> = {
  published: {
    icon: CircleCheckIcon,
    className:
      'border-emerald-600/25 bg-emerald-600/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300',
  },
  evolving: {
    icon: HammerIcon,
    className:
      'border-amber-600/25 bg-amber-600/10 text-amber-700 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300',
  },
  study: {
    icon: BookOpenIcon,
    className:
      'border-sky-600/25 bg-sky-600/10 text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300',
  },
  private: {
    icon: LockIcon,
    className: 'bg-muted/40 text-muted-foreground',
  },
}

// WordPress work is best represented by its logo; other projects use their main tech.
function getProjectIcon(project: Project) {
  if (project.category === 'wordpress') {
    return categoryIcons.wordpress
  }

  return getTechIcon(project.stack[0]) ?? categoryIcons[project.category] ?? FolderGit2Icon
}

// Merges the "Hook para portfolio" section of the repository README (read at build time)
// into the project. The hooks are written in Portuguese, so their text only replaces the
// Portuguese copy; repository images are added in every language.
function withReadmeHook(
  project: Project,
  language: string | undefined,
  categoryLabel: string,
  repositoryImageLabel: (index: number) => string,
): ProjectView {
  const readme = project.repository ? readmes[project.repository] : undefined
  const repository = getGitHubRepositoryInfo(project.repository)
  const hook = readme?.hook
  const useHookText = Boolean(hook) && language === 'pt'
  const repositoryImages =
    hook && repository && readme
      ? hook.images.map((path, index) => ({
          src: getRawRepositoryAssetUrl(repository, path, readme.branch),
          caption: repositoryImageLabel(index + 1),
        }))
      : []

  return {
    ...project,
    categoryLabel: (useHookText && hook?.category) || categoryLabel,
    summary: (useHookText && hook?.summary) || project.summary,
    problem: (useHookText && hook?.context) || project.problem,
    result: (useHookText && hook?.result) || project.result,
    highlights: useHookText && hook?.highlights.length ? hook.highlights : project.highlights,
    stack: useHookText && hook?.stacks.length ? hook.stacks : project.stack,
    images: [...project.images, ...repositoryImages],
    readmeBranch: readme?.branch,
  }
}

function ProjectImageFrame({ image, alt }: { image: ProjectImage; alt: string }) {
  const { t } = useTranslation()
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative aspect-video bg-muted">
      {failed ? (
        <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted-foreground">
          <span className="flex flex-col items-center gap-2">
            <ImagesIcon className="size-8" />
            {t('projects.images.unavailable')}
          </span>
        </div>
      ) : (
        <img
          alt={alt}
          className="absolute inset-0 size-full object-contain"
          decoding="async"
          loading="lazy"
          onError={() => setFailed(true)}
          src={image.src}
        />
      )}
    </div>
  )
}

function ProjectImagesDialog({ project }: { project: ProjectView }) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" type="button" variant="outline">
          <ImagesIcon className="size-4" />
          {t('projects.images.open')}
        </Button>
      </DialogTrigger>
      <DialogContent closeLabel={t('common.close')}>
        <DialogHeader>
          <DialogTitle>{project.name}</DialogTitle>
          <DialogDescription>{t('projects.images.description')}</DialogDescription>
        </DialogHeader>

        <Carousel className="mt-1" opts={{ loop: true }}>
          <CarouselContent>
            {project.images.map((image, index) => (
              <CarouselItem key={image.src}>
                <figure className="overflow-hidden rounded-md border bg-muted">
                  <ProjectImageFrame alt={`${project.name}: ${image.caption}`} image={image} />
                  <figcaption className="flex items-center justify-between gap-3 border-t bg-card px-4 py-3 text-sm">
                    <span className="font-medium">{image.caption}</span>
                    <span className="text-muted-foreground">
                      {index + 1}/{project.images.length}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious label={t('common.previous')} />
          <CarouselNext label={t('common.next')} />
        </Carousel>
      </DialogContent>
    </Dialog>
  )
}

function DevelopedSitesSection({ query }: { query: string }) {
  const { t } = useTranslation()
  const normalizedQuery = query.trim().toLowerCase()
  const sites = developedSites.filter(
    (item) =>
      normalizedQuery.length === 0 ||
      [item.domain, t(`projects.sites.kinds.${item.kind}`)]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
  )

  if (sites.length === 0) {
    return null
  }

  return (
    <section
      className="scroll-mt-40 border-t px-6 py-8 md:px-10 lg:px-12"
      data-filter-results
      id="sites"
    >
      <PageContainer className="flex flex-col gap-5">
        <div className="flex flex-col gap-2 @2xl/main:flex-row @2xl/main:items-end @2xl/main:justify-between">
          <SectionHeading
            eyebrow={t('projects.sites.eyebrow')}
            icon={GlobeIcon}
            title={t('projects.sites.title')}
          />
          <p className="text-sm text-muted-foreground">
            {t('projects.sites.count', { count: developedSites.length })}
          </p>
        </div>
        <p className="max-w-3xl text-muted-foreground">{t('projects.sites.intro')}</p>
        <ul className="grid gap-3 @2xl/main:grid-cols-2 @5xl/main:grid-cols-3">
          {sites.map((item) => (
            <li key={item.domain}>
              <a
                className="card-hover flex items-center gap-3 rounded-lg border bg-card p-3 text-sm hover:bg-muted/40"
                href={getSiteUrl(item)}
                rel="noreferrer"
                target="_blank"
              >
                <IconTile icon={GlobeIcon} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{item.domain}</span>
                  <span className="block text-muted-foreground">
                    {t(`projects.sites.kinds.${item.kind}`)}
                  </span>
                </span>
                <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  )
}

export function ProjectsPage() {
  const { t, i18n } = useTranslation()
  // Filters live in the URL (?q=&category=&status=), so a filtered view can be shared.
  const [query, setQuery] = useQueryParam('q')
  const [activeCategory, setActiveCategory] = useEnumParam<ProjectCategory | 'all'>(
    'category',
    ['all', ...categoryIds],
    'all',
  )
  const [activeStatus, setActiveStatus] = useEnumParam<ProjectStatus | 'all'>(
    'status',
    ['all', ...projectStatuses],
    'all',
  )
  const language = i18n.resolvedLanguage
  const lang = isLanguage(language) ? language : 'pt'

  useRevealFilteredResults()
  const projects = useMemo(
    () =>
      projectData.map((data: ProjectData) => {
        const text = t(`projects.items.${data.id}`, { returnObjects: true }) as ProjectText
        const project: Project = {
          ...data,
          ...text,
          images: (data.images ?? []).map((image) => ({
            src: image.src,
            caption: text.images?.[image.id] ?? '',
          })),
        }

        return withReadmeHook(
          project,
          language,
          t(`projects.categories.${data.category}`),
          (index) => t('projects.images.repository', { index }),
        )
      }),
    [language, t],
  )
  const stats = [
    { icon: FolderKanbanIcon, value: projects.length, label: t('projects.stats.items') },
    {
      icon: SiGithub,
      value: projects.filter((project) => project.repository).length,
      label: t('projects.stats.public'),
    },
    {
      icon: LockIcon,
      value: projects.filter((project) => project.status === 'private').length,
      label: t('projects.stats.private'),
    },
  ]

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const statusLabel = t(`projects.statuses.${project.status}`)
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory
      const matchesStatus = activeStatus === 'all' || project.status === activeStatus
      const searchableContent = [
        project.name,
        project.categoryLabel,
        statusLabel,
        project.year,
        project.summary,
        project.problem,
        project.result,
        ...project.stack,
        ...project.highlights,
      ]
        .join(' ')
        .toLowerCase()
      const matchesQuery =
        normalizedQuery.length === 0 || searchableContent.includes(normalizedQuery)

      return matchesCategory && matchesStatus && matchesQuery
    })
  }, [activeCategory, activeStatus, projects, query, t])

  const showSites =
    (activeCategory === 'all' || activeCategory === 'wordpress') &&
    (activeStatus === 'all' || activeStatus === 'private')

  return (
    <div className="flex flex-1 flex-col bg-background">
      <PageHeader
        aside={
          <div className="grid grid-cols-3 gap-3 rounded-lg border bg-card p-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2">
                <IconTile icon={stat.icon} size="sm" />
                <div>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        }
        icon={FileCode2Icon}
        intro={t('projects.intro')}
        meta={t('projects.count', {
          shown: filteredProjects.length,
          total: projects.length,
        })}
        path="about/projects.tsx"
        title={t('projects.title')}
      />

      <FilterBar onQueryChange={setQuery} query={query} searchLabel={t('projects.search')}>
        <FilterGroup
          icon={TagIcon}
          label={t('projects.category')}
          onChange={setActiveCategory}
          options={[
            { id: 'all' as const, label: t('projects.all') },
            ...categoryIds.map((id) => ({ id, label: t(`projects.categories.${id}`) })),
          ]}
          value={activeCategory}
        />
        <FilterGroup
          icon={CircleDotIcon}
          label={t('projects.status')}
          onChange={setActiveStatus}
          options={[
            { id: 'all' as const, label: t('projects.all') },
            ...projectStatuses.map((id) => ({ id, label: t(`projects.statuses.${id}`) })),
          ]}
          value={activeStatus}
        />
      </FilterBar>

      <section className="px-6 py-8 md:px-10 lg:px-12" data-filter-results>
        {/* Remount on filter change so the visible cards replay their entrance. */}
        <PageContainer
          key={`${activeCategory}-${activeStatus}`}
          className="grid gap-4 @5xl/main:grid-cols-2"
        >
          {filteredProjects.map((project, index) => {
            const status = statusStyles[project.status]
            const StatusIcon = status.icon

            return (
              <article
                key={project.id}
                id={project.id}
                className="animate-rise-in card-hover @container flex scroll-mt-40 flex-col rounded-lg border bg-card p-5 text-card-foreground"
                style={stagger(index + 2)}
              >
                <div className="flex items-center justify-between gap-4">
                  <IconTile icon={getProjectIcon(project)} size="lg" />
                  <span
                    className={cn(
                      'inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium',
                      status.className,
                    )}
                  >
                    <StatusIcon className="size-3.5" />
                    {t(`projects.statuses.${project.status}`)}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span>{project.categoryLabel}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="size-3.5" />
                    {project.year}
                  </span>
                </div>
                <h2 className="mt-1 text-2xl font-semibold tracking-normal">{project.name}</h2>

                <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.summary}</p>

                <div className="mt-6 grid gap-4 @lg:grid-cols-2">
                  <section className="rounded-md border bg-background/40 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Code2Icon className="size-4 text-muted-foreground" />
                      {t('projects.context')}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {project.problem}
                    </p>
                  </section>
                  <section className="rounded-md border bg-background/40 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <RocketIcon className="size-4 text-muted-foreground" />
                      {t('projects.result')}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.result}</p>
                  </section>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <SparklesIcon className="size-4 text-muted-foreground" />
                    {t('projects.highlights')}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.highlights.map((highlight) => (
                      <Tag key={highlight}>{highlight}</Tag>
                    ))}
                  </div>
                </div>

                <div className="mt-6 mb-6">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Layers3Icon className="size-4 text-muted-foreground" />
                    Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Tag key={item} icon={getTechIcon(item)} variant="muted">
                        {item}
                      </Tag>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-5">
                  {!project.repository && !project.preview ? (
                    <p className="mr-auto inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <LockIcon className="size-4" />
                      {t('projects.confidential')}
                    </p>
                  ) : null}
                  {project.showsSites ? (
                    <Button asChild size="sm" variant="secondary">
                      <a href="#sites">
                        <GlobeIcon className="size-4" />
                        {t('projects.sites.open', { count: developedSites.length })}
                      </a>
                    </Button>
                  ) : null}
                  {project.preview ? (
                    <Button asChild size="sm" variant="secondary">
                      <a href={project.preview} rel="noreferrer" target="_blank">
                        <ArrowUpRightIcon className="size-4" />
                        {t('projects.preview')}
                      </a>
                    </Button>
                  ) : null}
                  {project.repository ? (
                    <Button asChild size="sm" variant="outline">
                      <a href={project.repository} rel="noreferrer" target="_blank">
                        <SiGithub className="size-4" />
                        {t('projects.repository')}
                      </a>
                    </Button>
                  ) : null}
                  {project.repository && project.readmeBranch ? (
                    <ReadmeDialog
                      branch={project.readmeBranch}
                      projectName={project.name}
                      repository={project.repository}
                    />
                  ) : null}
                  {project.images.length ? <ProjectImagesDialog project={project} /> : null}
                  <CopyButton
                    className="ml-auto"
                    label={t('projects.copyLink')}
                    successMessage={t('projects.linkCopied')}
                    value={`${site.url}${getPagePath('projects', lang)}#${project.id}`}
                  />
                </div>
              </article>
            )
          })}
          {filteredProjects.length === 0 ? (
            <EmptyState
              actionLabel={t('projects.clearFilters')}
              message={t('projects.empty')}
              onAction={() => {
                setQuery('')
                setActiveCategory('all')
                setActiveStatus('all')
              }}
            />
          ) : null}
        </PageContainer>
      </section>

      {showSites ? <DevelopedSitesSection query={query} /> : null}
    </div>
  )
}
