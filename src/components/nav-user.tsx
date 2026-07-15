import { MailIcon, MapPinIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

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
    </div>
  )
}
