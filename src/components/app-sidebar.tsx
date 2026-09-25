import * as React from 'react'
import { ChevronDownIcon, FileIcon, FolderGit2Icon, GlobeIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SiGithub } from 'react-icons/si'

import { NavUser } from '@/components/nav-user'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import { site } from '@/config/site'
import { projects } from '@/content/projects'
import { developedSites, getSiteUrl } from '@/content/sites'
import { Link } from '@/lib/router'
import { getPagePath, pages, type Language, type PageId } from '@/lib/routes'
import { getTechIcon } from '@/lib/tech-icons'
import { cn } from '@/lib/utils'

// Repositories come from the project list, so a new public project shows up here too.
const repositories = projects.flatMap((project) =>
  'repository' in project
    ? [
        {
          name: project.repository.split('/').pop() ?? project.repository,
          url: project.repository,
          language: project.language,
        },
      ]
    : [],
)

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  activePage: PageId | 'notFound'
  lang: Language
}

export function AppSidebar({ activePage, lang, ...props }: AppSidebarProps) {
  const { t } = useTranslation()
  const { isMobile, setOpenMobile } = useSidebar()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [canScrollDown, setCanScrollDown] = React.useState(false)

  const updateCanScrollDown = React.useCallback(() => {
    const content = contentRef.current

    if (!content) {
      setCanScrollDown(false)
      return
    }

    setCanScrollDown(content.scrollTop + content.clientHeight < content.scrollHeight - 1)
  }, [])

  React.useEffect(() => {
    const content = contentRef.current

    if (!content) {
      return
    }

    updateCanScrollDown()

    const resizeObserver = new ResizeObserver(updateCanScrollDown)
    resizeObserver.observe(content)

    for (const child of Array.from(content.children)) {
      resizeObserver.observe(child)
    }

    window.addEventListener('resize', updateCanScrollDown)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateCanScrollDown)
    }
  }, [updateCanScrollDown, t])

  const closeOnMobile = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <Sidebar {...props}>
      <SidebarContent ref={contentRef} onScroll={updateCanScrollDown}>
        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.about')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {pages.map((page) => (
                <SidebarMenuItem key={page.id}>
                  <SidebarMenuButton asChild isActive={page.id === activePage}>
                    <Link
                      aria-current={page.id === activePage ? 'page' : undefined}
                      href={getPagePath(page.id, lang)}
                      onClick={closeOnMobile}
                    >
                      <FileIcon />
                      {page.file}
                    </Link>
                  </SidebarMenuButton>
                  <SidebarMenuBadge className="font-normal text-sidebar-foreground/55">
                    {t(`nav.${page.id}`)}
                  </SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.repositories')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <p className="px-2 pb-2 text-xs leading-5 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
              {t('sidebar.privateNote')}
            </p>
            <SidebarMenu>
              {repositories.map((repository) => {
                const LanguageIcon =
                  (repository.language && getTechIcon(repository.language)) || FolderGit2Icon

                return (
                  <SidebarMenuItem key={repository.url}>
                    <SidebarMenuButton asChild tooltip={repository.name}>
                      <a href={repository.url} rel="noreferrer" target="_blank">
                        <LanguageIcon />
                        <span>{repository.name}</span>
                      </a>
                    </SidebarMenuButton>
                    {repository.language ? (
                      <SidebarMenuBadge>{repository.language}</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                )
              })}
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className="text-sidebar-foreground/70"
                  tooltip={t('sidebar.viewAll')}
                >
                  <a href={site.github.url} rel="noreferrer" target="_blank">
                    <SiGithub />
                    <span>{t('sidebar.viewAll')}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Collapsible className="group/sites">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="w-full hover:text-sidebar-foreground">
                {t('sidebar.websites')}
                <span className="ml-1.5 text-sidebar-foreground/50 tabular-nums">
                  {developedSites.length}
                </span>
                <ChevronDownIcon className="ml-auto transition-transform group-data-[state=open]/sites:rotate-180" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {developedSites.map((item) => (
                    <SidebarMenuItem key={item.domain}>
                      <SidebarMenuButton asChild tooltip={item.domain}>
                        <a href={getSiteUrl(item)} rel="noreferrer" target="_blank">
                          <GlobeIcon />
                          <span>{item.domain}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>
      <SidebarFooter>
        <div
          aria-hidden="true"
          className={cn(
            '-mx-2 -mt-10 flex h-10 items-end justify-center bg-gradient-to-b from-transparent via-sidebar/80 to-sidebar pb-1 text-sidebar-foreground/45 backdrop-blur-[2px] transition-opacity duration-300 group-data-[collapsible=icon]:hidden',
            canScrollDown ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          <ChevronDownIcon className="animate-scroll-hint size-4" />
        </div>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
