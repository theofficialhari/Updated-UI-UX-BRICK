"use client"

import type * as React from "react"
import {
  IconLock,
  IconUsers as IconUsersConnected,
  IconArchive,
  IconFileText,
  IconChartBar,
  IconPresentation,
  IconHelp,
  IconSearch,
  IconSettings,
  IconBuilding,
  IconLayoutGrid,
  IconSparkles,
  IconBolt,
  IconUsers,
  IconDots,
  IconChecklist,
  IconAlertTriangle,
  IconCalendar,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Pulse",
      url: "/pulse",
      icon: IconLayoutGrid,
    },
    {
      title: "Assistant",
      url: "/assistant",
      icon: IconSparkles,
      isActive: true,
      items: [
        {
          title: "Documents",
          url: "/assistant/documents",
          icon: IconFileText,
        },
        {
          title: "Underwriting",
          url: "/assistant/underwriting",
          icon: IconChartBar,
        },
        {
          title: "Presentation",
          url: "/assistant/presentation",
          icon: IconPresentation,
        },
      ],
    },
    {
      title: "Research",
      url: "/research",
      icon: IconSearch,
    },
    {
      title: "Workflows",
      url: "/workflows",
      icon: IconBolt,
    },
    {
      title: "Team",
      url: "/team",
      icon: IconUsers,
    },
  ],
  documents: [
    {
      name: "Secured",
      url: "/vault/secured",
      icon: IconLock,
    },
    {
      name: "Collaboration",
      url: "/vault/collaboration",
      icon: IconUsersConnected,
    },
    {
      name: "Archives",
      url: "/vault/archives",
      icon: IconArchive,
    },
  ],
  navSecondary: [
    {
      title: "More",
      url: "#",
      icon: IconDots,
      items: [
        {
          title: "Obligations",
          url: "/vault/obligations",
          icon: IconChecklist,
        },
        {
          title: "Risks",
          url: "/vault/risks",
          icon: IconAlertTriangle,
        },
        {
          title: "Critical Dates",
          url: "/vault/critical-dates",
          icon: IconCalendar,
        },
      ],
    },
    {
      title: "Settings",
      url: "/settings",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "/help",
      icon: IconHelp,
    },
    {
      title: "Search",
      url: "/search",
      icon: IconSearch,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
              <a href="/">
                <IconBuilding className="!size-5" />
                <span className="text-base font-semibold">Brick</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
