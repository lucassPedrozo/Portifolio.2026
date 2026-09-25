import { ArrowUpIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function BackToTop() {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 800)

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <Button
      aria-hidden={!visible}
      aria-label={t('common.backToTop')}
      className={cn(
        'fixed right-4 bottom-4 z-30 rounded-full shadow-md transition-opacity duration-200',
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
      onClick={() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      }}
      size="icon"
      tabIndex={visible ? 0 : -1}
      title={t('common.backToTop')}
      type="button"
      variant="outline"
    >
      <ArrowUpIcon />
    </Button>
  )
}
