import { CheckIcon, CopyIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { copyText } from '@/lib/clipboard'
import { cn } from '@/lib/utils'

type CopyButtonProps = {
  value: string
  label: string
  successMessage: string
  className?: string
}

export function CopyButton({ value, label, successMessage, className }: CopyButtonProps) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) {
      return
    }

    const timeout = window.setTimeout(() => setCopied(false), 2000)

    return () => window.clearTimeout(timeout)
  }, [copied])

  return (
    <Button
      aria-label={label}
      className={cn('shrink-0 text-muted-foreground hover:text-foreground', className)}
      onClick={async () => {
        if (await copyText(value)) {
          setCopied(true)
          toast.success(successMessage)
        } else {
          toast.error(t('common.copyFailed'))
        }
      }}
      size="icon-sm"
      title={label}
      type="button"
      variant="ghost"
    >
      {copied ? <CheckIcon className="text-emerald-600 dark:text-emerald-400" /> : <CopyIcon />}
    </Button>
  )
}
