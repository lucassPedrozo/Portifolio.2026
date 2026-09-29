import { Command } from 'cmdk'
import {
  DownloadIcon,
  EyeIcon,
  FileIcon,
  GlobeIcon,
  LanguagesIcon,
  Layers3Icon,
  MailIcon,
  SearchIcon,
  SunMoonIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiWhatsapp } from 'react-icons/si'
import { toast } from 'sonner'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { getWhatsAppUrl, site } from '@/config/site'
import { projects } from '@/content/projects'
import { developedSites, getSiteUrl } from '@/content/sites'
import { stacks } from '@/content/stacks'
import { copyText } from '@/lib/clipboard'
import { setLanguagePreference } from '@/lib/language-preference'
import { useRouter } from '@/lib/router'
import { getAlternatePath, getPagePath, pages, type Language } from '@/lib/routes'
import { getTechIcon, type IconComponent } from '@/lib/tech-icons'
import { toggleTheme } from '@/lib/theme'

// Accent-insensitive matching, so "experiencia" finds "experiência".
function normalize(value: string) {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

function filterItems(value: string, search: string, keywords: string[] = []) {
  const haystack = normalize(`${value} ${keywords.join(' ')}`)

  return normalize(search)
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term))
    ? 1
    : 0
}

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

type ItemProps = {
  value: string
  keywords?: string[]
  icon: IconComponent
  onSelect: () => void
  children: ReactNode
  hint?: string
}

function Item({ value, keywords, icon: Icon, onSelect, children, hint }: ItemProps) {
  return (
    <Command.Item
      className="flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-accent"
      keywords={keywords}
      onSelect={onSelect}
      value={value}
    >
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {hint ? <span className="shrink-0 text-xs text-muted-foreground">{hint}</span> : null}
    </Command.Item>
  )
}

const groupClassName =
  'mb-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground'

