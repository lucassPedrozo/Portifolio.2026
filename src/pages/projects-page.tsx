import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRightIcon,
  CalendarIcon,
  Code2Icon,
  FileTextIcon,
  FolderGit2Icon,
  ImagesIcon,
  Layers3Icon,
  Loader2Icon,
  RocketIcon,
  SearchIcon,
  SparklesIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PageContainer } from '@/components/page-container'
import { TechIconGroup } from '@/components/tech-icon'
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
import {
  fetchGitHubReadme,
  getGitHubRepositoryInfo,
  getRawRepositoryAssetUrl,
  parseProjectReadmeHook,
  type ProjectReadmeHook,
} from '@/lib/project-readme'

type ProjectStatus = 'published' | 'evolving' | 'study' | 'private'
type ProjectCategory =
  | 'portfolio'
  | 'wordpress'
  | 'website'
  | 'webApp'
  | 'study'
  | 'private'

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
}

type ProjectReadmeState = {
  branch?: string
  hook?: ProjectReadmeHook
  markdown?: string
  status: 'idle' | 'loading' | 'success' | 'error'
}

type ProjectViewModel = Project & {
  branch?: string
  displayCategory: string
  hookImages: string[]
  readmeMarkdown?: string
  readmeStatus: ProjectReadmeState['status']
}

const statusIds: ProjectStatus[] = ['published', 'evolving', 'study', 'private']
const publicStatusIds = statusIds.filter((status) => status !== 'private')
const placeholderImages = ['overview', 'detail', 'mobile']

function ProjectImage({
  alt,
  label,
  src,
}: {
  alt: string
  label: string
  src: string
}) {
  const { t } = useTranslation()
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div className="grid aspect-video place-items-center bg-[linear-gradient(135deg,var(--muted)_0%,var(--background)_45%,var(--muted)_100%)]">
        <div className="flex max-w-sm flex-col items-center gap-2 px-6 text-center text-muted-foreground">
          <ImagesIcon className="size-10" />
          <span className="text-sm font-medium">
            {t('projects.images.unavailable')}
          </span>
          <span className="break-all text-xs">{label}</span>
        </div>
      </div>
    )
  }

  return (
    <img
      alt={alt}
      className="aspect-video w-full object-cover"
      onError={() => setHasError(true)}
      src={src}
    />
  )
}

