import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { AppSidebar } from '@/components/app-sidebar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ExternalLinkDialog } from '@/components/external-link-dialog'
import { LanguageToggle } from '@/components/language-toggle'
import { ThemeToggle } from '@/components/theme-toggle'
import { routes, useActiveFile } from '@/lib/routes'
import { ContactsPage } from '@/pages/contacts-page'
import { ProjectsPage } from '@/pages/projects-page'
import { ReadmePage } from '@/pages/readme-page'
import { StacksPage } from '@/pages/stacks-page'

function App() {
  const { t, i18n } = useTranslation()
  const [activeFile, navigate] = useActiveFile()
  const activePage =
    activeFile === 'contacts.json' ? (
      <ContactsPage />
    ) : activeFile === 'projects.tsx' ? (
      <ProjectsPage />
    ) : activeFile === 'stacks.tsx' ? (
      <StacksPage />
    ) : (
      <ReadmePage />
    )

  useEffect(() => {
    const route = routes.find((item) => item.file === activeFile)

    if (route) {
      document.title = t(route.titleKey)
    }
  }, [activeFile, i18n.resolvedLanguage, t])

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar activeFile={activeFile} onSelectFile={navigate} />
        <SidebarInset>
          <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink
                    href="/"
                    onClick={(event) => {
                      event.preventDefault()
                      navigate('README.md')
                    }}
                  >
                    Portfolio.2026
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage
                    key={activeFile}
                    className="animate-in fade-in slide-in-from-left-1 duration-300"
                  >
                    {activeFile}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="ml-auto flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </header>
          <div
            key={activeFile}
            className="animate-page-in @container/main flex flex-1 flex-col"
          >
            {activePage}
          </div>
        </SidebarInset>
        <ExternalLinkDialog />
      </SidebarProvider>
    </TooltipProvider>
  )
}

export default App
