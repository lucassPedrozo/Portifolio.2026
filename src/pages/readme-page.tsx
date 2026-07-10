import {
  BriefcaseBusinessIcon,
  FolderGit2Icon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
} from 'lucide-react'

import { PageContainer } from '@/components/page-container'

const highlights = [
  'Desenvolvedor de Software com experiencia em ERP, WordPress, integracoes e desenvolvimento web.',
  'Atuacao com ObjectScript, InterSystems IRIS, SQL, MySQL, JavaScript, PHP, React e Node.js.',
  'Perfil analitico, organizado e orientado a resolver problemas tecnicos junto ao cliente.',
]

const experiences = [
  {
    company: 'Joinvix',
    period: 'Abril de 2025 - Atual',
    role: 'Desenvolvedor WordPress',
    description:
      'Desenvolvimento de sites institucionais, portais, paginas de vendas e landing pages com WordPress, Elementor Pro, BeTheme e BeBuilder. Atuo tambem com manutencao, migracao, DNS, SSL, plugins, formularios, performance, seguranca e atendimento tecnico direto aos clientes.',
  },
  {
    company: 'WDi Digital',
    period: 'Fevereiro de 2022 - Abril de 2025',
    role: 'Desenvolvedor de Software',
    description:
      'Customizacao do ERP Consistem com Cache ObjectScript e InterSystems IRIS ObjectScript, incluindo levantamento de requisitos, regras de negocio, SQL, MySQL, manutencao de rotinas, investigacao de erros em producao e integracoes por APIs.',
  },
  {
    company: 'Eletropoll - Unidade de Bandejamentos',
    period: 'Julho de 2020 - Outubro de 2021',
    role: 'Projetista',
    description:
      'Desenvolvimento de projetos de pecas metalicas em SolidWorks, preparacao para CNC e dobradeiras, revisao de desenhos tecnicos e automacao de projetos personalizados com DriveWorks.',
  },
  {
    company: 'Eletropoll - Unidade de Paineis',
    period: 'Fevereiro de 2019 - Maio de 2020',
    role: 'Jovem Aprendiz - Engenharia e PPCP',
    description:
      'Apoio ao controle de materiais, ordens de producao, organizacao de documentos e acompanhamento de demandas entre engenharia, planejamento e producao.',
  },
]

const skills = [
  'ObjectScript',
  'InterSystems IRIS',
  'SQL',
  'MySQL',
  'JavaScript',
  'TypeScript',
  'PHP',
  'WordPress',
  'React',
  'Node.js',
  'Git',
  'APIs REST',
]

export function ReadmePage() {
  return (
    <main className="flex flex-1 flex-col bg-background">
      <section className="border-b px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="flex flex-col gap-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground">
                  <FolderGit2Icon className="size-4" />
                  about/README.md
                </div>
                <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl">
                  Lucas Pedrozo Soares
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
                  Desenvolvedor de Software com experiencia em WordPress, ERP,
                  integracoes, desenvolvimento web e suporte tecnico.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-md border px-3 py-2">
                <MapPinIcon className="size-4" />
                Joinville, SC
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border px-3 py-2">
                <BriefcaseBusinessIcon className="size-4" />
                Software | WordPress | ERP
              </span>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {highlights.map((item) => (
              <p
                key={item}
                className="rounded-lg border bg-card p-4 text-sm leading-6 text-card-foreground"
              >
                {item}
              </p>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-8">
            <section className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sobre mim
                </p>
                <h2 className="text-2xl font-semibold tracking-normal">
                  Perfil profissional
                </h2>
              </div>
              <div className="rounded-lg border bg-card p-5 text-card-foreground">
                <p className="leading-7 text-muted-foreground">
                  Atuo no levantamento e analise de requisitos, desenvolvimento
                  de solucoes personalizadas, integracoes por APIs, manutencao
                  de sistemas, publicacao de sites e atendimento direto ao
                  cliente. Busco construir solucoes eficientes, escalaveis e
                  alinhadas as necessidades de cada projeto.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Experiencia
                </p>
                <h2 className="text-2xl font-semibold tracking-normal">
                  Historico profissional
                </h2>
              </div>
              <div className="space-y-3">
                {experiences.map((experience) => (
                  <article
                    key={`${experience.company}-${experience.role}`}
                    className="rounded-lg border bg-card p-5"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-semibold">{experience.role}</h3>
                        <p className="text-sm text-muted-foreground">
                          {experience.company}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {experience.period}
                      </p>
                    </div>
                    <p className="mt-4 leading-7 text-muted-foreground">
                      {experience.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

          </div>

          <aside className="space-y-6">
            <section className="rounded-lg border bg-card p-5">
              <h2 className="text-lg font-semibold tracking-normal">Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-lg border bg-card p-5">
              <h2 className="text-lg font-semibold tracking-normal">Contato</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <a
                  className="flex items-center gap-2 hover:text-foreground"
                  href="mailto:lucas.pedr.soares@gmail.com"
                >
                  <MailIcon className="size-4" />
                  lucas.pedr.soares@gmail.com
                </a>
                <a
                  className="flex items-center gap-2 hover:text-foreground"
                  href="https://www.linkedin.com/in/lucaspedrozo/"
                  rel="noreferrer"
                  target="_blank"
                >
                  <LinkIcon className="size-4" />
                  linkedin.com/in/lucaspedrozo
                </a>
                <a
                  className="flex items-center gap-2 hover:text-foreground"
                  href="https://github.com/lucassPedrozo"
                  rel="noreferrer"
                  target="_blank"
                >
                  <FolderGit2Icon className="size-4" />
                  github.com/lucassPedrozo
                </a>
              </div>
            </section>

            <section className="rounded-lg border bg-card p-5">
              <h2 className="text-lg font-semibold tracking-normal">Resumo</h2>
              <dl className="mt-4 grid gap-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Experiencia</dt>
                  <dd className="font-medium">4+ anos</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Foco</dt>
                  <dd className="font-medium">Software / Web</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Formacao</dt>
                  <dd className="font-medium">UFSC</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-lg border bg-card p-5">
              <h2 className="text-lg font-semibold tracking-normal">
                Formacao
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Bacharelado em Ciencia e Tecnologia pela Universidade Federal de
                Santa Catarina, com base em logica de programacao, algoritmos,
                estruturas de dados, orientacao a objetos, C e C++.
              </p>
            </section>
          </aside>
        </PageContainer>
      </section>
    </main>
  )
}
