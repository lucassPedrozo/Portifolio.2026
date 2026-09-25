import { useSyncExternalStore } from 'react'

// The theme is applied to <html> by an inline script before first paint (index.html);
// this store reads it back, changes it, and keeps following the system setting until
// the visitor picks a theme explicitly.
export type Theme = 'light' | 'dark'

const storageKey = 'portfolio-theme'
const listeners = new Set<() => void>()

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(storageKey)

    return stored === 'dark' || stored === 'light' ? stored : null
  } catch {
    return null
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement

  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme

  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff')
  }

  listeners.forEach((listener) => listener())
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

// Server markup always assumes light; the client re-renders after hydration if needed.
function getServerSnapshot(): Theme {
  return 'light'
}

function subscribe(listener: () => void) {
  listeners.add(listener)

  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const followSystem = () => {
    if (!readStoredTheme()) {
      applyTheme(media.matches ? 'dark' : 'light')
    }
  }

  media.addEventListener('change', followSystem)

  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', followSystem)
  }
}

export function setTheme(theme: Theme) {
  try {
    window.localStorage.setItem(storageKey, theme)
  } catch {
    // Storage blocked: the choice lasts for this page view only.
  }

  applyTheme(theme)
}

export function toggleTheme() {
  setTheme(getSnapshot() === 'dark' ? 'light' : 'dark')
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
