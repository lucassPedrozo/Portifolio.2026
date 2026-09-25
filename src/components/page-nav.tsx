import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SiGithub } from 'react-icons/si'

import { PageContainer } from '@/components/page-container'
import { site } from '@/config/site'
import { Link } from '@/lib/router'
import { getAdjacentPages, getPage, getPagePath, type Language, type PageId } from '@/lib/routes'
import { cn } from '@/lib/utils'

// Previous/next "file" at the end of each page, so reading flows without the sidebar
// (which is hidden behind the menu on phones), plus a link to the page's own source.
export function PageNav({ page, lang }: { page: PageId; lang: Language }) {
  const { t } = useTranslation()
  const { previous, next } = getAdjacentPages(page)
  const { source } = getPage(page)

  return (
    <nav
      aria-label={t('pageNav.label')}
      className="border-t px-6 py-8 md:px-10 lg:px-12"
      data-filter-results
    >
      <PageContainer className="flex flex-col gap-5">
        <div className="grid gap-3 @2xl/main:grid-cols-2">
          {previous ? (
            <Link
              className="card-hover flex items-center gap-4 rounded-lg border bg-card p-4"
              href={getPagePath(previous.id, lang)}
              rel="prev"
            >
              <ArrowLeftIcon className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">{t('pageNav.previous')}</span>
                <span className="block font-medium">{previous.file}</span>
                <span className="block text-sm text-muted-foreground">
                  {t(`nav.${previous.id}`)}
                </span>
              </span>
            </Link>
          ) : null}
          {next ? (
            <Link
              className={cn(
                'card-hover flex items-center justify-end gap-4 rounded-lg border bg-card p-4 text-right',
                !previous && '@2xl/main:col-start-2',
              )}
              href={getPagePath(next.id, lang)}
              rel="next"
            >
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">{t('pageNav.next')}</span>
                <span className="block font-medium">{next.file}</span>
                <span className="block text-sm text-muted-foreground">{t(`nav.${next.id}`)}</span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          ) : null}
        </div>
        <a
          className="inline-flex flex-wrap items-center gap-2 self-start text-sm text-muted-foreground transition-colors hover:text-foreground"
          href={`${site.github.repository}/blob/main/${source}`}
          rel="noreferrer"
          target="_blank"
        >
          <SiGithub className="size-4" />
          {t('pageNav.source')}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{source}</code>
        </a>
      </PageContainer>
    </nav>
  )
}
