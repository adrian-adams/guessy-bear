import { Suspense } from "react"
import { ModeToggle } from "./ModeToggle"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "./ui/sidebar"
import { type LucideIcon, ClipboardCheck, HourglassCog, CalendarArrowUp } from "lucide-react"
import { jobs } from "@/lib/test-data/jobs"

export default function TopMenu() {
    return (
        <header className="flex flex-row items-center justify-between gap-10 border-b p-4 h-20 bg-accent w-full z-10">
            <SidebarTrigger />
            <section className="flex flex-row justify-start gap-6 flex-1">
                <Indicator
                    icon={ClipboardCheck}
                    title='Jobs'
                    total={jobs.length}
                />
                <Separator orientation="vertical" />
                <Indicator
                    icon={HourglassCog}
                    title='Total Time'
                    total={jobs.length}
                />
                <Separator orientation="vertical" />
                <Indicator
                    icon={CalendarArrowUp}
                    title='Latest Job Due'
                    total='31 December 2026'
                />
            </section>
            <ModeToggle />
        </header>
    )
}

type IndicatorProps = {
    icon: LucideIcon
    title: string
    total: number | string
}

function Indicator({ icon: Icon, title, total }: IndicatorProps) {
    return (
        <div className="flex flex-row justify-center items-center gap-2 py-2 px-4 rounded-md ring-2 ring-foreground dark:ring-accent-foreground">
            <Icon className="size-4.5" />
            <p className="text-[clamp(0.75rem,8.3vw,1rem)]">{title}:</p>
            <p className="text-[clamp(0.75rem,8.3vw,1rem)] font-bold">{total}</p>
        </div>
    )
}
