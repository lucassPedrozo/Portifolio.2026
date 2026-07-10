import { useMemo, useState } from 'react'
import {
  BriefcaseBusinessIcon,
  Code2Icon,
  FolderGit2Icon,
  SearchIcon,
} from 'lucide-react'

import { PageContainer } from '@/components/page-container'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type StackLevel = 'Avancado' | 'Intermediario' | 'Exploratorio'

type Stack = {
  name: string
  category: string
  level: StackLevel
  type: string
  years: string
  experience: string
  reason: string
  proof: string
  tags: string[]
}

const stacks: Stack[] = [
  {
    name: 'ObjectScript',
    category: 'ERP e Back-end',
    level: 'Avancado',
    type: 'Linguagem',
    years: '3+ anos',
    experience:
      'Usei Cache ObjectScript e InterSystems IRIS ObjectScript no desenvolvimento e customizacao do ERP Consistem.',
    reason:
      'E a base da minha experiencia profissional em ERP, regras de negocio, rotinas produtivas e manutencao de sistemas corporativos.',
    proof:
      'Atuei em projetos para empresas como Colcci e SETI, criando solucoes personalizadas, corrigindo rotinas e investigando erros em producao.',
    tags: ['erp', 'cache', 'iris'],
  },
  {
    name: 'SQL e MySQL',
    category: 'Banco de dados',
    level: 'Avancado',
    type: 'Dados',
    years: '3+ anos',
    experience:
      'Uso em consultas, otimizacoes, cruzamento de informacoes e apoio a rotinas de ERP.',
    reason:
      'SQL sustenta boa parte da leitura, tratamento e validacao de dados em sistemas corporativos.',
    proof:
      'Implementei e otimizei consultas SQL e MySQL durante customizacoes e manutencoes de sistemas.',
    tags: ['sql', 'mysql', 'dados'],
  },
  {
    name: 'WordPress',
    category: 'Desenvolvimento web',
    level: 'Avancado',
    type: 'CMS',
    years: 'Experiencia profissional',
    experience:
      'Desenvolvo sites institucionais, portais, paginas de vendas e landing pages em WordPress.',
    reason:
      'WordPress permite entregar sites com autonomia editorial, bom ecossistema de plugins e velocidade de publicacao.',
    proof:
      'Atuo com manutencao, migracao, DNS, SSL, plugins, formularios, desempenho, seguranca e atendimento ao cliente.',
    tags: ['cms', 'sites', 'plugins'],
  },
  {
    name: 'Elementor Pro e BeBuilder',
    category: 'Desenvolvimento web',
    level: 'Avancado',
    type: 'Construtores',
    years: 'Experiencia profissional',
    experience:
      'Uso Elementor Pro, BeTheme e BeBuilder para construir e adaptar layouts responsivos.',
    reason:
      'Sao ferramentas importantes para transformar escopo, conteudo e identidade visual em paginas publicadas com agilidade.',
    proof:
      'Criei e ajustei layouts para diferentes dispositivos, com foco em usabilidade, compatibilidade e publicacao.',
    tags: ['elementor', 'betheme', 'responsivo'],
  },
  {
    name: 'PHP',
    category: 'Back-end',
    level: 'Intermediario',
    type: 'Linguagem',
    years: 'Experiencia profissional',
    experience:
      'Uso em contexto WordPress, plugins e recursos personalizados para sites.',
    reason:
      'PHP amplia a capacidade de adaptar WordPress alem da configuracao visual e de plugins prontos.',
    proof:
      'Desenvolvi o plugin publico joinvix-footer e realizo ajustes tecnicos em ambientes WordPress.',
    tags: ['wordpress', 'plugin', 'web'],
  },
  {
    name: 'JavaScript',
    category: 'Front-end',
    level: 'Avancado',
    type: 'Linguagem',
    years: 'Experiencia profissional',
    experience:
      'Uso em desenvolvimento web, interacoes de interface, projetos pessoais e integracoes.',
    reason:
      'JavaScript e a linguagem central para interfaces web e tambem apoia automacoes e consumo de APIs.',
    proof:
      'Esta presente em projetos publicos como passwordApp, Study-of-Physics e em estudos/projetos web.',
    tags: ['web', 'interfaces', 'api'],
  },
  {
    name: 'TypeScript',
    category: 'Front-end',
    level: 'Intermediario',
    type: 'Qualidade',
    years: 'Experiencia pratica',
    experience:
      'Uso em projetos React modernos para tipar componentes, dados e fluxos de interface.',
    reason:
      'Ajuda a reduzir erros, documentar contratos e deixar o codigo mais seguro para manutencao.',
    proof:
      'Este portfolio usa React com TypeScript, Vite e componentes reutilizaveis.',
    tags: ['tipagem', 'react', 'manutencao'],
  },
  {
    name: 'React',
    category: 'Front-end',
    level: 'Intermediario',
    type: 'Biblioteca',
    years: 'Conhecimento pratico',
    experience:
      'Uso para construir interfaces componentizadas, paginas de portfolio e experiencias web responsivas.',
    reason:
      'React combina bem com componentes reutilizaveis, estado local e interfaces que precisam evoluir por partes.',
    proof:
      'Este portfolio foi construido com React, com paginas independentes, busca, filtros, sidebar e tema claro/escuro.',
    tags: ['spa', 'componentes', 'ui'],
  },
  {
    name: 'Node.js',
    category: 'Back-end',
    level: 'Intermediario',
    type: 'Runtime',
    years: 'Conhecimento pratico',
    experience:
      'Tenho conhecimento em Node.js para apoio ao desenvolvimento web, scripts e integracoes.',
    reason:
      'Node.js permite trabalhar com JavaScript tambem fora do navegador, criando APIs e rotinas auxiliares.',
    proof:
      'Faz parte da minha base tecnica declarada junto a JavaScript, React, Laravel e APIs REST.',
    tags: ['api', 'scripts', 'backend'],
  },
  {
    name: 'APIs REST e Postman',
    category: 'Integracoes',
    level: 'Avancado',
    type: 'Integracao',
    years: 'Experiencia profissional',
    experience:
      'Consumo e integro APIs para consulta, tratamento e cruzamento de informacoes.',
    reason:
      'Integracoes conectam sistemas, reduzem operacoes manuais e viabilizam solucoes alinhadas a regras de negocio.',
    proof:
      'Atuei com APIs em ambiente de ERP e uso Postman como ferramenta de apoio tecnico.',
    tags: ['api-rest', 'postman', 'integracao'],
  },
  {
    name: 'Laravel',
    category: 'Back-end',
    level: 'Exploratorio',
    type: 'Framework',
    years: 'Conhecimento',
    experience:
      'Tenho conhecimentos em Laravel como parte do repertorio de desenvolvimento web em PHP.',
    reason:
      'Laravel organiza projetos PHP com rotas, controllers e padroes conhecidos do ecossistema web.',
    proof:
      'Aparece no meu conjunto de conhecimentos tecnicos junto a PHP, WordPress e Node.js.',
    tags: ['php', 'framework', 'web'],
  },
  {
    name: 'C e C++',
    category: 'Fundamentos',
    level: 'Intermediario',
    type: 'Linguagens',
    years: 'Formacao academica',
    experience:
      'Usei durante o bacharelado em Ciencia e Tecnologia em logica, algoritmos, estruturas de dados e orientacao a objetos.',
    reason:
      'A base em C e C++ fortalece raciocinio logico, entendimento de estruturas e resolucao de problemas.',
    proof:
      'A formacao na UFSC envolveu programacao, algoritmos e resolucao de problemas com C e C++.',
    tags: ['algoritmos', 'poo', 'fundamentos'],
  },
  {
    name: 'Git e GitHub',
    category: 'Ferramentas',
    level: 'Avancado',
    type: 'Versionamento',
    years: 'Experiencia profissional',
    experience:
      'Uso para versionar codigo, organizar projetos, acompanhar alteracoes e manter repositorios publicos.',
    reason:
      'Versionamento e essencial para colaboracao, rastreabilidade e manutencao segura de codigo.',
    proof:
      'Meu perfil publico no GitHub reune projetos, estudos, forks e este portfolio.',
    tags: ['git', 'github', 'versionamento'],
  },
  {
    name: 'SolidWorks e DriveWorks',
    category: 'Engenharia',
    level: 'Intermediario',
    type: 'Projetos tecnicos',
    years: 'Experiencia profissional',
    experience:
      'Usei em projetos de pecas metalicas, desenhos tecnicos, preparacao para CNC e automacao de projetos personalizados.',
    reason:
      'Essa experiencia reforca organizacao tecnica, leitura de requisitos e trabalho entre engenharia e producao.',
    proof:
      'Atuei como Projetista na Eletropoll, colaborando com engenharia e producao.',
    tags: ['solidworks', 'driveworks', 'engenharia'],
  },
]

