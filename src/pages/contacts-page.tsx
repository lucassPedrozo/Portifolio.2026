import {
  ArrowUpRightIcon,
  AtSignIcon,
  CheckIcon,
  ClipboardListIcon,
  ClockIcon,
  DownloadIcon,
  FileJsonIcon,
  InfoIcon,
  MailIcon,
  SendIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiWhatsapp } from 'react-icons/si'

import { CopyButton } from '@/components/copy-button'
import { CvViewerDialog } from '@/components/cv-viewer-dialog'
import { CardTitle, IconTile } from '@/components/icon-tile'
import { PageContainer } from '@/components/page-container'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { emailHref, getWhatsAppUrl, site } from '@/config/site'
import { isLanguage } from '@/lib/routes'
import type { IconComponent } from '@/lib/tech-icons'
import { stagger } from '@/lib/utils'

type ContactMethod = {
  id: string
  label: string
  value: string
  href: string
  icon: IconComponent
  preferred?: boolean
  copyValue?: string
}

// Highlights object keys like an editor would; the rest of the line stays as is.
function JsonLine({ line }: { line: string }) {
  const match = /^(\s*)("[^"]*")(:.*)$/.exec(line)

  if (!match) {
    return <span>{line}</span>
  }

  const [, indent, key, rest] = match

  return (
    <span>
      {indent}
      <span className="text-brand-ink">{key}</span>
      {rest}
    </span>
  )
}

