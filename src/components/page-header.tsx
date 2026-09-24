import type { ReactNode } from 'react'

import { PageContainer } from '@/components/page-container'
import type { IconComponent } from '@/lib/tech-icons'
import { cn, stagger } from '@/lib/utils'

type PageHeaderProps = {
  icon: IconComponent
  path: string
  meta?: ReactNode
  title: ReactNode
  intro: ReactNode
  actions?: ReactNode
  aside?: ReactNode
  children?: ReactNode
}

// Shared page header so every "file" opens with the same structure and rhythm.
// Breakpoints use the main content container (@container/main in App), not the
// viewport, because the sidebar changes how much room the page actually has.
export function PageHeader({
  icon: Icon,
  path,
  meta,
  title,
  intro,
  actions,
  aside,
  children,
}: PageHeaderProps) {
  return (
    <section className="border-b px-6 py-8 md:px-10 lg:px-12">
      <PageContainer className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 @2xl/main:flex-row @2xl/main:items-center @2xl/main:justify-between">
          <div
            className="animate-rise-in inline-flex w-fit items-center gap-2 rounded-md border bg-muted/40 px-3 py-1 text-sm text-muted-foreground"
            style={stagger(0)}
          >
            <Icon className="size-4" />
            {path}
          </div>
          {meta ? (
            <div
              className="animate-rise-in flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground"
              style={stagger(1)}
            >
              {meta}
            </div>
          ) : null}
        </div>

        <div
          className={cn(
            'grid gap-6',
            aside && '@4xl/main:grid-cols-[minmax(0,1fr)_320px] @4xl/main:items-start',
          )}
        >
          <div className="space-y-3">
            <h1
              className="animate-rise-in max-w-3xl text-4xl font-semibold tracking-normal text-balance text-foreground @3xl/main:text-5xl"
              style={stagger(1)}
            >
              {title}
            </h1>
            <p
              className="animate-rise-in max-w-3xl text-lg leading-8 text-muted-foreground"
              style={stagger(2)}
            >
              {intro}
            </p>
            {actions ? (
              <div
                className="animate-rise-in flex flex-wrap gap-2 pt-2"
                style={stagger(3)}
              >
                {actions}
              </div>
            ) : null}
          </div>
          {aside ? (
            <div className="animate-rise-in" style={stagger(3)}>
              {aside}
            </div>
          ) : null}
        </div>

        {children}
      </PageContainer>
    </section>
  )
}

export function MetaItem({ icon: Icon, children }: { icon: IconComponent; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-4" />
      {children}
    </span>
  )
}
