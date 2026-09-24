import { MailIcon, MapPinIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lucaspedrozo/', icon: FaLinkedin },
  { label: 'GitHub', href: 'https://github.com/lucassPedrozo', icon: SiGithub },
]

export function NavUser() {
  const { t } = useTranslation()

  return (
    <div className="rounded-md border bg-sidebar-accent/50 p-3 text-sidebar-foreground">
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
          LP
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Lucas Pedrozo Soares</p>
          <p className="truncate text-xs text-sidebar-foreground/60">
            {t('user.role')}
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-2 text-xs text-sidebar-foreground/70">
        <a
          className="flex min-w-0 items-center gap-2 hover:text-sidebar-foreground"
          href="mailto:lucas.pedr.soares@gmail.com"
        >
          <MailIcon className="size-3.5 shrink-0" />
          <span className="truncate">lucas.pedr.soares@gmail.com</span>
        </a>
        <span className="flex items-center gap-2">
          <MapPinIcon className="size-3.5 shrink-0" />
          Joinville, SC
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
