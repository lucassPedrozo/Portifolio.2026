import { MoonIcon, SunIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { toggleTheme, useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { t } = useTranslation()
  const isDark = useTheme() === 'dark'

  return (
    // A switch keeps a constant name ("Dark theme"); its on/off state is aria-checked.
    <button
      aria-checked={isDark}
      aria-label={t('theme.label')}
      className="relative inline-flex h-8 w-16 shrink-0 items-center rounded-full border bg-muted px-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      onClick={toggleTheme}
      role="switch"
      title={isDark ? t('theme.light') : t('theme.dark')}
      type="button"
    >
      <SunIcon className="absolute left-2 size-3.5" />
      <MoonIcon className="absolute right-2 size-3.5" />
      <span
        className={cn(
          'relative z-10 size-6 rounded-full bg-background shadow-sm transition-transform duration-200 ease-out',
          isDark ? 'translate-x-8' : 'translate-x-0',
        )}
      />
    </button>
  )
}
