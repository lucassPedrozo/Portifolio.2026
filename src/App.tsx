import { useState } from 'react'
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
import { ContactsPage } from '@/pages/contacts-page'
import { ProjectsPage } from '@/pages/projects-page'
import { ReadmePage } from '@/pages/readme-page'
import { StacksPage } from '@/pages/stacks-page'

function App() {
  const [activeFile, setActiveFile] = useState('README.md')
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

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar activeFile={activeFile} onSelectFile={setActiveFile} />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">Portifolio.2026</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>{activeFile}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="ml-auto flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </header>
          {activePage}
        </SidebarInset>
        <ExternalLinkDialog />
      </SidebarProvider>
    </TooltipProvider>
  )
}

export default App
