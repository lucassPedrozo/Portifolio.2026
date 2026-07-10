import { useMemo, useState } from 'react'
import {
  ArrowUpRightIcon,
  CalendarIcon,
  Code2Icon,
  FolderGit2Icon,
  Layers3Icon,
  LockIcon,
  RocketIcon,
  SearchIcon,
  SparklesIcon,
} from 'lucide-react'

import { PageContainer } from '@/components/page-container'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type ProjectStatus = 'Publicado' | 'Em evolucao' | 'Estudo' | 'Privado'

type Project = {
  name: string
  category: string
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

const projects: Project[] = [
  {
    name: 'Portifolio.2026',
    category: 'Portfolio',
    status: 'Em evolucao',
    year: '2026',
    summary:
      'Portfolio pessoal em formato de repositorio, criado para apresentar perfil, stacks, projetos e contatos de forma tecnica.',
    problem:
      'Organizar minha apresentacao profissional com mais coerencia entre experiencia em software, WordPress, ERP e projetos publicos.',
    result:
      'Aplicacao React com paginas independentes, sidebar de repositorios, busca, filtros, tema claro/escuro e conteudo alinhado ao curriculo.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    highlights: ['Layout de repositorio', 'Tema claro/escuro', 'Componentes reutilizaveis'],
    repository: '#',
  },
  {
    name: 'joinvix-footer',
    category: 'WordPress',
    status: 'Publicado',
    year: '2026',
    summary:
      'Plugin WordPress publico para adicionar um footer irremovivel em sites.',
    problem:
      'Criar um recurso simples e controlado para padronizar uma area de footer em sites WordPress.',
    result:
      'Plugin PHP publicado no GitHub e conectado a minha experiencia com WordPress, plugins e manutencao de sites.',
    stack: ['PHP', 'WordPress'],
    highlights: ['Plugin WordPress', 'PHP', 'Customizacao'],
    repository: 'https://github.com/lucassPedrozo/joinvix-footer',
  },
  {
    name: 'landingPage',
    category: 'Website',
    status: 'Publicado',
    year: '2025',
    summary:
      'Landing page publica usada como portfolio anterior e exercicio de publicacao web.',
    problem:
      'Criar uma presenca online direta para apresentar informacoes profissionais e testar estrutura de pagina.',
    result:
      'Pagina publicada no GitHub Pages com base em HTML, CSS e recursos de interface.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: ['GitHub Pages', 'Responsividade', 'Portfolio'],
    repository: 'https://github.com/lucassPedrozo/landingPage',
    preview: 'https://lucasspedrozo.github.io/landingPage/',
  },
  {
    name: 'passwordApp',
    category: 'Aplicacao web',
    status: 'Publicado',
    year: '2024',
    summary:
      'Aplicacao publica em JavaScript voltada a estudo e pratica de interfaces web.',
    problem:
      'Praticar logica de interface, manipulacao de estado e organizacao de uma pequena ferramenta web.',
    result:
      'Projeto publicado no GitHub, reforcando fundamentos de JavaScript, HTML e CSS.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    highlights: ['JavaScript', 'Interface web', 'Projeto publico'],
    repository: 'https://github.com/lucassPedrozo/passwordApp',
  },
  {
    name: 'Calculator',
    category: 'Aplicacao web',
    status: 'Publicado',
    year: '2025',
    summary:
      'Calculadora desenvolvida com JavaScript, HTML e CSS para pratica de logica e interface.',
    problem:
      'Exercitar eventos, operacoes matematicas e composicao visual em um projeto pequeno e objetivo.',
    result:
      'Projeto publico que demonstra fundamentos de programacao front-end.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    highlights: ['Eventos', 'Logica', 'UI'],
    repository: 'https://github.com/lucassPedrozo/Calculator',
  },
  {
    name: 'Study-of-Physics',
    category: 'Estudo',
    status: 'Estudo',
    year: '2024',
    summary:
      'Experimento com JavaScript, HTML e CSS para estudar geracao de objetos e fisica em ambiente web.',
    problem:
      'Explorar logica visual, movimento e comportamento de objetos usando tecnologias web.',
    result:
      'Repositorio publico de estudo que conecta programacao, experimentacao visual e resolucao de problemas.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    highlights: ['Fisica', 'Objetos', 'Canvas/web'],
    repository: 'https://github.com/lucassPedrozo/Study-of-Physics',
  },
  {
    name: 'Projetos profissionais e estudos privados',
    category: 'Privado',
    status: 'Privado',
    year: '2022 - Atual',
    summary:
      'Trabalhos de ERP, WordPress, integracoes, projetos em desenvolvimento e estudos tecnicos mantidos em repositorios privados.',
    problem:
      'Muitos projetos envolvem clientes, regras de negocio, ambientes internos, dados operacionais ou estudos ainda em evolucao.',
    result:
      'A experiencia aparece no curriculo e nas stacks, enquanto os repositorios publicos ficam reservados a projetos abertos e demonstraveis.',
    stack: ['ObjectScript', 'InterSystems IRIS', 'WordPress', 'SQL', 'APIs REST'],
    highlights: ['ERP Consistem', 'Sites WordPress', 'Integracoes', 'Suporte tecnico'],
  },
]

const categories = ['Todos', ...Array.from(new Set(projects.map((project) => project.category)))]
const statuses: Array<ProjectStatus | 'Todos'> = [
  'Todos',
  'Publicado',
  'Em evolucao',
  'Estudo',
  'Privado',
]

export function ProjectsPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [activeStatus, setActiveStatus] = useState<ProjectStatus | 'Todos'>('Todos')

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'Todos' || project.category === activeCategory
      const matchesStatus = activeStatus === 'Todos' || project.status === activeStatus
      const searchableContent = [
        project.name,
        project.category,
        project.status,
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
  }, [activeCategory, activeStatus, query])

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
              {filteredProjects.length} de {projects.length} projetos exibidos
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
            <div className="space-y-3">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl">
                Projetos e repositorios publicos
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
                Projetos publicos conectados ao meu repertorio em WordPress,
                desenvolvimento web, JavaScript e portfolio. Trabalhos
                profissionais, estudos internos e projetos em desenvolvimento
                ficam em repositorios privados.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-md border bg-card p-4">
              <div>
                <p className="text-2xl font-semibold">{projects.length}</p>
                <p className="mt-1 text-xs text-muted-foreground">Itens</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">
                  {projects.filter((project) => project.repository).length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Publicos</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">
                  {projects.filter((project) => project.status === 'Privado').length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Privados</p>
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
              aria-label="Buscar projetos"
              className="h-9 rounded-md border-border bg-muted/30 pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar projetos"
              value={query}
            />
          </label>

          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium uppercase text-muted-foreground">
                Categoria
              </span>
              {categories.map((category) => (
                <Button
                  key={category}
                  className="h-7 rounded-md px-2 text-xs"
                  onClick={() => setActiveCategory(category)}
                  size="xs"
                  type="button"
                  variant={activeCategory === category ? 'secondary' : 'ghost'}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium uppercase text-muted-foreground">
                Status
              </span>
              {statuses.map((status) => (
                <Button
                  key={status}
                  className="h-7 rounded-md px-2 text-xs"
                  onClick={() => setActiveStatus(status)}
                  size="xs"
                  type="button"
                  variant={activeStatus === status ? 'secondary' : 'ghost'}
                >
                  {status}
                </Button>
              ))}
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
                      {project.category}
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
                  {project.status === 'Privado' ? <LockIcon className="size-3" /> : null}
                  {project.status}
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                {project.summary}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <section className="rounded-md border bg-background/40 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Code2Icon className="size-4 text-muted-foreground" />
                    Contexto
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.problem}
                  </p>
                </section>
                <section className="rounded-md border bg-background/40 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <RocketIcon className="size-4 text-muted-foreground" />
                    Resultado
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.result}
                  </p>
                </section>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <SparklesIcon className="size-4 text-muted-foreground" />
                  Destaques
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

              <div className="mt-auto flex flex-wrap gap-2 border-t pt-5">
                {project.repository ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={project.repository} rel="noreferrer" target="_blank">
                      <FolderGit2Icon className="size-4" />
                      Repositorio
                    </a>
                  </Button>
                ) : null}
                {project.preview ? (
                  <Button asChild size="sm" variant="secondary">
                    <a href={project.preview} rel="noreferrer" target="_blank">
                      <ArrowUpRightIcon className="size-4" />
                      Preview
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
