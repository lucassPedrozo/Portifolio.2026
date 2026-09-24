import type { ReactNode } from 'react'

import type { IconComponent } from '@/lib/tech-icons'
import { cn } from '@/lib/utils'

const variants = {
  // Keywords and highlights.
  outline: 'border bg-transparent',
  // Technologies, durations, and other facts.
  muted: 'border border-transparent bg-muted',
}

type TagProps = {
  children: ReactNode
  icon?: IconComponent
  variant?: keyof typeof variants
}

export function Tag({ children, icon: Icon, variant = 'outline' }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-muted-foreground',
        variants[variant],
      )}
    >
      {Icon ? <Icon className="size-3.5 shrink-0" /> : null}
      {children}
    </span>
  )
}
