import { notFound, redirect } from 'next/navigation'
import JobTabs from '@/components/tabs/JobTabs'
import BriefTab from '@/components/tabs/BriefTab'
import AssetTab from '@/components/tabs/AssetTab'
import ChatTab from '@/components/tabs/ChatTab'
import { GetJobWithID } from '@/lib/queries/jobs'
import { routes } from '@/lib/routes'
import { type Route } from 'next'
import EditBriefButton from "@/components/briefs/EditBriefButton"
import { prisma } from '@/lib/prisma'
import BriefDialog from '@/components/briefs/BriefDialog'
import { BriefInput } from '@/actions/jobs'

const validTabs = ['brief', 'assets', 'chat']

export default async function page({
    params,
    searchParams
}: {
    params: Promise<{ slug: string }>,
    searchParams: Promise<{ tab?: string }>
}) {
    const { slug } = await params
    const { tab } = await searchParams

    const currentTab = tab && validTabs.includes(tab) ? tab : 'brief'
    const id = slug.split('-').pop()
    const job = await GetJobWithID(Number(id))

    if (!job) {
        return notFound()
    }

    const jobToEdit: BriefInput & { id: number } = {
        id: job.id,
        title: job.title,
        customerId: job.customerId,
        resourceIds: job.resources.map(res => res.id),
        dueDate: job.dueDate,
        brief: job.brief as BriefInput['brief']
    }

    const [resources, customers] = await Promise.all([
        prisma.resource.findMany({
            select: { id: true, firstName: true, lastName: true, position: true },
            orderBy: { firstName: 'asc' }
        }),
        prisma.customer.findMany({
            select: { id: true, name: true },
            orderBy: { name: 'asc' }
        })
    ])

    const correctUrl = routes.brief(job.title, job.id)

    if (`/jobs/${slug}` !== correctUrl) {
        redirect(tab ? `${correctUrl}?tab=${currentTab}` as Route : correctUrl)
    }

    const briefTab = (<BriefTab {...job} />)
    const assetTab = (<AssetTab />)
    const chatTab = (<ChatTab />)

    return (
        <JobTabs
            currentTab={currentTab}
            brief={briefTab}
            assets={assetTab}
            chat={chatTab}
            edit={<BriefDialog job={jobToEdit} resources={resources} customers={customers} />}
        />
    )
}
