import * as React from 'react'
import { AppWindowIcon, ChevronDownIcon, FileIcon, FolderGit2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SiGithub, SiWordpress } from 'react-icons/si'
import repositories from 'virtual:github-repositories'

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
import { groupRepositories } from '@/content/repositories'
import { developedSites, getSitesByPlatform, getSiteUrl, type SitePlatform } from '@/content/sites'
import { Link } from '@/lib/router'
import { formatDate } from '@/lib/dates'
import { getPagePath, pages, type Language, type PageId } from '@/lib/routes'
import { getTechIcon, type IconComponent } from '@/lib/tech-icons'
import { cn } from '@/lib/utils'

const platformIcons: Record<SitePlatform, IconComponent> = {
  wordpress: SiWordpress,
  spa: AppWindowIcon,
}

const repositoryGroups = groupRepositories(repositories)

// Short badges for GitHub's language names; anything else is shown as GitHub names it.
const languageBadges: Record<string, string> = {
  TypeScript: 'TS',
  JavaScript: 'JS',
  Python: 'PY',
}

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
            {repositoryGroups.map((group) => (
              <div key={group.id}>
                <p className="flex items-center gap-1.5 px-2 pt-2 pb-1 text-xs font-medium text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
                  {t(`sidebar.repositoryGroups.${group.id}`)}
                  <span className="font-normal text-sidebar-foreground/45 tabular-nums">
                    {group.repositories.length}
                  </span>
                </p>
                <SidebarMenu>
                  {group.repositories.map((repository) => {
                    const LanguageIcon =
                      (repository.language && getTechIcon(repository.language)) || FolderGit2Icon
                    const updated = formatDate(repository.pushedAt, lang, 'compact')

                    return (
                      <SidebarMenuItem key={repository.url}>
                        {/* Room on the right for the language badge, so the dates line up. */}
                        <SidebarMenuButton
                          asChild
                          className="pr-12"
                          tooltip={repository.description ?? repository.name}
                        >
                          <a href={repository.url} rel="noreferrer" target="_blank">
                            <LanguageIcon />
                            <span className="min-w-0 truncate">{repository.name}</span>
                            {updated ? (
                              <time
                                className="ml-auto shrink-0 text-xs text-sidebar-foreground/50 tabular-nums group-data-[collapsible=icon]:hidden"
                                dateTime={repository.pushedAt}
                              >
                                {updated}
                              </time>
                            ) : null}
                          </a>
                        </SidebarMenuButton>
                        {repository.language ? (
                          <SidebarMenuBadge>
                            {languageBadges[repository.language] ?? repository.language}
                          </SidebarMenuBadge>
                        ) : null}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </div>
            ))}
            <SidebarMenu className="mt-1">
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
                {getSitesByPlatform().map((group) => {
                  const PlatformIcon = platformIcons[group.platform]

                  return (
                    <div key={group.platform}>
                      <p className="flex items-center gap-1.5 px-2 pt-2 pb-1 text-xs font-medium text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
                        {t(`projects.sites.platforms.${group.platform}`)}
                        <span className="font-normal text-sidebar-foreground/45 tabular-nums">
                          {group.sites.length}
                        </span>
                      </p>
                      <SidebarMenu>
                        {group.sites.map((item) => (
                          <SidebarMenuItem key={item.domain}>
                            <SidebarMenuButton asChild tooltip={item.domain}>
                              <a href={getSiteUrl(item)} rel="noreferrer" target="_blank">
                                <PlatformIcon />
                                <span>{item.domain}</span>
                              </a>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </div>
                  )
                })}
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
