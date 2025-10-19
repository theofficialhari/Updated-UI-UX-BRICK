import type React from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { IconBolt } from "@tabler/icons-react"

export default function WorkflowsPage() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col items-center justify-center p-6">
          <div className="text-center space-y-4">
            <IconBolt className="mx-auto size-16 text-muted-foreground" />
            <h1 className="text-2xl font-bold">Workflows</h1>
            <p className="text-muted-foreground">Visual automation builder coming soon</p>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
