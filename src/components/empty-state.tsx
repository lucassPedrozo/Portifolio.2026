import { SearchXIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

type EmptyStateProps = {
  message: string
  actionLabel: string
  onAction: () => void
}

export function EmptyState({ message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="animate-rise-in col-span-full flex flex-col items-center gap-4 rounded-lg border border-dashed px-6 py-16 text-center">
      <div className="flex size-10 items-center justify-center rounded-md border bg-muted text-muted-foreground">
        <SearchXIcon className="size-5" />
      </div>
      <p className="max-w-sm text-sm leading-6 text-muted-foreground">{message}</p>
      <Button onClick={onAction} size="sm" type="button" variant="outline">
        {actionLabel}
      </Button>
    </div>
  )
}
