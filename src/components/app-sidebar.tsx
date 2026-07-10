"use client"

import * as React from "react"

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
import { FileIcon, FolderGit2Icon } from "lucide-react"

type Repository = {
  name: string
  url: string
  language: string | null
  isFork: boolean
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
const forkedRepositories = repositories.filter((repository) => repository.isFork)

function RepositoryItem({ repository }: { repository: Repository }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild tooltip={repository.name}>
        <a href={repository.url} rel="noreferrer" target="_blank">
          <FolderGit2Icon />
          <span>{repository.name}</span>
        </a>
      </SidebarMenuButton>
      <SidebarMenuBadge>{repository.language ?? "repo"}</SidebarMenuBadge>
    </SidebarMenuItem>
  )
}

export function AppSidebar({
  activeFile,
  onSelectFile,
  ...props
}: AppSidebarProps) {
  return (
    <Sidebar {...props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>About</SidebarGroupLabel>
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
          <SidebarGroupLabel>Repositories</SidebarGroupLabel>
          <SidebarGroupContent>
            <p className="px-2 pb-2 text-xs leading-5 text-sidebar-foreground/60">
              Projetos em desenvolvimento e projetos de estudo sao mantidos em
              repositorios privados.
            </p>
            <SidebarMenu>
              {publicRepositories.map((repository) => (
                <RepositoryItem key={repository.name} repository={repository} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Forks</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {forkedRepositories.map((repository) => (
                <RepositoryItem key={repository.name} repository={repository} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
