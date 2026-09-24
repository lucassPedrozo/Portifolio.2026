import {
  BriefcaseBusinessIcon,
  DownloadIcon,
  FolderGit2Icon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PageContainer } from '@/components/page-container'
import { Button } from '@/components/ui/button'
import { stagger } from '@/lib/utils'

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

type Experience = {
  company: string
  period: string
  role: string
  description: string
}

export function ReadmePage() {
  const { t } = useTranslation()
  const highlights = t('readme.highlights', { returnObjects: true }) as string[]
  const experiences = t('readme.experiences', {
    returnObjects: true,
  }) as Experience[]

  return (
    <div className="flex flex-1 flex-col bg-background">
      <section className="border-b px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="flex flex-col gap-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <div className="space-y-3">
                <div
                  className="animate-rise-in inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground"
                  style={stagger(0)}
                >
                  <FolderGit2Icon className="size-4" />
                  about/README.md
                </div>
                <h1
                  className="animate-rise-in max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl"
                  style={stagger(1)}
                >
                  Lucas Pedrozo Soares
                </h1>
                <p
                  className="animate-rise-in max-w-3xl text-lg leading-8 text-muted-foreground"
                  style={stagger(2)}
                >
                  {t('readme.hero')}
                </p>
              </div>
              <div
                className="animate-rise-in flex flex-wrap gap-2"
                style={stagger(3)}
              >
                <Button asChild>
                  <a download href={t('readme.cvFile')}>
                    <DownloadIcon />
                    {t('readme.downloadCv')}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="mailto:lucas.pedr.soares@gmail.com">
                    <MailIcon />
                    {t('readme.getInTouch')}
                  </a>
                </Button>
              </div>
            </div>
            <div
              className="animate-rise-in flex flex-wrap gap-2 text-sm text-muted-foreground"
              style={stagger(4)}
            >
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
            {highlights.map((item, index) => (
              <p
                key={item}
                className="animate-rise-in card-hover rounded-lg border bg-card p-4 text-sm leading-6 text-card-foreground"
                style={stagger(index + 5)}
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
                  {t('readme.aboutLabel')}
                </p>
                <h2 className="text-2xl font-semibold tracking-normal">
                  {t('readme.aboutTitle')}
                </h2>
              </div>
              <div
                className="animate-rise-in card-hover rounded-lg border bg-card p-5 text-card-foreground"
                style={stagger(5)}
              >
                <p className="leading-7 text-muted-foreground">
                  {t('readme.aboutText')}
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t('readme.experienceLabel')}
                </p>
                <h2 className="text-2xl font-semibold tracking-normal">
                  {t('readme.experienceTitle')}
                </h2>
              </div>
              <div className="space-y-3">
                {experiences.map((experience, index) => (
                  <article
                    key={`${experience.company}-${experience.role}`}
                    className="animate-rise-in card-hover rounded-lg border bg-card p-5"
                    style={stagger(index + 6)}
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
            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(6)}
            >
              <h2 className="text-lg font-semibold tracking-normal">Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(7)}
            >
              <h2 className="text-lg font-semibold tracking-normal">
                {t('readme.contactTitle')}
              </h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <a
                  className="group flex items-center gap-2 transition-colors hover:text-foreground"
                  href="mailto:lucas.pedr.soares@gmail.com"
                >
                  <MailIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  lucas.pedr.soares@gmail.com
                </a>
                <a
                  className="group flex items-center gap-2 transition-colors hover:text-foreground"
                  href="https://www.linkedin.com/in/lucaspedrozo/"
                  rel="noreferrer"
                  target="_blank"
                >
                  <LinkIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  linkedin.com/in/lucaspedrozo
                </a>
                <a
                  className="group flex items-center gap-2 transition-colors hover:text-foreground"
                  href="https://github.com/lucassPedrozo"
                  rel="noreferrer"
                  target="_blank"
                >
                  <FolderGit2Icon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  github.com/lucassPedrozo
                </a>
              </div>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(8)}
            >
              <h2 className="text-lg font-semibold tracking-normal">
                {t('readme.summaryTitle')}
              </h2>
              <dl className="mt-4 grid gap-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">
                    {t('readme.summaryExperience')}
                  </dt>
                  <dd className="font-medium">
                    {t('readme.summaryExperienceValue')}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">
                    {t('readme.summaryFocus')}
                  </dt>
                  <dd className="font-medium">Software / Web</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">
                    {t('readme.summaryFormation')}
                  </dt>
                  <dd className="font-medium">UFSC</dd>
                </div>
              </dl>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(9)}
            >
              <h2 className="text-lg font-semibold tracking-normal">
                {t('readme.formationTitle')}
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {t('readme.formationText')}
              </p>
            </section>
          </aside>
        </PageContainer>
      </section>
    </div>
  )
}
