
'use client'

import { Suspense } from "react"
import Link from 'next/link'
import { useParams } from "next/navigation"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarHeader,
} from "@/components/ui/sidebar"
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable"
import { routes, navigationRoutes } from '@/lib/routes'
import AddBrief from "./briefs/AddBriefForm"

export const instant = false

const items: { title: string, path: string, tsx?: React.ReactNode }[] = [
    { title: "Jobs", path: "/jobs", tsx: <AddBrief /> },
    { title: "Accounts", path: "/accounts" },
    { title: "Resources", path: "/resources" },
]

export function Brand() {
    const { brand } = useParams()

    return <Suspense fallback="Loading...">{brand}</Suspense>
}

export default function AppSidebar() {
    const { brand } = useParams()

    return (
        <Suspense>
            <Sidebar className="border-r-2 border-accent">
                <SidebarHeader>
                    <Link href={routes.home()} prefetch>
                        <h1>Welcome!</h1>
                    </Link>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarMenu className="space-y-2">
                            {items.map(item => (
                                <SidebarMenuItem key={item.path} className="flex flex-row items-center gap-2 font-roboto">
                                    <SidebarMenuButton asChild>
                                        <Link href={item.path}>
                                            {item.title}
                                        </Link>
                                    </SidebarMenuButton>
                                    {item.tsx && item.tsx}
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
            </Sidebar>
        </Suspense>
    )
}
