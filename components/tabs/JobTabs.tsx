'use client'

import { type ReactNode } from "react"
import { useRouter, usePathname } from 'next/navigation'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from "../ui/separator"
import BackButton from "../BackButton"
import { Button } from '@/components/ui/button'
import { Pencil } from "lucide-react"

type JobTabsProps = {
    currentTab: string
    brief: ReactNode
    assets: ReactNode
    chat: ReactNode
}

export default function JobTabs({ currentTab, brief, assets, chat }: JobTabsProps) {
    const router = useRouter()
    const pathname = usePathname()
    const role = "Account Manager"

    function handleTabChange(tab: string) {
        router.replace(`${pathname}?tab=${tab}`, { scroll: false })
    }

    const jobTabs: { value: string, label: string, tsx: ReactNode }[] = [
        { value: 'brief', label: 'Brief', tsx: brief },
        { value: 'assets', label: 'Assets', tsx: assets },
        { value: 'chat', label: 'Chat', tsx: chat }
    ]

    return (
        <Tabs value={currentTab} onValueChange={handleTabChange}>
            <div className="flex flex-row items-center gap-4">
                <BackButton href='/jobs' />
                <TabsList className="p-4.5">
                    {jobTabs.map(job => (
                        <TabsTrigger key={job.value} value={job.value} className="font-roboto text-md px-2 py-3 mx-1">
                            {job.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
                {role === "Account Manager" &&
                    <Button>
                        <Pencil />
                        Edit brief
                    </Button>
                }
            </div>
            <Separator />
            {jobTabs.map(job => (
                <TabsContent key={job.value} value={job.value}>
                    {job.tsx}
                </TabsContent>
            ))}
        </Tabs>
    )
}
