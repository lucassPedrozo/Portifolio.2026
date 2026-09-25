import {
  ArrowUpRightIcon,
  AtSignIcon,
  ClipboardListIcon,
  ClockIcon,
  FileJsonIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiWhatsapp } from 'react-icons/si'

import { CopyButton } from '@/components/copy-button'
import { CardTitle, IconTile } from '@/components/icon-tile'
import { PageContainer } from '@/components/page-container'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { emailHref, getWhatsAppUrl, site } from '@/config/site'
import type { IconComponent } from '@/lib/tech-icons'
import { stagger } from '@/lib/utils'

type ContactMethod = {
  id: string
  label: string
  value: string
  href: string
  icon: IconComponent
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
  const { t } = useTranslation()
  const whatsappUrl = getWhatsAppUrl(t('contacts.whatsappMessage'))
  const contactMethods: ContactMethod[] = [
    {
      id: 'email',
      label: 'E-mail',
      value: site.email,
      href: emailHref,
      icon: MailIcon,
      copyValue: site.email,
    },
    {
      id: 'whatsapp',
      label: t('contacts.whatsapp'),
      value: site.phone.display,
      href: whatsappUrl,
      icon: SiWhatsapp,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: site.linkedin.label,
      href: site.linkedin.url,
      icon: FaLinkedin,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: site.github.label,
      href: site.github.url,
      icon: SiGithub,
    },
  ]
  const jsonDocument = {
    name: site.name,
    role: t('contacts.role'),
    location: site.location,
    phone: site.phone.display,
    email: site.email,
    preferredContact: 'email',
    availability: t('contacts.availability'),
    links: [
      { label: 'LinkedIn', url: site.linkedin.label },
      { label: 'GitHub', url: site.github.label },
    ],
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
        <PageContainer className="grid grid-cols-1 gap-6 @5xl/main:grid-cols-[minmax(0,1fr)_360px]">
          <section
            className="animate-rise-in min-w-0 self-start overflow-hidden rounded-lg border bg-card text-card-foreground"
            style={stagger(4)}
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

          <aside className="grid min-w-0 grid-cols-1 content-start gap-4">
            <section className="animate-rise-in rounded-lg border bg-card p-5" style={stagger(5)}>
              <CardTitle icon={AtSignIcon}>{t('contacts.channels')}</CardTitle>
              <ul className="mt-4 grid grid-cols-1 gap-3">
                {contactMethods.map((method) => {
                  const isExternal = method.href.startsWith('http')

                  return (
                    <li
                      key={method.id}
                      className="card-hover flex items-center gap-1 rounded-md border pr-2 hover:bg-muted/40"
                    >
                      <a
                        className="flex min-w-0 flex-1 items-center gap-3 p-3 text-sm"
                        href={method.href}
                        rel={isExternal ? 'noreferrer' : undefined}
                        target={isExternal ? '_blank' : undefined}
                      >
                        <IconTile icon={method.icon} />
                        <span className="min-w-0">
                          <span className="block font-medium">{method.label}</span>
                          <span className="block truncate text-muted-foreground">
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
                          className="mr-1.5 size-4 shrink-0 text-muted-foreground"
                        />
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="animate-rise-in rounded-lg border bg-card p-5" style={stagger(6)}>
              <CardTitle icon={ClipboardListIcon}>{t('contacts.briefing')}</CardTitle>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {t('contacts.briefingText')}
              </p>
              <div className="mt-4 grid gap-2 @sm/main:grid-cols-2">
                <Button asChild size="sm" variant="secondary">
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

            <section className="animate-rise-in rounded-lg border bg-card p-5" style={stagger(7)}>
              <CardTitle icon={MapPinIcon}>{t('contacts.location')}</CardTitle>
              <p className="mt-3 text-sm text-muted-foreground">{site.location}</p>
            </section>
          </aside>
        </PageContainer>
      </section>
    </div>
  )
}
