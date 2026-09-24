import { ExternalLinkIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { IconTile } from '@/components/icon-tile'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type PendingLink = {
  href: string
  site: string
  target: string | null
}

function getExternalLink(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute('href')

  if (!href || href.startsWith('#')) {
    return null
  }

  const url = new URL(href, window.location.href)

  if (!['http:', 'https:'].includes(url.protocol)) {
    return null
  }

  if (url.origin === window.location.origin) {
    return null
  }

  return {
    href: url.href,
    site: url.hostname.replace(/^www\./, ''),
    target: anchor.getAttribute('target'),
  }
}

export function ExternalLinkDialog() {
  const { t } = useTranslation()
  // Kept separately from `open` so the content stays rendered during the close animation.
  const [pendingLink, setPendingLink] = useState<PendingLink | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target

      if (!(target instanceof Element)) {
        return
      }

      const anchor = target.closest('a')

      if (!(anchor instanceof HTMLAnchorElement)) {
        return
      }

      const externalLink = getExternalLink(anchor)

      if (!externalLink) {
        return
      }

      event.preventDefault()
      setPendingLink(externalLink)
      setOpen(true)
    }

    document.addEventListener('click', handleClick)

    return () => document.removeEventListener('click', handleClick)
  }, [])

  const confirmNavigation = () => {
    if (!pendingLink) {
      return
    }

    setOpen(false)

    if (pendingLink.target === '_blank') {
      window.open(pendingLink.href, '_blank', 'noopener,noreferrer')
      return
    }

    window.location.assign(pendingLink.href)
  }

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      {pendingLink ? (
        <DialogContent className="max-w-sm" showCloseButton={false}>
          <DialogHeader className="flex-row items-start gap-3 pr-0">
            <IconTile icon={ExternalLinkIcon} />
            <div className="min-w-0 space-y-1.5">
              <DialogTitle className="text-base">{t('externalLink.title')}</DialogTitle>
              <DialogDescription>
                {t('externalLink.description', { site: pendingLink.site })}
              </DialogDescription>
            </div>
          </DialogHeader>
          <p className="truncate rounded-md border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
            {pendingLink.href}
          </p>
          <DialogFooter>
            <Button onClick={() => setOpen(false)} size="sm" type="button" variant="outline">
              {t('externalLink.cancel')}
            </Button>
            <Button onClick={confirmNavigation} size="sm" type="button">
              <ExternalLinkIcon className="size-4" />
              {t('externalLink.continue')}
            </Button>
          </DialogFooter>
        </DialogContent>
      ) : null}
    </Dialog>
  )
}
