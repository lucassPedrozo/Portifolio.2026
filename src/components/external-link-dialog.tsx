import { ExternalLinkIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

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
  const [pendingLink, setPendingLink] = useState<PendingLink | null>(null)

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
    }

    document.addEventListener('click', handleClick)

    return () => document.removeEventListener('click', handleClick)
  }, [])

  useEffect(() => {
    if (!pendingLink) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPendingLink(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pendingLink])

  if (!pendingLink) {
    return null
  }

  const confirmNavigation = () => {
    const { href, target } = pendingLink
    setPendingLink(null)

    if (target === '_blank') {
      window.open(href, '_blank', 'noopener,noreferrer')
      return
    }

    window.location.assign(href)
  }

  return (
    <div
      aria-labelledby="external-link-dialog-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
    >
      <button
        aria-label={t('externalLink.cancel')}
        className="absolute inset-0 cursor-default"
        onClick={() => setPendingLink(null)}
        type="button"
      />
      <section className="relative w-full max-w-sm rounded-lg border bg-card p-5 text-card-foreground shadow-lg animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-200">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">
            <ExternalLinkIcon className="size-4" />
          </div>
          <div className="min-w-0">
            <h2
              className="text-base font-semibold tracking-normal"
              id="external-link-dialog-title"
            >
              {t('externalLink.title')}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {t('externalLink.description', { site: pendingLink.site })}
            </p>
            <p className="mt-3 truncate rounded-md border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              {pendingLink.href}
            </p>
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button
            onClick={() => setPendingLink(null)}
            size="sm"
            type="button"
            variant="outline"
          >
            {t('externalLink.cancel')}
          </Button>
          <Button onClick={confirmNavigation} size="sm" type="button">
            <ExternalLinkIcon className="size-4" />
            {t('externalLink.continue')}
          </Button>
        </div>
      </section>
    </div>
  )
}