export function ContactsPage() {
  const { t, i18n } = useTranslation()
  const lang = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : 'pt'
  const whatsappUrl = getWhatsAppUrl(t('contacts.whatsappMessage'))
  const briefingItems = t('contacts.briefingItems', { returnObjects: true }) as string[]
  // Most to least direct; email is the preferred channel.
  const contactMethods: ContactMethod[] = [
    {
      id: 'email',
      label: 'E-mail',
      value: site.email,
      href: emailHref,
      icon: MailIcon,
      preferred: true,
      copyValue: site.email,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: site.linkedin.label,
      href: site.linkedin.url,
      icon: FaLinkedin,
    },
    {
      id: 'whatsapp',
      label: t('contacts.whatsapp'),
      value: site.phone.display,
      href: whatsappUrl,
      icon: SiWhatsapp,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: site.github.label,
      href: site.github.url,
      icon: SiGithub,
    },
  ]
  const details = [
    { label: t('contacts.location'), value: site.location },
    { label: t('contacts.timezone'), value: t('contacts.timezoneValue') },
    { label: t('contacts.availabilityLabel'), value: t('contacts.availability') },
  ]
  const jsonDocument = {
    name: site.name,
    role: t('contacts.role'),
    location: site.location,
    email: site.email,
    phone: site.phone.display,
    links: {
      portfolio: site.url,
      linkedin: site.linkedin.url,
      github: site.github.url,
    },
    preferredContact: 'email',
    responseTime: t('contacts.responseTime'),
  }
  const jsonLines = JSON.stringify(jsonDocument, null, 2).split('\n')

  return (
    <div className="flex flex-1 flex-col bg-background">
      <PageHeader
        aside={
          <div className="grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-4 rounded-lg border bg-card p-4">
              <span className="flex items-center gap-2.5 text-muted-foreground">
                <IconTile icon={SendIcon} size="sm" />
                {t('contacts.preference')}
              </span>
              <span className="font-medium">{t('contacts.preferredValue')}</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-lg border bg-card p-4">
              <span className="flex items-center gap-2.5 text-muted-foreground">
                <IconTile icon={ClockIcon} size="sm" />
                {t('contacts.response')}
              </span>
              <span className="font-medium">{t('contacts.responseTime')}</span>
            </div>
          </div>
        }
        icon={FileJsonIcon}
        intro={t('contacts.intro')}
        meta="application/json; charset=utf-8"
        path="about/contacts.json"
        title={t('contacts.title')}
      />

      <section className="px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="space-y-6">
          <section aria-labelledby="contact-channels" className="space-y-3">
            <h2
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
              id="contact-channels"
            >
              <AtSignIcon className="size-4" />
              {t('contacts.channels')}
            </h2>
            <ul className="grid grid-cols-1 gap-3 @2xl/main:grid-cols-2">
              {contactMethods.map((method, index) => {
                const isExternal = method.href.startsWith('http')

                return (
                  <li
                    key={method.id}
                    className="animate-rise-in card-hover flex min-w-0 items-center gap-1 rounded-lg border bg-card pr-3 text-card-foreground hover:bg-muted/40"
                    style={stagger(index + 3)}
                  >
                    <a
                      className="flex min-w-0 flex-1 items-center gap-3 p-4"
                      href={method.href}
                      rel={isExternal ? 'noreferrer' : undefined}
                      target={isExternal ? '_blank' : undefined}
                    >
                      <IconTile icon={method.icon} />
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-medium">
                          {method.label}
                          {method.preferred ? (
                            <span className="rounded-full border border-brand/30 bg-brand/10 px-1.5 py-px text-[11px] leading-4 font-medium text-brand-ink">
                              {t('contacts.preferred')}
                            </span>
                          ) : null}
                        </span>
                        <span className="block truncate text-sm text-muted-foreground">
                          {method.value}
                        </span>
                      </span>
                    </a>
                    {method.copyValue ? (
                      <CopyButton
                        label={t('contacts.copyEmail')}
                        successMessage={t('contacts.emailCopied')}
                        value={method.copyValue}
                      />
                    ) : (
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                    )}
                  </li>
                )
              })}
            </ul>
          </section>

          <div className="grid grid-cols-1 gap-6 @5xl/main:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="grid content-start gap-6">
              <section
                className="animate-rise-in rounded-lg border bg-card p-5 text-card-foreground"
                style={stagger(7)}
              >
                <CardTitle icon={ClipboardListIcon}>{t('contacts.briefing')}</CardTitle>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {t('contacts.briefingText')}
                </p>
                <ul className="mt-3 grid gap-2 text-sm">
                  {briefingItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild size="sm">
                    <a href={emailHref}>
                      <MailIcon className="size-4" />
                      {t('contacts.sendEmail')}
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={whatsappUrl} rel="noreferrer" target="_blank">
                      <SiWhatsapp className="size-4" />
                      {t('contacts.whatsapp')}
                    </a>
                  </Button>
                </div>
              </section>

              <section
                className="animate-rise-in rounded-lg border bg-card p-5 text-card-foreground"
                style={stagger(8)}
              >
                <CardTitle icon={InfoIcon}>{t('contacts.details')}</CardTitle>
                <dl className="mt-4 grid gap-3 text-sm">
                  {details.map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
                    >
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="font-medium">{value}</dd>
                    </div>
                  ))}
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3">
                    <dt className="text-muted-foreground">{t('contacts.cv')}</dt>
                    <dd className="flex flex-wrap gap-2">
                      <CvViewerDialog lang={lang} size="sm" />
                      <Button asChild size="sm" variant="outline">
                        <a download href={site.cv[lang]}>
                          <DownloadIcon className="size-4" />
                          {t('readme.downloadCv')}
                        </a>
                      </Button>
                    </dd>
                  </div>
                </dl>
              </section>
            </div>

            <section
              className="animate-rise-in min-w-0 self-start overflow-hidden rounded-lg border bg-card text-card-foreground"
              style={stagger(9)}
            >
              <div className="flex items-center justify-between gap-4 border-b bg-muted/30 px-4 py-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FileJsonIcon className="size-4 text-muted-foreground" />
                  contacts.json
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  {t('contacts.valid')}
                </div>
              </div>

              <pre className="overflow-x-auto p-5 text-sm leading-7">
                <code>
                  {jsonLines.map((line, index) => (
                    <span
                      className="animate-line-in block"
                      key={`${line}-${index}`}
                      style={stagger(index)}
                    >
                      <span aria-hidden="true" className="pr-4 text-muted-foreground select-none">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <JsonLine line={line} />
                    </span>
                  ))}
                </code>
              </pre>
            </section>
          </div>
        </PageContainer>
      </section>
    </div>
  )
}
