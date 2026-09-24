import {
  AtSignIcon,
  ClipboardListIcon,
  ClockIcon,
  FileJsonIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'

import { CardTitle, IconTile } from '@/components/icon-tile'
import { PageContainer } from '@/components/page-container'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import type { IconComponent } from '@/lib/tech-icons'
import { stagger } from '@/lib/utils'

const baseContacts = {
  name: 'Lucas Pedrozo Soares',
  location: 'Joinville, SC',
  phone: '(47) 99155-6898',
  email: 'lucas.pedr.soares@gmail.com',
  preferredContact: 'email',
  links: [
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/lucaspedrozo',
      href: 'https://www.linkedin.com/in/lucaspedrozo/',
    },
    {
      label: 'GitHub',
      value: 'github.com/lucassPedrozo',
      href: 'https://github.com/lucassPedrozo',
    },
  ],
}

type ContactMethod = {
  label: string
  labelKey?: string
  value: string
  href: string
  icon: IconComponent
}

const contactMethods: ContactMethod[] = [
  {
    label: 'Email',
    value: baseContacts.email,
    href: `mailto:${baseContacts.email}`,
    icon: MailIcon,
  },
  {
    label: 'Phone',
    labelKey: 'contacts.phone',
    value: baseContacts.phone,
    href: 'tel:+5547991556898',
    icon: PhoneIcon,
  },
  {
    label: 'LinkedIn',
    value: baseContacts.links[0].value,
    href: baseContacts.links[0].href,
    icon: FaLinkedin,
  },
  {
    label: 'GitHub',
    value: baseContacts.links[1].value,
    href: baseContacts.links[1].href,
    icon: SiGithub,
  },
]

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
  const contacts = {
    ...baseContacts,
    role: t('contacts.role'),
    availability: t('contacts.availability'),
    responseTime: t('contacts.responseTime'),
  }
  const jsonDocument = {
    name: contacts.name,
    role: contacts.role,
    location: contacts.location,
    phone: contacts.phone,
    email: contacts.email,
    preferredContact: contacts.preferredContact,
    availability: contacts.availability,
    links: contacts.links.map(({ label, value }) => ({ label, url: value })),
    responseTime: contacts.responseTime,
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
              <span className="font-medium">{contacts.responseTime}</span>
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
        <PageContainer className="grid gap-6 @5xl/main:grid-cols-[minmax(0,1fr)_360px]">
          <section
            className="animate-rise-in self-start overflow-hidden rounded-lg border bg-card text-card-foreground"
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
                    <span className="select-none pr-4 text-muted-foreground/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <JsonLine line={line} />
                  </span>
                ))}
              </code>
            </pre>
          </section>

          <aside className="grid content-start gap-4">
            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(5)}
            >
              <CardTitle icon={AtSignIcon}>{t('contacts.channels')}</CardTitle>
              <div className="mt-4 grid gap-3">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    className="card-hover flex items-center gap-3 rounded-md border p-3 text-sm hover:bg-muted/40"
                    href={method.href}
                    rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                  >
                    <IconTile icon={method.icon} />
                    <span className="min-w-0">
                      <span className="block font-medium">
                        {method.labelKey ? t(method.labelKey) : method.label}
                      </span>
                      <span className="block truncate text-muted-foreground">
                        {method.value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(6)}
            >
              <CardTitle icon={ClipboardListIcon}>{t('contacts.briefing')}</CardTitle>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {t('contacts.briefingText')}
              </p>
              <Button asChild className="mt-4 w-full" size="sm" variant="secondary">
                <a href={`mailto:${contacts.email}`}>
                  <MailIcon className="size-4" />
                  {t('contacts.sendEmail')}
                </a>
              </Button>
            </section>

            <section
              className="animate-rise-in rounded-lg border bg-card p-5"
              style={stagger(7)}
            >
              <CardTitle icon={MapPinIcon}>{t('contacts.location')}</CardTitle>
              <p className="mt-3 text-sm text-muted-foreground">
                {contacts.location}
              </p>
            </section>
          </aside>
        </PageContainer>
      </section>
    </div>
  )
}
