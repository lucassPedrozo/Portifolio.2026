import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react'

import i18n from '@/i18n'
import { resolvePath } from '@/lib/routes'

export type RouterLocation = {
  pathname: string
  search: string
  hash: string
}

type NavigateOptions = {
  replace?: boolean
}

type RouterValue = {
  location: RouterLocation
  navigate: (to: string, options?: NavigateOptions) => void
  prefetch: (to: string) => void
}

const RouterContext = createContext<RouterValue | null>(null)

function readWindowLocation(): RouterLocation {
  const { pathname, search, hash } = window.location

  return { pathname, search, hash }
}

// The URL decides the language, so keep i18n in step with every navigation.
function syncLanguage(pathname: string) {
  const { lang } = resolvePath(pathname)

  if (i18n.language !== lang) {
    void i18n.changeLanguage(lang)
  }
}

type RouterProviderProps = {
  url?: string
  /** Called with a pathname when a link is about to be used (hover, focus, touch). */
  onPrefetch?: (pathname: string) => void
  children: ReactNode
}

export function RouterProvider({ url, onPrefetch, children }: RouterProviderProps) {
  // Prerendered HTML only knows the pathname, so the first client render uses it alone;
  // the query string (filters) and hash are picked up right after hydration.
  const [location, setLocation] = useState<RouterLocation>(() => ({
    pathname: url ?? window.location.pathname,
    search: '',
    hash: '',
  }))

  useEffect(() => {
    const update = () => {
      syncLanguage(window.location.pathname)
      startTransition(() => setLocation(readWindowLocation()))
    }

    // Only re-render after hydration if the URL carries more than the pathname.
    if (window.location.search || window.location.hash) {
      update()
    }

    window.addEventListener('popstate', update)

    return () => window.removeEventListener('popstate', update)
  }, [])

  const navigate = useCallback((to: string, { replace = false }: NavigateOptions = {}) => {
    const target = new URL(to, window.location.href)

    if (target.origin !== window.location.origin) {
      window.location.assign(target.href)
      return
    }

    const current = readWindowLocation()
    const next = { pathname: target.pathname, search: target.search, hash: target.hash }
    const href = `${next.pathname}${next.search}${next.hash}`

    if (href !== `${current.pathname}${current.search}${current.hash}`) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', href)
    }

    syncLanguage(next.pathname)
    // A transition keeps the current page visible while the next one's code loads.
    startTransition(() => setLocation(next))

    if (next.pathname !== current.pathname && !next.hash) {
      window.scrollTo({ top: 0 })
    }
  }, [])

  const prefetch = useCallback(
    (to: string) => {
      const target = new URL(to, window.location.href)

      if (target.origin === window.location.origin) {
        onPrefetch?.(target.pathname)
      }
    },
    [onPrefetch],
  )

  const value = useMemo(() => ({ location, navigate, prefetch }), [location, navigate, prefetch])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const router = useContext(RouterContext)

  if (!router) {
    throw new Error('useRouter must be used inside RouterProvider')
  }

  return router
}

/** Reads and writes query-string parameters without adding history entries. */
export function useSearchParams() {
  const { location, navigate } = useRouter()
  const params = useMemo(() => new URLSearchParams(location.search), [location.search])

  const setParams = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(window.location.search)

      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          next.set(key, value)
        } else {
          next.delete(key)
        }
      }

      const search = next.toString()

      navigate(`${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`, {
        replace: true,
      })
    },
    [navigate],
  )

  return [params, setParams] as const
}

/**
 * A text parameter mirrored in local state, so typing stays instant while the URL
 * (and therefore the shareable link) follows along.
 */
export function useQueryParam(key: string) {
  const [params, setParams] = useSearchParams()
  const urlValue = params.get(key) ?? ''
  const [value, setValue] = useState(urlValue)

  useEffect(() => {
    setValue(urlValue)
  }, [urlValue])

  const update = useCallback(
    (next: string) => {
      setValue(next)
      setParams({ [key]: next || null })
    },
    [key, setParams],
  )

  return [value, update] as const
}

/** A parameter restricted to known values; anything else reads as the fallback. */
export function useEnumParam<T extends string>(key: string, allowed: readonly T[], fallback: T) {
  const [params, setParams] = useSearchParams()
  const raw = params.get(key)
  const value = allowed.includes(raw as T) ? (raw as T) : fallback

  const update = useCallback(
    (next: T) => setParams({ [key]: next === fallback ? null : next }),
    [fallback, key, setParams],
  )

  return [value, update] as const
}

/**
 * Shows results hidden by the inline script in index.html for filtered links, once the
 * page has rendered with the URL's filters.
 */
export function useRevealFilteredResults() {
  const { location } = useRouter()

  useEffect(() => {
    if (location.search === window.location.search) {
      document.documentElement.classList.remove('filters-pending')
    }
  }, [location.search])
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/** An <a> that navigates in-app; modified clicks and new tabs keep native behavior. */
export function Link({ href, onClick, target, ...props }: LinkProps) {
  const { navigate, prefetch } = useRouter()
  const warmUp = () => prefetch(href)

  return (
    <a
      href={href}
      onFocus={warmUp}
      onPointerEnter={warmUp}
      onTouchStart={warmUp}
      onClick={(event) => {
        onClick?.(event)

        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          target === '_blank'
        ) {
          return
        }

        event.preventDefault()
        navigate(href)
      }}
      target={target}
      {...props}
    />
  )
}