const categories = ['Todas', ...Array.from(new Set(stacks.map((stack) => stack.category)))]
const levels: Array<StackLevel | 'Todos'> = [
  'Todos',
  'Avancado',
  'Intermediario',
  'Exploratorio',
]

export function StacksPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todas')
  const [activeLevel, setActiveLevel] = useState<StackLevel | 'Todos'>('Todos')

  const filteredStacks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return stacks.filter((stack) => {
      const matchesCategory =
        activeCategory === 'Todas' || stack.category === activeCategory
      const matchesLevel = activeLevel === 'Todos' || stack.level === activeLevel
      const searchableContent = [
        stack.name,
        stack.category,
        stack.type,
        stack.level,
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
  }, [activeCategory, activeLevel, query])

  return (
    <main className="flex flex-1 flex-col bg-background">
      <section className="border-b px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground">
              <FolderGit2Icon className="size-4" />
              about/stacks.tsx
            </div>
            <p className="text-sm text-muted-foreground">
              {filteredStacks.length} de {stacks.length} stacks exibidas
            </p>
          </div>
          <div className="space-y-3">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl">
              Stacks, ferramentas e repertorio tecnico
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              Tecnologias organizadas a partir da minha experiencia com ERP,
              WordPress, desenvolvimento web, integracoes, bancos de dados,
              ferramentas tecnicas e formacao academica.
            </p>
          </div>
        </PageContainer>
      </section>

      <section className="sticky top-0 z-10 border-b bg-background/95 px-6 py-5 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-10 md:py-6 lg:px-12">
        <PageContainer className="flex flex-col gap-4">
          <label className="relative block">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Buscar stacks"
              className="h-9 rounded-md border-border bg-muted/30 pl-9"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar stacks"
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
                Nivel
              </span>
              {levels.map((level) => (
                <Button
                  key={level}
                  className="h-7 rounded-md px-2 text-xs"
                  onClick={() => setActiveLevel(level)}
                  size="xs"
                  type="button"
                  variant={activeLevel === level ? 'secondary' : 'ghost'}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredStacks.map((stack) => (
            <article
              key={stack.name}
              className="flex min-h-[420px] flex-col rounded-lg border bg-card p-5 text-card-foreground"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stack.category} / {stack.type}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-normal">
                    {stack.name}
                  </h2>
                </div>
                <span className="rounded-md border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {stack.level}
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
                    Experiencia
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {stack.experience}
                  </p>
                </section>

                <section>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Code2Icon className="size-4 text-muted-foreground" />
                    Justificativa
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
        </PageContainer>
      </section>
    </main>
  )
}
