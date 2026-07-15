import { LanguagesIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

const languages = [
  { code: 'en', shortLabel: 'EN', labelKey: 'language.english' },
  { code: 'pt', shortLabel: 'PT', labelKey: 'language.portuguese' },
]

export function LanguageToggle() {
  const { i18n, t } = useTranslation()

  return (
    <div
      aria-label={t('language.label')}
      className="inline-flex h-8 items-center gap-1 rounded-full border bg-muted p-1 text-muted-foreground"
      role="group"
    >
      <LanguagesIcon className="ml-1 size-3.5" />
      {languages.map((language) => {
        const isActive = i18n.resolvedLanguage === language.code

        return (
          <button
            aria-pressed={isActive}
            className={cn(
              'h-6 rounded-full px-2 text-xs font-medium transition-colors hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
              isActive
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground',
            )}
            key={language.code}
            onClick={() => void i18n.changeLanguage(language.code)}
            title={t(language.labelKey)}
            type="button"
          >
            {language.shortLabel}
          </button>
        )
      })}
    </div>
  )
}
