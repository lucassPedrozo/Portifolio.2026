import type { ReactNode } from 'react'

import type { IconComponent } from '@/lib/tech-icons'
import { cn } from '@/lib/utils'

const tileSizes = {
  sm: 'size-7 [&_svg]:size-3.5',
  md: 'size-9 [&_svg]:size-4',
  lg: 'size-11 [&_svg]:size-5',
}

type IconTileProps = {
  icon: IconComponent
  size?: keyof typeof tileSizes
  className?: string
}

// Brand-tinted square that anchors a heading or card; accepts Lucide icons and brand logos.
export function IconTile({ icon: Icon, size = 'md', className }: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-md border border-brand/25 bg-brand/10 text-brand-ink',
        tileSizes[size],
        className,
      )}
    >
      <Icon />
    </span>
  )
}

type SectionHeadingProps = {
  icon: IconComponent
  eyebrow: ReactNode
  title: ReactNode
}

export function SectionHeading({ icon, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-3">
      <IconTile icon={icon} size="lg" />
      <div>
        <p className="text-sm font-medium text-muted-foreground">{eyebrow}</p>
        <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
      </div>
    </div>
  )
}

type CardTitleProps = {
  icon: IconComponent
  children: ReactNode
}

export function CardTitle({ icon, children }: CardTitleProps) {
  return (
    <h2 className="flex items-center gap-2.5 text-lg font-semibold tracking-normal">
      <IconTile icon={icon} size="sm" />
      {children}
    </h2>
  )
}
