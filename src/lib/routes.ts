import { useEffect, useState } from 'react'

export const routes = [
  { file: 'README.md', path: '/', titleKey: 'meta.readme' },
  { file: 'projects.tsx', path: '/projects', titleKey: 'meta.projects' },
  { file: 'stacks.tsx', path: '/stacks', titleKey: 'meta.stacks' },
  { file: 'contacts.json', path: '/contacts', titleKey: 'meta.contacts' },
] as const

export type RouteFile = (typeof routes)[number]['file']

const defaultRoute = routes[0]

function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '')

  return trimmed === '' ? '/' : trimmed
}

export function getRouteByPath(pathname: string) {
  const path = normalizePath(pathname)

  return routes.find((route) => route.path === path) ?? defaultRoute
}

export function getPathByFile(file: RouteFile) {
  return routes.find((route) => route.file === file)?.path ?? defaultRoute.path
}

export function useActiveFile() {
  const [activeFile, setActiveFile] = useState<RouteFile>(
    () => getRouteByPath(window.location.pathname).file,
  )

  useEffect(() => {
    // Unknown paths fall back to README, so keep the address bar in sync.
    const route = getRouteByPath(window.location.pathname)

    if (normalizePath(window.location.pathname) !== route.path) {
      window.history.replaceState(null, '', route.path)
    }

    const handlePopState = () => {
      setActiveFile(getRouteByPath(window.location.pathname).file)
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (file: RouteFile) => {
    const path = getPathByFile(file)

    if (normalizePath(window.location.pathname) !== path) {
      window.history.pushState(null, '', path)
    }

    setActiveFile(file)
    // Start the new page at the top so its entrance animation is visible.
    window.scrollTo({ top: 0 })
  }

  return [activeFile, navigate] as const
}
