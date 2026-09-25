import { SearchIcon } from 'lucide-react'
import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import type { Language } from '@/lib/routes'

const loadDialog = () => import('@/components/command-palette-dialog')
const CommandPaletteDialog = lazy(loadDialog)

const noSubscription = () => () => {}

function useModifierKey() {
  return useSyncExternalStore(
    noSubscription,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl'),
    () => 'Ctrl',
  )
}

// The trigger and shortcut stay in the main bundle; the dialog (cmdk and the search index)
// downloads when the trigger is hovered or focused, or on the first Ctrl/⌘ + K.
export function CommandPalette({ lang }: { lang: Language }) {
  const { t } = useTranslation()
  const modifierKey = useModifierKey()
  const [open, setOpen] = useState(false)
  // Stays mounted after the first open so the close animation can play.
  const [requested, setRequested] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setRequested(true)
        setOpen((current) => !current)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <Button
        aria-keyshortcuts="Control+K Meta+K"
        className="h-8 gap-2 rounded-full px-2.5 text-muted-foreground md:pr-1.5"
        onClick={() => {
          setRequested(true)
          setOpen(true)
        }}
        onFocus={() => void loadDialog()}
        onPointerEnter={() => void loadDialog()}
        size="sm"
        type="button"
        variant="outline"
      >
        <SearchIcon className="size-3.5" />
        <span className="sr-only lg:not-sr-only">{t('palette.trigger')}</span>
        <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 font-sans text-[0.65rem] font-medium md:inline-block">
          {modifierKey} K
        </kbd>
      </Button>

      {requested ? (
        <Suspense fallback={null}>
          <CommandPaletteDialog lang={lang} onOpenChange={setOpen} open={open} />
        </Suspense>
      ) : null}
    </>
  )
}
