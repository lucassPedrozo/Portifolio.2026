import { SearchIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { PageContainer } from '@/components/page-container'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { IconComponent } from '@/lib/tech-icons'

type FilterBarProps = {
  query: string
  onQueryChange: (query: string) => void
  searchLabel: string
  children: ReactNode
}

// Sticks below the header only when there is room; on narrow screens the
// wrapped filter rows would cover too much of the page.
export function FilterBar({ query, onQueryChange, searchLabel, children }: FilterBarProps) {
  return (
    <section className="z-10 border-b bg-background/95 px-6 py-5 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-10 lg:px-12 @3xl/main:sticky @3xl/main:top-16">
      <PageContainer className="flex flex-col gap-4">
        <label className="relative block">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label={searchLabel}
            className="h-9 rounded-md border-border bg-muted/30 pl-9"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={searchLabel}
            type="search"
            value={query}
          />
        </label>
        <div className="grid gap-3">{children}</div>
      </PageContainer>
    </section>
  )
}

type FilterGroupProps<T extends string> = {
  icon: IconComponent
  label: string
  options: Array<{ id: T; label: string }>
  value: T
  onChange: (value: T) => void
}

export function FilterGroup<T extends string>({
  icon: Icon,
  label,
  options,
  value,
  onChange,
}: FilterGroupProps<T>) {
  return (
    <div aria-label={label} className="flex flex-wrap items-center gap-1.5" role="group">
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase">
        <Icon className="size-3.5" />
        {label}
      </span>
      {options.map((option) => (
        <Button
          key={option.id}
          aria-pressed={value === option.id}
          className="h-7 rounded-md px-2 text-xs"
          onClick={() => onChange(option.id)}
          size="xs"
          type="button"
          variant={value === option.id ? 'secondary' : 'ghost'}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
