// 'use client'

import { Suspense } from "react"
import Link from 'next/link'
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarHeader,
    SidebarFooter,
} from "@/components/ui/sidebar"
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable"
import { routes } from '@/lib/routes'
import BriefDialog from "../briefs/BriefDialog"
import { GetCurrentResource } from "@/lib/current-resource"
import { canCreateBrief } from "@/lib/role-permissions"
import { Button } from "../ui/button"
import { Separator } from "../ui/separator"
import Profile from './Profile'
import { prisma } from "@/lib/prisma"

// export const instant = false

export default async function AppSidebar() {
    const resource = await GetCurrentResource()
    const [resources, customers] = await Promise.all([
        prisma.resource.findMany({ select: { id: true, firstName: true, lastName: true, position: true } }),
        prisma.customer.findMany({ select: { id: true, name: true } })
    ])

    const rolePermission = canCreateBrief(resource)
    const items: { title: string, path: string, tsx?: React.ReactNode }[] = [
        { title: "Jobs", path: routes.jobs(), tsx: <BriefDialog resources={resources} customers={customers} /> },
        { title: "Accounts", path: routes.customers() },
        { title: "Resources", path: routes.resources() }
    ]

    return (
        <Suspense>
            <Sidebar className="border-r-2 border-accent">
                <SidebarHeader className="border-b-4 dark:border-white border-black pb-3">
                    <Profile
                        picture={resource?.picture ?? ''}
                        firstName={resource?.firstName ?? ''}
                        lastName={resource?.lastName ?? ''}
                        email={resource?.email ?? ''}
                        position={resource?.position ?? null}
                    />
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
                                    {rolePermission && item.tsx}
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
                <Separator />
                <SidebarFooter>
                    <SidebarGroup>
                        {resource
                            ?
                            (<Button>
                                <Link href={routes.signIn()}>
                                    Log Out
                                </Link>
                            </Button>)
                            :
                            (<Button>
                                <Link href={routes.signUp()}>
                                    Sign Up
                                </Link>
                            </Button>)
                        }
                    </SidebarGroup>
                </SidebarFooter>
            </Sidebar>
        </Suspense>
    )
}
