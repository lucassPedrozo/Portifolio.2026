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
  InfoIcon,
  Layers3Icon,
  LayoutTemplateIcon,
  LockIcon,
  RocketIcon,
  SparklesIcon,
  TagIcon,
  WrenchIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SiGithub, SiWordpress } from 'react-icons/si'
import readmes from 'virtual:github-readmes'
import repositories from 'virtual:github-repositories'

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
  type CarouselApi,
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
import { developedSites, getSitesByPlatform, getSiteUrl, type SitePlatform } from '@/content/sites'
import { formatDate } from '@/lib/dates'
import { getGitHubRepositoryInfo, getRawRepositoryAssetUrl } from '@/lib/project-readme'
import { useEnumParam, useQueryParam, useRevealFilteredResults } from '@/lib/router'
import { getPagePath, isLanguage, type Language } from '@/lib/routes'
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
  ai: SparklesIcon,
  internalTool: WrenchIcon,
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

const lastPushByRepository = new Map(
  repositories.map((repository) => [repository.url.toLowerCase(), repository.pushedAt]),
)

// WordPress work and AI products are best represented by their category icon; other
// projects use their main tech.
function getProjectIcon(project: Project) {
  if (project.category === 'wordpress' || project.category === 'ai') {
    return categoryIcons[project.category]
  }

  return getTechIcon(project.stack[0]) ?? categoryIcons[project.category] ?? FolderGit2Icon
}

// Adds the images listed in the "Hook para portfolio" section of the repository README
// (read at build time). The card text always comes from the locale files, which are
// edited for the portfolio in both languages; the hook only contributes screenshots.
// README captions are written in Portuguese, so other languages get a numbered label.
function withReadmeHook(
  project: Project,
  lang: Language,
  categoryLabel: string,
  repositoryImageLabel: (index: number) => string,
): ProjectView {
  const readme = project.repository ? readmes[project.repository] : undefined
  const repository = getGitHubRepositoryInfo(project.repository)
  const hook = readme?.hook
  const repositoryImages =
    hook && repository && readme
      ? hook.images.map((image, index) => ({
          src: getRawRepositoryAssetUrl(repository, image.path, readme.branch),
          caption: lang === 'pt' && image.caption ? image.caption : repositoryImageLabel(index + 1),
        }))
      : []

  return {
    ...project,
    categoryLabel,
    images: [...project.images, ...repositoryImages],
    readmeBranch: readme?.branch,
  }
}

// Public repositories show their last push; confidential case studies show their period.
function ProjectDate({ project, lang }: { project: Project; lang: Language }) {
  const { t } = useTranslation()
  const pushedAt = project.repository && lastPushByRepository.get(project.repository.toLowerCase())
  const date = pushedAt ? formatDate(pushedAt, lang, 'long') : null

  return (
    <span
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
      title={date ? t('projects.updated') : undefined}
    >
      <CalendarIcon className="size-3.5" />
      {date ? (
        <time dateTime={pushedAt || undefined}>{t('projects.updatedOn', { date })}</time>
      ) : (
        project.year
      )}
    </span>
  )
}

// Full-page captures (desktop width, taller than the frame) would shrink to an unreadable
// strip with object-contain, so they fill the width and scroll inside the frame instead.
// Phone screenshots stay centered: even at retina resolution they are under 1280px wide.
function isFullPageCapture(image: HTMLImageElement) {
  return image.naturalWidth >= 1280 && image.naturalHeight / image.naturalWidth > 0.75
}

function ProjectImageFrame({ image, alt }: { image: ProjectImage; alt: string }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading')
  const [scrollable, setScrollable] = useState(false)

  if (status === 'failed') {
    return (
      <div className="grid aspect-video place-items-center bg-muted p-6 text-center text-sm text-muted-foreground">
        <span className="flex flex-col items-center gap-2">
          <ImagesIcon className="size-8" />
          {t('projects.images.unavailable')}
        </span>
      </div>
    )
  }

  return (
    <div className="relative aspect-video bg-muted">
      {status === 'loading' ? (
        <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-muted" />
      ) : null}
      <div
        className={cn(
          'absolute inset-0',
          scrollable &&
            'overflow-y-auto overscroll-contain focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset',
        )}
        tabIndex={scrollable ? 0 : undefined}
      >
        {/* Eager: the dialog opens on demand, and lazy images in off-screen slides only
            start loading once they slide in, which leaves an empty frame. */}
        <img
          alt={alt}
          className={cn(
            'transition-opacity duration-300',
            scrollable ? 'block h-auto w-full' : 'size-full object-contain',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
          )}
          decoding="async"
          onError={() => setStatus('failed')}
          onLoad={(event) => {
            setScrollable(isFullPageCapture(event.currentTarget))
            setStatus('loaded')
          }}
          src={image.src}
        />
      </div>
      {scrollable ? (
        <span className="pointer-events-none absolute top-2 right-2 rounded-full border bg-background/85 px-2 py-0.5 text-xs text-muted-foreground backdrop-blur">
          {t('projects.images.scroll')}
        </span>
      ) : null}
    </div>
  )
}

