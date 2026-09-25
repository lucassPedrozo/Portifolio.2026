import { LanguagesIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { setLanguagePreference } from '@/lib/language-preference'
import { Link, useRouter } from '@/lib/router'
import { getAlternatePath, resolvePath, type Language } from '@/lib/routes'
import { cn } from '@/lib/utils'

const languages: Array<{ code: Language; shortLabel: string; labelKey: string }> = [
  { code: 'en', shortLabel: 'EN', labelKey: 'language.english' },
  { code: 'pt', shortLabel: 'PT', labelKey: 'language.portuguese' },
]

// Real links (not buttons): each language version has its own URL, which crawlers follow
// and visitors can open in a new tab.
export function LanguageToggle() {
  const { t } = useTranslation()
  const { location } = useRouter()
  const current = resolvePath(location.pathname).lang

  return (
    <nav
      aria-label={t('language.label')}
      className="inline-flex h-8 items-center gap-1 rounded-full border bg-muted p-1 text-muted-foreground"
    >
      <LanguagesIcon aria-hidden="true" className="ml-1 size-3.5" />
      {languages.map((language) => {
        const isActive = current === language.code

        return (
          <Link
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'inline-flex h-6 items-center rounded-full px-2 text-xs font-medium transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
              isActive ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground',
            )}
            href={`${getAlternatePath(location.pathname, language.code)}${location.search}${location.hash}`}
            hrefLang={language.code === 'pt' ? 'pt-BR' : 'en'}
            key={language.code}
            lang={language.code === 'pt' ? 'pt-BR' : 'en'}
            onClick={() => setLanguagePreference(language.code)}
            title={t(language.labelKey)}
          >
            {language.shortLabel}
          </Link>
        )
      })}
    </nav>
  )
}
