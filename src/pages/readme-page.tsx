import {
  AtSignIcon,
  BriefcaseBusinessIcon,
  Building2Icon,
  CalendarDaysIcon,
  ClockIcon,
  Code2Icon,
  DownloadIcon,
  FactoryIcon,
  FileTextIcon,
  GraduationCapIcon,
  Layers3Icon,
  LightbulbIcon,
  ListChecksIcon,
  MailIcon,
  MapPinIcon,
  ServerCogIcon,
  TargetIcon,
  UserRoundIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiDassaultsystemes, SiGithub, SiWordpress } from 'react-icons/si'

import { CardTitle, IconTile, SectionHeading } from '@/components/icon-tile'
import { PageContainer } from '@/components/page-container'
import { MetaItem, PageHeader } from '@/components/page-header'
import { Tag } from '@/components/tag'
import { Button } from '@/components/ui/button'
import { getTechIcon } from '@/lib/tech-icons'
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

const contactLinks = [
  {
    icon: MailIcon,
    label: 'lucas.pedr.soares@gmail.com',
    href: 'mailto:lucas.pedr.soares@gmail.com',
  },
  {
    icon: FaLinkedin,
    label: 'linkedin.com/in/lucaspedrozo',
    href: 'https://www.linkedin.com/in/lucaspedrozo/',
  },
  {
    icon: SiGithub,
    label: 'github.com/lucassPedrozo',
    href: 'https://github.com/lucassPedrozo',
  },
]

// One icon per highlight, in the order they appear in the locale files.
const highlightIcons = [BriefcaseBusinessIcon, Code2Icon, LightbulbIcon]

// Main tool of each role, in experience order: WordPress, ERP, SolidWorks, production.
const experienceIcons = [SiWordpress, ServerCogIcon, SiDassaultsystemes, FactoryIcon]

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
  const summary = [
    {
      icon: ClockIcon,
      label: t('readme.summaryExperience'),
      value: t('readme.summaryExperienceValue'),
    },
    { icon: TargetIcon, label: t('readme.summaryFocus'), value: 'Software / Web' },
    { icon: GraduationCapIcon, label: t('readme.summaryFormation'), value: 'UFSC' },
  ]

  return (
    <div className="flex flex-1 flex-col bg-background">
      <PageHeader
        actions={
          <>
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
          </>
        }
        icon={FileTextIcon}
        intro={t('readme.hero')}
        meta={
          <>
            <MetaItem icon={MapPinIcon}>Joinville, SC</MetaItem>
            <MetaItem icon={BriefcaseBusinessIcon}>Software · WordPress · ERP</MetaItem>
          </>
        }
        path="about/README.md"
        title="Lucas Pedrozo Soares"
      >
        <div className="grid gap-3 @3xl/main:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item}
              className="animate-rise-in card-hover flex flex-col gap-3 rounded-lg border bg-card p-4 text-card-foreground"
              style={stagger(index + 4)}
            >
              <IconTile icon={highlightIcons[index] ?? LightbulbIcon} />
              <p className="text-sm leading-6">{item}</p>
            </div>
          ))}
        </div>
      </PageHeader>

      <section className="px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="grid gap-8 @5xl/main:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
          <div className="space-y-8">
            <section className="space-y-4">
              <SectionHeading
                eyebrow={t('readme.aboutLabel')}
                icon={UserRoundIcon}
                title={t('readme.aboutTitle')}
              />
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
              <SectionHeading
                eyebrow={t('readme.experienceLabel')}
                icon={BriefcaseBusinessIcon}
                title={t('readme.experienceTitle')}
              />
              <div className="space-y-3">
                {experiences.map((experience, index) => (
                  <article
                    key={`${experience.company}-${experience.role}`}
                    className="animate-rise-in card-hover rounded-lg border bg-card p-5"
                    style={stagger(index + 6)}
                  >
                    <div className="flex gap-3">
                      <IconTile icon={experienceIcons[index] ?? Building2Icon} />
                      <div className="min-w-0">
                        <h3 className="font-semibold">{experience.role}</h3>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span>{experience.company}</span>
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDaysIcon className="size-3.5" />
                            {experience.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 leading-7 text-muted-foreground">
                      {experience.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="grid content-start gap-6 @2xl/main:grid-cols-2 @5xl/main:grid-cols-1">
            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(6)}
            >
              <CardTitle icon={Layers3Icon}>Stack</CardTitle>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Tag key={skill} icon={getTechIcon(skill)} variant="muted">
                    {skill}
                  </Tag>
                ))}
              </div>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(7)}
            >
              <CardTitle icon={AtSignIcon}>{t('readme.contactTitle')}</CardTitle>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                {contactLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={href}
                    className="flex min-w-0 items-center gap-2 transition-colors hover:text-foreground"
                    href={href}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    target={href.startsWith('http') ? '_blank' : undefined}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </a>
                ))}
              </div>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(8)}
            >
              <CardTitle icon={ListChecksIcon}>{t('readme.summaryTitle')}</CardTitle>
              <dl className="mt-4 grid gap-3 text-sm">
                {summary.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Icon className="size-4" />
                      {label}
                    </dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(9)}
            >
              <CardTitle icon={GraduationCapIcon}>
                {t('readme.formationTitle')}
              </CardTitle>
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
