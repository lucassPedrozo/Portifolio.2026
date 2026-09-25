import { isLanguage, type Language } from '@/lib/routes'

// Stored only when the visitor explicitly picks a language (toggle, banner, palette).
// The inline script in index.html reads it to open that language's URL directly.
const storageKey = 'portfolio-language'

export function getLanguagePreference(): Language | null {
  try {
    const stored = window.localStorage.getItem(storageKey)

    return isLanguage(stored) ? stored : null
  } catch {
    return null
  }
}

export function setLanguagePreference(language: Language) {
  try {
    window.localStorage.setItem(storageKey, language)
  } catch {
    // Storage blocked: the choice applies to this visit only.
  }
}

/** The supported language the browser prefers; anything that is not Portuguese reads as English. */
export function getBrowserLanguage(): Language {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]

  return preferred.some((language) => language?.toLowerCase().startsWith('pt')) ? 'pt' : 'en'
}
