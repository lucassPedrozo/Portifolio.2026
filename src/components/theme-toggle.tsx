import { MoonIcon, SunIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

const storageKey = 'portfolio-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return false
  }

  // index.html already applied the saved (or system) theme before first paint.
  return document.documentElement.classList.contains('dark')
}

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(getInitialTheme)
  const { t } = useTranslation()
  const label = isDark ? t('theme.light') : t('theme.dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
    try {
      window.localStorage.setItem(storageKey, isDark ? 'dark' : 'light')
    } catch {
      // Ignore: the choice just won't persist across visits.
    }
  }, [isDark])

  return (
    <button
      aria-checked={isDark}
      aria-label={label}
      className="relative inline-flex h-8 w-16 shrink-0 items-center rounded-full border bg-muted px-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      onClick={() => setIsDark((currentTheme) => !currentTheme)}
      role="switch"
      type="button"
    >
      <span className="sr-only">
        {label}
      </span>
      <SunIcon
        className={cn(
          'absolute left-2 size-3.5 transition-transform duration-500',
          isDark ? 'rotate-90' : 'rotate-0',
        )}
      />
      <MoonIcon
        className={cn(
          'absolute right-2 size-3.5 transition-transform duration-500',
          isDark ? 'rotate-0' : '-rotate-45',
        )}
      />
      <span
        className={cn(
          'relative z-10 size-6 rounded-full bg-background shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
          isDark ? 'translate-x-8' : 'translate-x-0',
        )}
      />
    </button>
  )
}