function ProjectImagesDialog({ project }: { project: ProjectView }) {
  const { t } = useTranslation()
  const [api, setApi] = useState<CarouselApi>()
  const hasSeveral = project.images.length > 1

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" type="button" variant="outline">
          <ImagesIcon className="size-4" />
          {t('projects.images.open')}
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
        closeLabel={t('common.close')}
        // The dialog opens with a zoom animation; slides measured mid-animation are 5% too
        // narrow and show a sliver of the next image, so measure again once it settles.
        onAnimationEnd={() => api?.reInit()}
      >
        <DialogHeader>
          <DialogTitle>{project.name}</DialogTitle>
          <DialogDescription>{t('projects.images.description')}</DialogDescription>
        </DialogHeader>

        {/* min-w-0: as a grid item the carousel would otherwise grow to the intrinsic width
            of a large screenshot and overflow the dialog. */}
        <Carousel className="mt-1 min-w-0" opts={{ loop: hasSeveral }} setApi={setApi}>
          <CarouselContent>
            {project.images.map((image, index) => (
              <CarouselItem key={image.src}>
                <figure className="overflow-hidden rounded-md border bg-muted">
                  <ProjectImageFrame alt={`${project.name}: ${image.caption}`} image={image} />
                  <figcaption className="flex items-start justify-between gap-4 border-t bg-card px-4 py-3 text-sm">
                    <span className="leading-6 font-medium">{image.caption}</span>
                    <span className="shrink-0 leading-6 text-muted-foreground tabular-nums">
                      {index + 1}/{project.images.length}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          {hasSeveral ? (
            <>
              <CarouselPrevious label={t('common.previous')} />
              <CarouselNext label={t('common.next')} />
            </>
          ) : null}
        </Carousel>
      </DialogContent>
    </Dialog>
  )
}

const platformIcons: Record<SitePlatform, IconComponent> = {
  wordpress: SiWordpress,
  spa: AppWindowIcon,
}

function DevelopedSitesSection({ query, platform }: { query: string; platform?: SitePlatform }) {
  const { t } = useTranslation()
  const normalizedQuery = query.trim().toLowerCase()
  const sites = developedSites.filter(
    (item) =>
      (!platform || item.platform === platform) &&
      (normalizedQuery.length === 0 ||
        [
          item.domain,
          t(`projects.sites.kinds.${item.kind}`),
          t(`projects.sites.platforms.${item.platform}`),
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)),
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
        <p className="flex max-w-3xl items-start gap-2.5 rounded-lg border border-brand/25 bg-brand/5 p-4 text-sm leading-6 text-muted-foreground">
          <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-ink" />
          {t('projects.sites.notice')}
        </p>

        {getSitesByPlatform(sites).map((group) => {
          const PlatformIcon = platformIcons[group.platform]

          return (
            <section key={group.platform} aria-labelledby={`sites-${group.platform}`}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold" id={`sites-${group.platform}`}>
                  {t(`projects.sites.platforms.${group.platform}`)}
                </h3>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {t('projects.sites.count', { count: group.sites.length })}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {t(`projects.sites.platformDescriptions.${group.platform}`)}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-3 @2xl/main:grid-cols-2 @5xl/main:grid-cols-3">
                {group.sites.map((item) => (
                  <li key={item.domain} className="min-w-0">
                    <a
                      className="card-hover flex items-center gap-3 rounded-lg border bg-card p-3 text-sm hover:bg-muted/40"
                      href={getSiteUrl(item)}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <IconTile icon={PlatformIcon} />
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
            </section>
          )
        })}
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

        return withReadmeHook(project, lang, t(`projects.categories.${data.category}`), (index) =>
          t('projects.images.repository', { index }),
        )
      }),
    [lang, t],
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
                <div className="mt-4 text-sm text-muted-foreground">{project.categoryLabel}</div>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-2xl font-semibold tracking-normal">{project.name}</h2>
                  <ProjectDate lang={lang} project={project} />
                </div>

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

      {showSites ? (
        <DevelopedSitesSection
          platform={activeCategory === 'wordpress' ? 'wordpress' : undefined}
          query={query}
        />
      ) : null}
    </div>
  )
}
