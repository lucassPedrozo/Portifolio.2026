import { FileIcon, FileQuestionIcon, TerminalIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PageContainer } from '@/components/page-container'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Link, useRouter } from '@/lib/router'
import { getPagePath, pages, resolvePath } from '@/lib/routes'
import { stagger } from '@/lib/utils'

export function NotFoundPage() {
  const { t } = useTranslation()
  const { location } = useRouter()
  const { lang } = resolvePath(location.pathname)
  // The same 404.html answers every missing address, so the requested path is only
  // known in the browser; showing it after mount keeps hydration consistent.
  const [path, setPath] = useState<string | null>(null)

  useEffect(() => {
    setPath(decodeURIComponent(location.pathname))
  }, [location.pathname])

  return (
    <div className="flex flex-1 flex-col bg-background">
      <PageHeader
        icon={FileQuestionIcon}
        intro={t('notFound.message')}
        meta="404 Not Found"
        path="about/404"
        title={t('notFound.title')}
      />

      <section className="px-6 py-8 md:px-10 lg:px-12">
        <PageContainer className="grid gap-6 @4xl/main:grid-cols-[minmax(0,1fr)_320px]">
          <div
            className="animate-rise-in self-start overflow-hidden rounded-lg border bg-card"
            style={stagger(4)}
          >
            <div className="flex items-center gap-2 border-b bg-muted/30 px-4 py-3 text-sm font-medium">
              <TerminalIcon className="size-4 text-muted-foreground" />
              terminal
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7">
              <code>
                <span className="block">
                  <span className="text-brand-ink select-none">$ </span>
                  cat {path ?? '…'}
                </span>
                <span className="block text-muted-foreground">
                  cat: {path ?? '…'}: No such file or directory
                </span>
              </code>
            </pre>
          </div>

          <nav
            aria-label={t('sidebar.about')}
            className="animate-rise-in grid content-start gap-2"
            style={stagger(5)}
          >
            {pages.map((page) => (
              <Link
                className="card-hover flex items-center gap-3 rounded-lg border bg-card p-3 text-sm"
                href={getPagePath(page.id, lang)}
                key={page.id}
              >
                <FileIcon className="size-4 text-muted-foreground" />
                <span className="flex-1 font-medium">{page.file}</span>
                <span className="text-muted-foreground">{t(`nav.${page.id}`)}</span>
              </Link>
            ))}
            <Button asChild className="mt-2">
              <Link href={getPagePath('readme', lang)}>{t('notFound.back')}</Link>
            </Button>
          </nav>
        </PageContainer>
      </section>
    </div>
  )
}
