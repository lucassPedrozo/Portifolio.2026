import { FileTextIcon } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { SiGithub } from 'react-icons/si'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const ReadmeContent = lazy(() => import('@/components/readme-content'))

type ReadmeDialogProps = {
  projectName: string
  repository: string
  branch: string
}

export function ReadmeDialog({ projectName, repository, branch }: ReadmeDialogProps) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" type="button" variant="outline">
          <FileTextIcon className="size-4" />
          {t('projects.readme.open')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl" closeLabel={t('common.close')}>
        <DialogHeader>
          <DialogTitle>{projectName}/README.md</DialogTitle>
          <DialogDescription>{t('projects.readme.description')}</DialogDescription>
        </DialogHeader>

        <div className="max-h-[60vh] overflow-y-auto rounded-md border bg-background/40 p-5">
          <Suspense
            fallback={
              <p className="text-sm text-muted-foreground">{t('projects.readme.loading')}</p>
            }
          >
            <ReadmeContent
              branch={branch}
              repository={repository}
              unavailableLabel={t('projects.readme.unavailable')}
            />
          </Suspense>
        </div>

        <div className="flex justify-end">
          <Button asChild size="sm" variant="ghost">
            <a href={`${repository}#readme`} rel="noreferrer" target="_blank">
              <SiGithub className="size-4" />
              {t('projects.readme.openOnGitHub')}
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
