import { DownloadIcon, ExternalLinkIcon, EyeIcon, FileTextIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { site } from '@/config/site'
import type { Language } from '@/lib/routes'

type CvViewerDialogProps = {
  lang: Language
  size?: 'default' | 'sm'
  variant?: 'default' | 'outline' | 'secondary'
}

// Shows the CV PDF inside the site with the browser's own PDF viewer. Phone browsers do not
// render PDFs in a frame (Android shows nothing, iOS only the first page), so on small
// screens the dialog offers to open or download the file instead.
export function CvViewerDialog({
  lang,
  size = 'default',
  variant = 'outline',
}: CvViewerDialogProps) {
  const { t } = useTranslation()
  const pdf = site.cv[lang]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={size} type="button" variant={variant}>
          <EyeIcon />
          {t('cv.view')}
        </Button>
      </DialogTrigger>
      <DialogContent
        className="flex max-h-[calc(100dvh-2rem)] max-w-5xl flex-col"
        closeLabel={t('common.close')}
      >
        <DialogHeader>
          <DialogTitle>{t('cv.title')}</DialogTitle>
          <DialogDescription>{t('cv.description')}</DialogDescription>
        </DialogHeader>

        <iframe
          className="hidden h-[75vh] min-h-0 w-full rounded-md border bg-white sm:block"
          src={`${pdf}#view=FitH`}
          title={t('cv.title')}
        />
        <div className="flex flex-col items-center gap-3 rounded-md border bg-muted/40 px-6 py-10 text-center sm:hidden">
          <FileTextIcon className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">{t('cv.mobile')}</p>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <Button asChild size="sm" variant="outline">
            <a href={pdf} rel="noreferrer" target="_blank">
              <ExternalLinkIcon />
              {t('cv.openInNewTab')}
            </a>
          </Button>
          <Button asChild size="sm">
            <a download href={pdf}>
              <DownloadIcon />
              {t('readme.downloadCv')}
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
