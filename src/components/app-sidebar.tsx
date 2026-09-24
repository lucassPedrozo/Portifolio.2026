"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"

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
} from "@/components/ui/sidebar"
import { NavUser } from "@/components/nav-user"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDownIcon, FileIcon, FolderGit2Icon, GlobeIcon } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { developedSites, getSiteUrl } from "@/content/sites"
import { getPathByFile, type RouteFile } from "@/lib/routes"
import { getTechIcon } from "@/lib/tech-icons"
import { cn } from "@/lib/utils"

type Repository = {
  name: string
  url: string
  language: string
}

const files: Array<{ file: RouteFile; state: string }> = [
  { file: "README.md", state: "M" },
  { file: "projects.tsx", state: "U" },
  { file: "stacks.tsx", state: "M" },
  { file: "contacts.json", state: "U" },
]

// Curated list: only repositories worth opening. Forks and tutorial repos stay off.
const repositories: Repository[] = [
  {
    name: "Portifolio.2026",
    url: "https://github.com/lucassPedrozo/Portifolio.2026",
    language: "TS",
  },
  {
    name: "joinvix-footer",
    url: "https://github.com/lucassPedrozo/joinvix-footer",
    language: "PHP",
  },
  {
    name: "Calculator",
    url: "https://github.com/lucassPedrozo/Calculator",
    language: "JS",
  },
  {
    name: "Study-of-Physics",
    url: "https://github.com/lucassPedrozo/Study-of-Physics",
    language: "JS",
  },
  {
    name: "passwordApp",
    url: "https://github.com/lucassPedrozo/passwordApp",
    language: "JS",
  },
]

const githubProfileUrl = "https://github.com/lucassPedrozo"

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  activeFile: RouteFile
  onSelectFile: (file: RouteFile) => void
}

function RepositoryItem({ repository }: { repository: Repository }) {
  const LanguageIcon = getTechIcon(repository.language) ?? FolderGit2Icon

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild tooltip={repository.name}>
        <a href={repository.url} rel="noreferrer" target="_blank">
          <LanguageIcon />
          <span>{repository.name}</span>
        </a>
      </SidebarMenuButton>
      <SidebarMenuBadge>{repository.language}</SidebarMenuBadge>
    </SidebarMenuItem>
  )
}

export function AppSidebar({
  activeFile,
  onSelectFile,
  ...props
}: AppSidebarProps) {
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

    const hasHiddenContentBelow =
      content.scrollTop + content.clientHeight < content.scrollHeight - 1

    setCanScrollDown(hasHiddenContentBelow)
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

    window.addEventListener("resize", updateCanScrollDown)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("resize", updateCanScrollDown)
    }
  }, [updateCanScrollDown, t])

  return (
    <Sidebar {...props}>
      <SidebarContent ref={contentRef} onScroll={updateCanScrollDown}>
        <SidebarGroup>
          <SidebarGroupLabel>{t("sidebar.about")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {files.map((item) => (
                <SidebarMenuItem key={item.file}>
                  <SidebarMenuButton asChild isActive={item.file === activeFile}>
                    <a
                      href={getPathByFile(item.file)}
                      onClick={(event) => {
                        // Let modified clicks (new tab, etc.) behave like normal links.
                        if (
                          event.metaKey ||
                          event.ctrlKey ||
                          event.shiftKey ||
                          event.altKey ||
                          event.button !== 0
                        ) {
                          return
                        }

                        event.preventDefault()
                        onSelectFile(item.file)

                        if (isMobile) {
                          setOpenMobile(false)
                        }
                      }}
                    >
                      <FileIcon />
                      {item.file}
                    </a>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>{item.state}</SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t("sidebar.repositories")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <p className="px-2 pb-2 text-xs leading-5 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
              {t("sidebar.privateNote")}
            </p>
            <SidebarMenu>
              {repositories.map((repository) => (
                <RepositoryItem key={repository.name} repository={repository} />
              ))}
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className="text-sidebar-foreground/70"
                  tooltip={t("sidebar.viewAll")}
                >
                  <a href={githubProfileUrl} rel="noreferrer" target="_blank">
                    <SiGithub />
                    <span>{t("sidebar.viewAll")}</span>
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
                {t("sidebar.websites")}
                <span className="ml-1.5 text-sidebar-foreground/50 tabular-nums">
                  {developedSites.length}
                </span>
                <ChevronDownIcon className="ml-auto transition-transform group-data-[state=open]/sites:rotate-180" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {developedSites.map((site) => (
                    <SidebarMenuItem key={site.domain}>
                      <SidebarMenuButton asChild tooltip={site.domain}>
                        <a href={getSiteUrl(site)} rel="noreferrer" target="_blank">
                          <GlobeIcon />
                          <span>{site.domain}</span>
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
            "-mx-2 -mt-10 flex h-10 items-end justify-center bg-gradient-to-b from-transparent via-sidebar/80 to-sidebar pb-1 text-sidebar-foreground/45 backdrop-blur-[2px] transition-opacity duration-300 group-data-[collapsible=icon]:hidden",
            canScrollDown ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <ChevronDownIcon className="size-4 animate-scroll-hint" />
        </div>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