type CommandPaletteDialogProps = {
  lang: Language
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Loaded on demand by CommandPalette, so cmdk and the search index stay out of the
// initial bundle.
export default function CommandPaletteDialog({
  lang,
  open,
  onOpenChange,
}: CommandPaletteDialogProps) {
  const { t } = useTranslation()
  const { location, navigate } = useRouter()

  const run = (action: () => void) => {
    onOpenChange(false)
    action()
  }
  const otherLanguage: Language = lang === 'pt' ? 'en' : 'pt'

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent
        className="top-[12%] max-w-xl translate-y-0 gap-0 overflow-hidden p-0"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">{t('palette.title')}</DialogTitle>
        <DialogDescription className="sr-only">{t('palette.description')}</DialogDescription>
        <Command filter={filterItems} loop>
          <div className="flex items-center gap-2 border-b px-3">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <Command.Input
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              placeholder={t('palette.placeholder')}
            />
          </div>
          <Command.List className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2">
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              {t('palette.empty')}
            </Command.Empty>

            <Command.Group className={groupClassName} heading={t('palette.groups.pages')}>
              {pages.map((page) => (
                <Item
                  hint={t(`nav.${page.id}`)}
                  icon={FileIcon}
                  key={page.id}
                  keywords={[t(`nav.${page.id}`)]}
                  onSelect={() => run(() => navigate(getPagePath(page.id, lang)))}
                  value={`page ${page.file}`}
                >
                  {page.file}
                </Item>
              ))}
            </Command.Group>

            <Command.Group className={groupClassName} heading={t('palette.groups.projects')}>
              {projects.map((project) => {
                const name = t(`projects.items.${project.id}.name`)
                const stack = t(`projects.items.${project.id}.stack`, {
                  returnObjects: true,
                }) as string[]

                return (
                  <Item
                    hint={t(`projects.categories.${project.category}`)}
                    icon={getTechIcon(stack[0] ?? '') ?? Layers3Icon}
                    key={project.id}
                    keywords={[t(`projects.categories.${project.category}`), ...stack]}
                    onSelect={() =>
                      run(() => navigate(`${getPagePath('projects', lang)}#${project.id}`))
                    }
                    value={`project ${name}`}
                  >
                    {name}
                  </Item>
                )
              })}
            </Command.Group>

            <Command.Group className={groupClassName} heading={t('palette.groups.stacks')}>
              {stacks.map((stack) => {
                const name = t(`stacks.items.${stack.id}.name`)

                return (
                  <Item
                    hint={t(`stacks.levels.${stack.level}`)}
                    icon={getTechIcon(name) ?? Layers3Icon}
                    key={stack.id}
                    keywords={[t(`stacks.categories.${stack.category}`)]}
                    onSelect={() =>
                      run(() => navigate(`${getPagePath('stacks', lang)}#${stack.id}`))
                    }
                    value={`stack ${name}`}
                  >
                    {name}
                  </Item>
                )
              })}
            </Command.Group>

            <Command.Group className={groupClassName} heading={t('palette.groups.actions')}>
              <Item
                icon={SunMoonIcon}
                onSelect={() => run(toggleTheme)}
                value={`action ${t('palette.actions.toggleTheme')}`}
              >
                {t('palette.actions.toggleTheme')}
              </Item>
              <Item
                icon={LanguagesIcon}
                keywords={['english', 'português', 'idioma', 'language']}
                onSelect={() =>
                  run(() => {
                    setLanguagePreference(otherLanguage)
                    navigate(
                      `${getAlternatePath(location.pathname, otherLanguage)}${location.search}${location.hash}`,
                    )
                  })
                }
                value={`action ${t('palette.actions.switchLanguage')}`}
              >
                {t('palette.actions.switchLanguage')}
              </Item>
              <Item
                hint={site.email}
                icon={MailIcon}
                keywords={['email', 'e-mail']}
                onSelect={() =>
                  run(async () => {
                    if (await copyText(site.email)) {
                      toast.success(t('contacts.emailCopied'))
                    } else {
                      toast.error(t('common.copyFailed'))
                    }
                  })
                }
                value={`action ${t('palette.actions.copyEmail')}`}
              >
                {t('palette.actions.copyEmail')}
              </Item>
              <Item
                icon={DownloadIcon}
                keywords={['cv', 'pdf', 'resume', 'currículo']}
                onSelect={() =>
                  run(() => {
                    const link = document.createElement('a')

                    link.href = site.cv[lang]
                    link.download = ''
                    link.click()
                  })
                }
                value={`action ${t('palette.actions.downloadCv')}`}
              >
                {t('palette.actions.downloadCv')}
              </Item>
              <Item
                icon={EyeIcon}
                keywords={['cv', 'pdf', 'resume', 'currículo']}
                onSelect={() => run(() => openExternal(site.cv[lang]))}
                value={`action ${t('palette.actions.viewCv')}`}
              >
                {t('palette.actions.viewCv')}
              </Item>
              <Item
                icon={SiWhatsapp}
                onSelect={() =>
                  run(() => openExternal(getWhatsAppUrl(t('contacts.whatsappMessage'))))
                }
                value={`action ${t('palette.actions.whatsapp')}`}
              >
                {t('palette.actions.whatsapp')}
              </Item>
              <Item
                icon={FaLinkedin}
                onSelect={() => run(() => openExternal(site.linkedin.url))}
                value={`action ${t('palette.actions.linkedin')}`}
              >
                {t('palette.actions.linkedin')}
              </Item>
              <Item
                icon={SiGithub}
                onSelect={() => run(() => openExternal(site.github.url))}
                value={`action ${t('palette.actions.github')}`}
              >
                {t('palette.actions.github')}
              </Item>
            </Command.Group>

            <Command.Group className={groupClassName} heading={t('palette.groups.sites')}>
              {developedSites.map((item) => (
                <Item
                  hint={t(`projects.sites.platforms.${item.platform}`)}
                  icon={GlobeIcon}
                  key={item.domain}
                  keywords={[item.platform, 'site']}
                  onSelect={() => run(() => openExternal(getSiteUrl(item)))}
                  value={`site ${item.domain}`}
                >
                  {item.domain}
                </Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
