import { Suspense, use, useEffect, useRef, useState, type ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import { Toaster } from 'sonner'

import { AppSidebar } from '@/components/app-sidebar'
import { BackToTop } from '@/components/back-to-top'
import { CommandPalette } from '@/components/command-palette'
import { LanguageBanner } from '@/components/language-banner'
import { LanguageToggle } from '@/components/language-toggle'
import { PageNav } from '@/components/page-nav'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Link, RouterProvider, useRouter, type RouterLocation } from '@/lib/router'
import { getPage, getPagePath, resolvePath, type PageId } from '@/lib/routes'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

type PageKey = PageId | 'notFound'

// Each page is its own chunk.
const pageLoaders: Record<PageKey, () => Promise<ComponentType>> = {
  readme: () => import('@/pages/readme-page').then((module) => module.ReadmePage),
  projects: () => import('@/pages/projects-page').then((module) => module.ProjectsPage),
  stacks: () => import('@/pages/stacks-page').then((module) => module.StacksPage),
  contacts: () => import('@/pages/contacts-page').then((module) => module.ContactsPage),
  notFound: () => import('@/pages/not-found-page').then((module) => module.NotFoundPage),
}

const loadedPages: Partial<Record<PageKey, ComponentType>> = {}
const pagePromises: Partial<Record<PageKey, Promise<ComponentType>>> = {}

/** Loads a page's code once; used before hydration, on link hover, and when rendering. */
export function loadPage(page: PageKey) {
  pagePromises[page] ??= pageLoaders[page]().then((component) => {
    loadedPages[page] = component
    return component
  })

  return pagePromises[page]
}

// A page whose code is already loaded renders immediately. That matters during hydration:
// if the prerendered page suspended there, any update before its code arrived would make
// React throw away the server HTML and flash the fallback (a large layout shift). main.tsx
// loads the current page before hydrating, and other pages suspend inside a transition.
function PageRenderer({ page }: { page: PageKey }) {
  const Component = loadedPages[page] ?? use(loadPage(page))

  return <Component />
}

// Hovering, focusing, or touching a link starts loading that page's code.
function prefetchPath(pathname: string) {
  void loadPage(resolvePath(pathname).page)
}

const mainContentId = 'main-content'

// Scrolls to #anchors (projects, stacks, sites) once the element exists, and highlights it
// briefly so it is clear what the link pointed to.
function useHashTarget({ pathname, hash }: RouterLocation) {
  useEffect(() => {
    if (!hash) {
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    let highlightTimeout = 0

    const reveal = (element: HTMLElement) => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      element.setAttribute('data-highlighted', 'true')
      highlightTimeout = window.setTimeout(() => element.removeAttribute('data-highlighted'), 2400)
    }

    // After in-app navigation the page's code may still be downloading (seconds on a slow
    // connection), so wait for the element to be added instead of giving up early.
    const observer = new MutationObserver(() => {
      const element = document.getElementById(id)

      if (element) {
        observer.disconnect()
        reveal(element)
      }
    })
    const giveUpTimeout = window.setTimeout(() => observer.disconnect(), 10_000)
    const element = document.getElementById(id)

    if (element) {
      reveal(element)
    } else {
      observer.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      observer.disconnect()
      window.clearTimeout(giveUpTimeout)
      window.clearTimeout(highlightTimeout)
    }
  }, [pathname, hash])
}

function Shell() {
  const { t } = useTranslation()
  const { location } = useRouter()
  const theme = useTheme()
  const { page, lang } = resolvePath(location.pathname)
  const isFirstPage = useRef(true)
  // Page transitions play after in-app navigation only. On the first load the prerendered
  // page is already there: fading it in would hide it (and delay Largest Contentful Paint).
  const [firstPage] = useState(page)
  const [hasNavigated, setHasNavigated] = useState(false)

  if (!hasNavigated && page !== firstPage) {
    setHasNavigated(true)
  }

  useHashTarget(location)

  useEffect(() => {
    document.title = t(page === 'notFound' ? 'meta.notFound' : `meta.${page}`)
  }, [page, t])

  // After in-app navigation, move focus to the new content so screen readers announce it.
  useEffect(() => {
    if (isFirstPage.current) {
      isFirstPage.current = false
      return
    }

    if (!window.location.hash) {
      document.getElementById(mainContentId)?.focus({ preventScroll: true })
    }
  }, [page])

  return (
    <>
      <a
        className="sr-only z-50 rounded-md bg-background px-4 py-2 text-sm font-medium shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        href={`#${mainContentId}`}
        onClick={(event) => {
          // Move focus without adding the anchor to the URL (and to the router).
          event.preventDefault()
          document.getElementById(mainContentId)?.focus()
        }}
      >
        {t('common.skipToContent')}
      </a>
      <AppSidebar activePage={page} lang={lang} />
      {/* SidebarInset renders the page's <main> landmark. min-w-0 lets it shrink next to the
          sidebar instead of growing to the header's intrinsic width. */}
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <SidebarTrigger className="-ml-1" />
          <Separator className="mr-2 h-4" orientation="vertical" />
          <Breadcrumb className="min-w-0 flex-1">
            <BreadcrumbList className="flex-nowrap overflow-hidden">
              <BreadcrumbItem className="hidden lg:block">
                <Link
                  className="transition-colors hover:text-foreground"
                  href={getPagePath('readme', lang)}
                >
                  Portfolio.2026
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden lg:block" />
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbPage
                  className={cn(
                    'truncate',
                    hasNavigated && 'animate-in duration-300 fade-in slide-in-from-left-1',
                  )}
                  key={page}
                >
                  {page === 'notFound' ? '404' : getPage(page).file}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <CommandPalette lang={lang} />
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </header>
        <LanguageBanner lang={lang} />
        <div
          className={cn(
            '@container/main flex flex-1 flex-col outline-none',
            hasNavigated && 'animate-page-in',
          )}
          id={mainContentId}
          key={page}
          tabIndex={-1}
        >
          <Suspense fallback={<div className="flex-1" />}>
            <PageRenderer page={page} />
          </Suspense>
          {page !== 'notFound' ? <PageNav lang={lang} page={page} /> : null}
        </div>
      </SidebarInset>
      <BackToTop />
      <Toaster position="bottom-center" theme={theme} />
    </>
  )
}

export default function App({ url }: { url?: string }) {
  // Prerendered pages look interactive before React attaches its handlers. Effects run
  // child-first, so once this one runs every component is live (end-to-end tests wait on it).
  useEffect(() => {
    document.documentElement.dataset.hydrated = 'true'
  }, [])

  return (
    <RouterProvider onPrefetch={prefetchPath} url={url}>
      <TooltipProvider>
        <SidebarProvider>
          <Shell />
        </SidebarProvider>
      </TooltipProvider>
    </RouterProvider>
  )
}
