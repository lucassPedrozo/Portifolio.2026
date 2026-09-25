import { LanguagesIcon, XIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import i18n from '@/i18n'
import {
  getBrowserLanguage,
  getLanguagePreference,
  setLanguagePreference,
} from '@/lib/language-preference'
import { useRouter } from '@/lib/router'
import { getAlternatePath, htmlLang, type Language } from '@/lib/routes'

// Suggests the visitor's browser language instead of redirecting automatically, so every
// URL keeps a stable language for search engines and shared links. Client-only: it
// appears after hydration and never on the prerendered HTML.
export function LanguageBanner({ lang }: { lang: Language }) {
  const { location, navigate } = useRouter()
  const [suggested, setSuggested] = useState<Language | null>(null)

  useEffect(() => {
    const browserLanguage = getBrowserLanguage()

    setSuggested(!getLanguagePreference() && browserLanguage !== lang ? browserLanguage : null)
  }, [lang])

  if (!suggested) {
    return null
  }

  // Written in the suggested language, the one the visitor reads.
  const t = i18n.getFixedT(suggested)

  return (
    <div
      // Floats above the page instead of pushing it down, so it causes no layout shift:
      // under the header on phones, bottom center on larger screens (clear of back-to-top).
      className="fixed inset-x-4 top-[4.5rem] z-30 mx-auto max-w-md animate-in rounded-lg border bg-card p-3 text-sm shadow-lg duration-300 fade-in slide-in-from-top-2 sm:top-auto sm:bottom-4 sm:slide-in-from-bottom-2"
      lang={htmlLang[suggested]}
      role="region"
      aria-label={t('language.label')}
    >
      <div className="flex items-center gap-3">
        <LanguagesIcon aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
        <p className="min-w-0 flex-1">{t('languageBanner.text')}</p>
        <Button
          onClick={() => {
            setLanguagePreference(suggested)
            navigate(
              `${getAlternatePath(location.pathname, suggested)}${location.search}${location.hash}`,
            )
          }}
          size="sm"
          type="button"
          variant="secondary"
        >
          {t('languageBanner.action')}
        </Button>
        <Button
          aria-label={t('languageBanner.dismiss')}
          onClick={() => {
            setLanguagePreference(lang)
            setSuggested(null)
          }}
          size="icon-sm"
          title={t('languageBanner.dismiss')}
          type="button"
          variant="ghost"
        >
          <XIcon />
        </Button>
      </div>
    </div>
  )
}