function ProjectImagesDialog({ project }: { project: ProjectViewModel }) {
  const { t } = useTranslation()
  const repository = getGitHubRepositoryInfo(project.repository)
  const projectImages =
    repository && project.branch
      ? project.hookImages.map((image) =>
          getRawRepositoryAssetUrl(repository, image, project.branch),
        )
      : []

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
            {projectImages.length > 0
              ? projectImages.map((imageUrl, index) => (
                  <CarouselItem key={imageUrl}>
                    <figure className="overflow-hidden rounded-md border bg-muted">
                      <ProjectImage
                        alt={`${project.name} ${index + 1}`}
                        label={project.hookImages[index]}
                        src={imageUrl}
                      />
                      <figcaption className="flex items-center justify-between gap-3 border-t bg-card px-4 py-3 text-sm">
                        <span className="truncate font-medium">
                          {project.hookImages[index]}
                        </span>
                        <span className="text-muted-foreground">
                          {index + 1}/{projectImages.length}
                        </span>
                      </figcaption>
                    </figure>
                  </CarouselItem>
                ))
              : placeholderImages.map((imageId, index) => (
                  <CarouselItem key={`${project.name}-${imageId}`}>
                    <figure className="overflow-hidden rounded-md border bg-muted">
                      <div className="grid aspect-video place-items-center bg-[linear-gradient(135deg,var(--muted)_0%,var(--background)_45%,var(--muted)_100%)]">
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <ImagesIcon className="size-10" />
                          <span className="text-sm font-medium">
                            {t('projects.images.placeholder', {
                              index: index + 1,
                            })}
                          </span>
                        </div>
                      </div>
                      <figcaption className="flex items-center justify-between gap-3 border-t bg-card px-4 py-3 text-sm">
                        <span className="font-medium">
                          {t(`projects.images.slides.${imageId}`)}
                        </span>
                        <span className="text-muted-foreground">
                          {index + 1}/{placeholderImages.length}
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

function ProjectReadmeDialog({ project }: { project: ProjectViewModel }) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" type="button" variant="outline">
          {project.readmeStatus === 'loading' ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            <FileTextIcon className="size-4" />
          )}
          {t('projects.readme.open')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[82vh] overflow-hidden sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{project.name}/README.md</DialogTitle>
          <DialogDescription>{t('projects.readme.description')}</DialogDescription>
        </DialogHeader>

        {project.readmeMarkdown ? (
          <pre className="max-h-[60vh] overflow-auto rounded-md border bg-muted/30 p-4 text-sm leading-6 whitespace-pre-wrap text-muted-foreground">
            {project.readmeMarkdown}
          </pre>
        ) : (
          <div className="grid min-h-40 place-items-center rounded-md border bg-muted/30 text-sm text-muted-foreground">
            {project.readmeStatus === 'loading'
              ? t('projects.readme.loading')
              : t('projects.readme.unavailable')}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

function mergeProjectWithReadme(
  project: Project,
  readme: ProjectReadmeState | undefined,
  displayCategory: string,
): ProjectViewModel {
  const hook = readme?.hook

  return {
    ...project,
    branch: readme?.branch,
    displayCategory: hook?.category ?? displayCategory,
    hookImages: hook?.images ?? [],
    readmeMarkdown: readme?.markdown,
    readmeStatus: readme?.status ?? 'idle',
    summary: hook?.summary ?? project.summary,
    problem: hook?.context ?? project.problem,
    result: hook?.result ?? project.result,
    highlights: hook?.highlights.length ? hook.highlights : project.highlights,
    stack: hook?.stacks.length ? hook.stacks : project.stack,
  }
}

export function ProjectsPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all')
  const [activeStatus, setActiveStatus] = useState<ProjectStatus | 'all'>('all')
  const [readmes, setReadmes] = useState<Record<string, ProjectReadmeState>>({})
  const requestedReadmesRef = useRef(new Set<string>())
  const projects = useMemo(
    () => t('projects.items', { returnObjects: true }) as Project[],
    [t],
  )
  const publicProjects = useMemo(
    () =>
      projects.filter(
        (project) => project.status !== 'private' && project.category !== 'private',
      ),
    [projects],
  )
  const publicProjectKeys = useMemo(
    () => publicProjects.map((project) => project.repository ?? project.name),
    [publicProjects],
  )
  const categoryIds = Array.from(
    new Set(publicProjects.map((project) => project.category)),
  )
  const visibleProjects = useMemo(
    () =>
      publicProjects.map((project) =>
        mergeProjectWithReadme(
          project,
          readmes[project.repository ?? project.name],
          t(`projects.categories.${project.category}`),
        ),
      ),
    [publicProjects, readmes, t],
  )

  useEffect(() => {
    const projectsToFetch = publicProjects.filter((project) => {
      const key = project.repository ?? project.name

      return project.repository && !requestedReadmesRef.current.has(key)
    })

    if (projectsToFetch.length === 0) {
      return
    }

    setReadmes((currentReadmes) => {
      const nextReadmes = { ...currentReadmes }

      for (const project of projectsToFetch) {
        const key = project.repository ?? project.name

        requestedReadmesRef.current.add(key)
        nextReadmes[key] = { status: 'loading' }
      }

      return nextReadmes
    })

    for (const project of projectsToFetch) {
      const repository = getGitHubRepositoryInfo(project.repository)
      const key = project.repository ?? project.name

      if (!repository) {
        setReadmes((currentReadmes) => ({
          ...currentReadmes,
          [key]: { status: 'error' },
        }))
        continue
      }

      fetchGitHubReadme(repository)
        .then(({ branch, markdown }) => {
          setReadmes((currentReadmes) => ({
            ...currentReadmes,
            [key]: {
              branch,
              hook: parseProjectReadmeHook(markdown) ?? undefined,
              markdown,
              status: 'success',
            },
          }))
        })
        .catch(() => {
          setReadmes((currentReadmes) => ({
            ...currentReadmes,
            [key]: { status: 'error' },
          }))
        })
    }
  }, [publicProjectKeys, publicProjects])

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return visibleProjects.filter((project) => {
      const statusLabel = t(`projects.statuses.${project.status}`)
      const matchesCategory =
        activeCategory === 'all' || project.category === activeCategory
      const matchesStatus = activeStatus === 'all' || project.status === activeStatus
      const searchableContent = [
        project.name,
        project.displayCategory,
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
  }, [activeCategory, activeStatus, query, t, visibleProjects])

  return (
    <main className="flex flex-1 flex-col bg-background">
      <section className="border-b px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground">
              <FolderGit2Icon className="size-4" />
              about/projects.tsx
            </div>
            <p className="text-sm text-muted-foreground">
              {t('projects.count', {
                shown: filteredProjects.length,
                total: publicProjects.length,
              })}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
            <div className="space-y-3">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl">
                {t('projects.title')}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
                {t('projects.intro')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-md border bg-card p-4">
              <div>
                <p className="text-2xl font-semibold">{publicProjects.length}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('projects.stats.items')}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold">
                  {publicProjects.filter((project) => project.repository).length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('projects.stats.public')}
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
              {(['all', ...publicStatusIds] as Array<ProjectStatus | 'all'>).map(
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
        <PageContainer className="grid gap-4 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.name}
              className="flex min-h-[500px] flex-col rounded-md border bg-card p-5 text-card-foreground"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers3Icon className="size-4" />
                      {project.displayCategory}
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

              <div className="mt-6 mb-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    <TechIconGroup label={item} />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-2 border-t pt-6">
                <ProjectImagesDialog project={project} />
                <ProjectReadmeDialog project={project} />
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
        </PageContainer>
      </section>
    </main>
  )
}
