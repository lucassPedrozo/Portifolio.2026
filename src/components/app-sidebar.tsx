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
} from "@/components/ui/sidebar"
import { NavUser } from "@/components/nav-user"
import {
  ChevronDownIcon,
  FileIcon,
  FolderGit2Icon,
  GlobeIcon,
  InfoIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type Repository = {
  name: string
  url: string
  language: string | null
  isFork: boolean
}

type DevelopedSite = {
  name: string
  url: string
  label: string
  note: string
}

const data = {
  changes: [
    {
      file: "README.md",
      state: "M",
    },
    {
      file: "projects.tsx",
      state: "U",
    },
    {
      file: "stacks.tsx",
      state: "M",
    },
    {
      file: "contacts.json",
      state: "U",
    },
  ],
}

const repositories: Repository[] = [
  {
    name: "joinvix-footer",
    url: "https://github.com/lucassPedrozo/joinvix-footer",
    language: "PHP",
    isFork: false,
  },
  {
    name: "ciencia-da-computacao",
    url: "https://github.com/lucassPedrozo/ciencia-da-computacao",
    language: null,
    isFork: true,
  },
  {
    name: "Programming-Books",
    url: "https://github.com/lucassPedrozo/Programming-Books",
    language: null,
    isFork: true,
  },
  {
    name: "BibliotecaDev",
    url: "https://github.com/lucassPedrozo/BibliotecaDev",
    language: null,
    isFork: true,
  },
  {
    name: "aprenda-go",
    url: "https://github.com/lucassPedrozo/aprenda-go",
    language: null,
    isFork: true,
  },
  {
    name: "skills-introduction-to-github",
    url: "https://github.com/lucassPedrozo/skills-introduction-to-github",
    language: null,
    isFork: false,
  },
  {
    name: "introduction-to-github",
    url: "https://github.com/lucassPedrozo/introduction-to-github",
    language: null,
    isFork: true,
  },
  {
    name: "pedrozo.dev.br",
    url: "https://github.com/lucassPedrozo/pedrozo.dev.br",
    language: null,
    isFork: false,
  },
  {
    name: "landingPage",
    url: "https://github.com/lucassPedrozo/landingPage",
    language: "HTML",
    isFork: false,
  },
  {
    name: "exercices_C",
    url: "https://github.com/lucassPedrozo/exercices_C",
    language: null,
    isFork: false,
  },
  {
    name: "Calculator",
    url: "https://github.com/lucassPedrozo/Calculator",
    language: "HTML",
    isFork: false,
  },
  {
    name: "passwordApp",
    url: "https://github.com/lucassPedrozo/passwordApp",
    language: "JavaScript",
    isFork: false,
  },
  {
    name: "lucassPedrozo",
    url: "https://github.com/lucassPedrozo/lucassPedrozo",
    language: null,
    isFork: false,
  },
  {
    name: "Study-of-Physics",
    url: "https://github.com/lucassPedrozo/Study-of-Physics",
    language: "JavaScript",
    isFork: false,
  },
  {
    name: "ye",
    url: "https://github.com/lucassPedrozo/ye",
    language: "CSS",
    isFork: false,
  },
]

const developedSites: DevelopedSite[] = [
  {
    name: "pedrozo.dev.br",
    url: "https://pedrozo.dev.br",
    label: "Portfolio",
    note: "Dominio pessoal usado como presenca publica e vitrine profissional.",
  },
  {
    name: "landingPage",
    url: "https://lucasspedrozo.github.io/landingPage/",
    label: "GitHub Pages",
    note: "Landing page publica desenvolvida como estudo de publicacao, estrutura e apresentacao web.",
  },
  {
    name: "Portifolio.2026",
    url: "https://github.com/lucassPedrozo/Portifolio.2026",
    label: "React",
    note: "Portfolio atual em formato de repositorio, com paginas de perfil, projetos, stacks e contatos.",
  },
  {
    name: "dimasmoveis.com.br",
    url: "https://dimasmoveis.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "clarapanificadora.com.br",
    url: "https://clarapanificadora.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "inventario.luanafreitasadv.com.br",
    url: "https://inventario.luanafreitasadv.com.br",
    label: "Landing page",
    note: "Pagina publica desenvolvida ou mantida como referencia de portfolio.",
  },
  {
    name: "maiton.com.br",
    url: "https://maiton.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "raaschvisual.com.br",
    url: "https://raaschvisual.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "rtc.ind.br",
    url: "https://rtc.ind.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "recapta.com.br",
    url: "https://recapta.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "lp.novaesvieiraprojetos.com.br",
    url: "https://lp.novaesvieiraprojetos.com.br",
    label: "Landing page",
    note: "Pagina publica desenvolvida ou mantida como referencia de portfolio.",
  },
  {
    name: "giramar.com.br",
    url: "https://giramar.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "rdcopias.com.br",
    url: "https://rdcopias.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "rdprinttech.com.br",
    url: "https://rdprinttech.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "translodetransportes.com.br",
    url: "https://translodetransportes.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "barbeariaconfraria.com.br",
    url: "https://barbeariaconfraria.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "instiel.com",
    url: "https://instiel.com",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "hidraucar.com",
    url: "https://hidraucar.com",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "topfer.ind.br",
    url: "https://topfer.ind.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "indenizedpvat.com.br",
    url: "https://indenizedpvat.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "actusjoinville.com.br",
    url: "https://actusjoinville.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "dcarvalhos.com.br",
    url: "https://dcarvalhos.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "cooperpoalog.com.br",
    url: "https://cooperpoalog.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "adamocozinhabrasileira.com.br",
    url: "https://adamocozinhabrasileira.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
  {
    name: "iconeodontologiajoinville.com.br",
    url: "https://iconeodontologiajoinville.com.br",
    label: "Site institucional",
    note: "Site publico desenvolvido ou mantido como referencia de portfolio.",
  },
]

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  activeFile: string
  onSelectFile: (file: string) => void
}

const selectableFiles = new Set([
  "README.md",
  "contacts.json",
  "projects.tsx",
  "stacks.tsx",
])

const publicRepositories = repositories.filter((repository) => !repository.isFork)

function RepositoryItem({ repository }: { repository: Repository }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild className="pr-20" tooltip={repository.name}>
        <a href={repository.url} rel="noreferrer" target="_blank">
          <FolderGit2Icon />
          <span className="min-w-0">{repository.name}</span>
        </a>
      </SidebarMenuButton>
      <SidebarMenuBadge className="max-w-16 truncate">
        {repository.language ?? "repo"}
      </SidebarMenuBadge>
    </SidebarMenuItem>
  )
}

