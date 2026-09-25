import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import { htmlLang, resolvePath } from '@/lib/routes'
import { en } from '@/locales/en'
import { pt } from '@/locales/pt'

export const resources = {
  en: { translation: en },
  pt: { translation: pt },
}

// The URL decides the language (see src/lib/routes.ts). On the server each page is
// rendered after an explicit changeLanguage(), so the default here only matters there.
const initialLanguage =
  typeof window === 'undefined' ? 'pt' : resolvePath(window.location.pathname).lang

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (language) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = htmlLang[language as keyof typeof htmlLang] ?? language
  }
})

export default i18n
