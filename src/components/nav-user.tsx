import { MailIcon, MapPinIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiWhatsapp } from 'react-icons/si'

import { CopyButton } from '@/components/copy-button'
import { emailHref, getWhatsAppUrl, site } from '@/config/site'

export function NavUser() {
  const { t } = useTranslation()
  const socialLinks = [
    { label: 'LinkedIn', href: site.linkedin.url, icon: FaLinkedin },
    { label: 'GitHub', href: site.github.url, icon: SiGithub },
    { label: 'WhatsApp', href: getWhatsAppUrl(t('contacts.whatsappMessage')), icon: SiWhatsapp },
  ]

  return (
    <div className="rounded-md border bg-sidebar-accent/50 p-3 text-sidebar-foreground">
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
          {site.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{site.name}</p>
          <p className="truncate text-xs text-sidebar-foreground/60">{t('user.role')}</p>
        </div>
      </div>

      <div className="mt-3 grid gap-1 text-xs text-sidebar-foreground/70">
        <div className="flex min-w-0 items-center gap-1">
          <a
            className="flex min-w-0 flex-1 items-center gap-2 hover:text-sidebar-foreground"
            href={emailHref}
          >
            <MailIcon className="size-3.5 shrink-0" />
            <span className="truncate">{site.email}</span>
          </a>
          <CopyButton
            className="-my-1 size-6 [&_svg]:size-3.5"
            label={t('contacts.copyEmail')}
            successMessage={t('contacts.emailCopied')}
            value={site.email}
          />
        </div>
        <span className="flex items-center gap-2">
          <MapPinIcon className="size-3.5 shrink-0" />
          {site.location}
        </span>
      </div>

      <div className="mt-3 flex gap-2 border-t pt-3">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            aria-label={label}
            className="flex size-8 items-center justify-center rounded-md border bg-sidebar text-sidebar-foreground/70 transition-colors hover:border-brand/45 hover:text-brand-ink"
            href={href}
            rel="noreferrer"
            target="_blank"
            title={label}
          >
            <Icon className="size-4" />
          </a>
        ))}
      </div>
    </div>
  )
}