function DevelopedSiteItem({ site }: { site: DevelopedSite }) {
  return (
    <SidebarMenuItem>
      <div className="grid grid-cols-[minmax(0,1fr)_1.75rem] items-start gap-1">
        <SidebarMenuButton
          asChild
          className="h-auto min-w-0 items-start py-2"
          tooltip={site.name}
        >
          <a href={site.url} rel="noreferrer" target="_blank">
            <GlobeIcon className="mt-0.5" />
            <span className="grid min-w-0 gap-0.5">
              <span className="truncate">{site.name}</span>
              <span className="truncate text-[11px] font-normal text-sidebar-foreground/55">
                {site.label}
              </span>
            </span>
          </a>
        </SidebarMenuButton>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              aria-label={`Observacoes sobre ${site.name}`}
              className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-md text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-hidden"
              type="button"
            >
              <InfoIcon className="size-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <span>{site.note}</span>
          </TooltipContent>
        </Tooltip>
      </div>
    </SidebarMenuItem>
  )
}

export function AppSidebar({
  activeFile,
  onSelectFile,
  ...props
}: AppSidebarProps) {
  const { t } = useTranslation()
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
    <TooltipProvider>
      <Sidebar {...props}>
      <SidebarContent ref={contentRef} onScroll={updateCanScrollDown}>
        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.about')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.changes.map((item, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton
                    isActive={item.file === activeFile}
                    onClick={() => {
                      if (selectableFiles.has(item.file)) {
                        onSelectFile(item.file)
                      }
                    }}
                  >
                    <FileIcon />
                    {item.file}
                  </SidebarMenuButton>
                  <SidebarMenuBadge>{item.state}</SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.repositories')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <p className="px-2 pb-2 text-xs leading-5 text-sidebar-foreground/60">
              {t('sidebar.privateNote')}
            </p>
            <SidebarMenu>
              {publicRepositories.map((repository) => (
                <RepositoryItem key={repository.name} repository={repository} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar.websites')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <p className="px-2 pb-2 text-xs leading-5 text-sidebar-foreground/60">
              {t('sidebar.websitesNote')}
            </p>
            <SidebarMenu>
              {developedSites.map((site) => (
                <DevelopedSiteItem key={site.name} site={site} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
    </TooltipProvider>
  )
}
