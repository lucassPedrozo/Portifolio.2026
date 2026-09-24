import {
  AtSignIcon,
  FileJsonIcon,
  FolderGit2Icon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PageContainer } from '@/components/page-container'
import { Button } from '@/components/ui/button'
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
  icon: typeof MailIcon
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
    icon: MessageCircleIcon,
  },
  {
    label: 'LinkedIn',
    value: baseContacts.links[0].value,
    href: baseContacts.links[0].href,
    icon: LinkIcon,
  },
  {
    label: 'GitHub',
    value: baseContacts.links[1].value,
    href: baseContacts.links[1].href,
    icon: FolderGit2Icon,
  },
]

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
      <section className="border-b px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div
              className="animate-rise-in inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground"
              style={stagger(0)}
            >
              <FileJsonIcon className="size-4" />
              about/contacts.json
            </div>
            <p className="text-sm text-muted-foreground">
              application/json; charset=utf-8
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
            <div className="space-y-3">
              <h1
                className="animate-rise-in max-w-3xl text-4xl font-semibold tracking-normal text-foreground md:text-5xl"
                style={stagger(1)}
              >
                {t('contacts.title')}
              </h1>
              <p
                className="animate-rise-in max-w-3xl text-lg leading-8 text-muted-foreground"
                style={stagger(2)}
              >
                {t('contacts.intro')}
              </p>
            </div>

            <div className="animate-rise-in grid gap-3 text-sm" style={stagger(3)}>
              <div className="flex items-center justify-between gap-4 rounded-md border bg-card p-4">
                <span className="text-muted-foreground">
                  {t('contacts.preference')}
                </span>
                <span className="font-medium">{contacts.preferredContact}</span>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-md border bg-card p-4">
                <span className="text-muted-foreground">
                  {t('contacts.response')}
                </span>
                <span className="font-medium">{contacts.responseTime}</span>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <section
            className="animate-rise-in overflow-hidden rounded-md border bg-card text-card-foreground"
            style={stagger(4)}
          >
            <div className="flex items-center justify-between gap-4 border-b bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileJsonIcon className="size-4 text-muted-foreground" />
                contacts.json
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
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
                    <span>{line}</span>
                  </span>
                ))}
              </code>
            </pre>
          </section>

          <aside className="space-y-4">
            <section
              className="animate-rise-in rounded-md border bg-card p-5"
              style={stagger(5)}
            >
              <div className="flex items-center gap-2 text-sm font-medium">
                <AtSignIcon className="size-4 text-muted-foreground" />
                {t('contacts.channels')}
              </div>
              <div className="mt-4 grid gap-3">
                {contactMethods.map((method) => {
                  const Icon = method.icon

                  return (
                    <a
                      key={method.label}
                      className="group card-hover flex items-center gap-3 rounded-md border p-3 text-sm hover:bg-muted/50"
                      href={method.href}
                      rel="noreferrer"
                      target={method.href.startsWith('http') ? '_blank' : undefined}
                    >
                      <Icon className="size-4 text-muted-foreground transition-[color,transform] duration-200 group-hover:scale-110 group-hover:text-foreground" />
                      <span className="min-w-0">
                        <span className="block font-medium">
                          {method.labelKey ? t(method.labelKey) : method.label}
                        </span>
                        <span className="block truncate text-muted-foreground">
                          {method.value}
                        </span>
                      </span>
                    </a>
                  )
                })}
              </div>
            </section>

            <section
              className="animate-rise-in rounded-md border bg-card p-5"
              style={stagger(6)}
            >
              <div className="flex items-center gap-2 text-sm font-medium">
                <MessageCircleIcon className="size-4 text-muted-foreground" />
                {t('contacts.briefing')}
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {t('contacts.briefingText')}
              </p>
            </section>

            <section
              className="animate-rise-in rounded-md border bg-card p-5"
              style={stagger(7)}
            >
              <div className="flex items-center gap-2 text-sm font-medium">
                <MapPinIcon className="size-4 text-muted-foreground" />
                {t('contacts.location')}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {contacts.location}
              </p>
              <Button asChild className="mt-4 w-full" size="sm" variant="secondary">
                <a href={`mailto:${contacts.email}`}>
                  <MailIcon className="size-4" />
                  {t('contacts.sendEmail')}
                </a>
              </Button>
            </section>
          </aside>
        </PageContainer>
      </section>
    </div>
  )
}
