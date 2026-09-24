import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import { en } from '@/locales/en'
import { pt } from '@/locales/pt'

const languageKey = 'portfolio-language'
const supportedLanguages = ['en', 'pt'] as const
type SupportedLanguage = (typeof supportedLanguages)[number]

function isSupportedLanguage(language: unknown): language is SupportedLanguage {
  return supportedLanguages.includes(language as SupportedLanguage)
}

function getInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') {
    return 'pt'
  }

  try {
    const storedLanguage = window.localStorage.getItem(languageKey)

    if (isSupportedLanguage(storedLanguage)) {
      return storedLanguage
    }
  } catch {
    // Storage can be blocked (private mode); fall back to the browser language.
  }

  const browserLanguages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  for (const language of browserLanguages) {
    const baseLanguage = language?.toLowerCase().split('-')[0]

    if (isSupportedLanguage(baseLanguage)) {
      return baseLanguage
    }
  }

  return 'en'
}

export const resources = {
  en: { translation: en },
  pt: { translation: pt },
}

function syncDocumentLanguage(language: string) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (language) => {
  try {
    window.localStorage.setItem(languageKey, language)
  } catch {
    // Ignore: the choice just won't persist across visits.
  }

  syncDocumentLanguage(language)
})

syncDocumentLanguage(i18n.language)

export default i18n
