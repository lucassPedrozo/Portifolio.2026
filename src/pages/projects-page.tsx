import { useMemo, useState } from 'react'
import {
  ArrowUpRightIcon,
  CalendarIcon,
  Code2Icon,
  FolderGit2Icon,
  ImagesIcon,
  Layers3Icon,
  LockIcon,
  RocketIcon,
  SearchIcon,
  SparklesIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { PageContainer } from '@/components/page-container'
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
import { Input } from '@/components/ui/input'
import { stagger } from '@/lib/utils'

type ProjectStatus = 'published' | 'evolving' | 'study' | 'private'
type ProjectCategory = 'portfolio' | 'erp' | 'wordpress' | 'webApp' | 'study'

type ProjectImage = {
  src: string
  caption: string
}

type Project = {
  name: string
  category: ProjectCategory
  status: ProjectStatus
  year: string
  summary: string
  problem: string
  result: string
  stack: string[]
  highlights: string[]
  repository?: string
  preview?: string
  images?: ProjectImage[]
}

const statusIds: ProjectStatus[] = ['published', 'evolving', 'study', 'private']

function ProjectImagesDialog({
  project,
  images,
}: {
  project: Project
  images: ProjectImage[]
}) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" type="button" variant="secondary">
          <ImagesIcon className="size-4" />
          {t('projects.images.open')}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{project.name}</DialogTitle>
          <DialogDescription>
            {t('projects.images.description')}
          </DialogDescription>
        </DialogHeader>

        <Carousel className="mt-1" opts={{ loop: true }}>
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={image.src}>
                <figure className="overflow-hidden rounded-md border bg-muted">
                  <div className="relative aspect-video bg-muted">
                    <img
                      alt={`${project.name}: ${image.caption}`}
                      className="absolute inset-0 size-full object-contain"
                      decoding="async"
                      loading="lazy"
                      src={image.src}
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 border-t bg-card px-4 py-3 text-sm">
                    <span className="font-medium">{image.caption}</span>
                    <span className="text-muted-foreground">
                      {index + 1}/{images.length}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </DialogContent>
    </Dialog>
  )
}

export function ProjectsPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all')
  const [activeStatus, setActiveStatus] = useState<ProjectStatus | 'all'>('all')
  const projects = t('projects.items', { returnObjects: true }) as Project[]
  const categoryIds = Array.from(
    new Set(projects.map((project) => project.category)),
  )

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const categoryLabel = t(`projects.categories.${project.category}`)
      const statusLabel = t(`projects.statuses.${project.status}`)
      const matchesCategory =
        activeCategory === 'all' || project.category === activeCategory
      const matchesStatus = activeStatus === 'all' || project.status === activeStatus
      const searchableContent = [
        project.name,
        categoryLabel,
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
        normalizedQuery.length === 0 ||
        searchableContent.includes(normalizedQuery)

      return matchesCategory && matchesStatus && matchesQuery
    })
  }, [activeCategory, activeStatus, projects, query, t])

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
              about/projects.tsx
            </div>
            <p className="text-sm text-muted-foreground">
              {t('projects.count', {
                shown: filteredProjects.length,
                total: projects.length,
              })}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
            <div className="space-y-3">
              <h1
                className="animate-rise-in max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl"
                style={stagger(1)}
              >
                {t('projects.title')}
              </h1>
              <p
                className="animate-rise-in max-w-3xl text-lg leading-8 text-muted-foreground"
                style={stagger(2)}
              >
                {t('projects.intro')}
              </p>
            </div>

            <div
              className="animate-rise-in grid grid-cols-3 gap-3 rounded-md border bg-card p-4"
              style={stagger(3)}
            >
              <div>
                <p className="text-2xl font-semibold">{projects.length}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('projects.stats.items')}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold">
                  {projects.filter((project) => project.repository).length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('projects.stats.public')}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold">
                  {projects.filter((project) => project.status === 'private').length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('projects.stats.private')}
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="sticky top-0 z-10 border-b bg-background/95 px-6 py-5 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-10 md:py-6 lg:px-12">
        <PageContainer className="flex flex-col gap-4">
          <label className="relative block">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label={t('projects.search')}
              className="h-9 rounded-md border-border bg-muted/30 pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('projects.search')}
              value={query}
            />
          </label>

          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium uppercase text-muted-foreground">
                {t('projects.category')}
              </span>
              {(['all', ...categoryIds] as Array<ProjectCategory | 'all'>).map(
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
                      ? t('projects.all')
                      : t(`projects.categories.${category}`)}
                  </Button>
                ),
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium uppercase text-muted-foreground">
                {t('projects.status')}
              </span>
              {(['all', ...statusIds] as Array<ProjectStatus | 'all'>).map(
                (status) => (
                  <Button
                    key={status}
                    className="h-7 rounded-md px-2 text-xs"
                    onClick={() => setActiveStatus(status)}
                    size="xs"
                    type="button"
                    variant={activeStatus === status ? 'secondary' : 'ghost'}
                  >
                    {status === 'all'
                      ? t('projects.all')
                      : t(`projects.statuses.${status}`)}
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
          key={`${activeCategory}-${activeStatus}`}
          className="grid gap-4 lg:grid-cols-2"
        >
          {filteredProjects.map((project, index) => (
            <article
              key={project.name}
              className="animate-rise-in card-hover flex min-h-[500px] flex-col rounded-md border bg-card p-5 text-card-foreground"
              style={stagger(index + 2)}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers3Icon className="size-4" />
                      {t(`projects.categories.${project.category}`)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="size-4" />
                      {project.year}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-normal">
                    {project.name}
                  </h2>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {project.status === 'private' ? <LockIcon className="size-3" /> : null}
                  {t(`projects.statuses.${project.status}`)}
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                {project.summary}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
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
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.result}
                  </p>
                </section>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <SparklesIcon className="size-4 text-muted-foreground" />
                  {t('projects.highlights')}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-md border px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-5">
                {project.images?.length ? (
                  <ProjectImagesDialog images={project.images} project={project} />
                ) : null}
                {!project.repository && !project.preview ? (
                  <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <LockIcon className="size-4" />
                    {t('projects.confidential')}
                  </p>
                ) : null}
                {project.repository ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={project.repository} rel="noreferrer" target="_blank">
                      <FolderGit2Icon className="size-4" />
                      {t('projects.repository')}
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
              </div>
            </article>
          ))}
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
    </div>
  )
}
