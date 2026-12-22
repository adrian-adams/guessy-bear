import { notFound, redirect } from 'next/navigation'
import JobTabs from '@/components/tabs/JobTabs'
import BriefTab from '@/components/tabs/BriefTab'
import AssetTab from '@/components/tabs/AssetTab'
import ChatTab from '@/components/tabs/ChatTab'
import { getJobsWithRelations } from '@/lib/test-data/lookups'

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
    const jobs = getJobsWithRelations()

    const id = slug.split('-').pop()
    const job = jobs.find(job => String(job.id) === id)

    if (!job) {
        return notFound()
    }

    if (slug !== job.slug) {
        redirect(`/jobs/${job.slug}?tab=${currentTab}`)
    }

    const briefTab = (
        <BriefTab
            title={job.title}
            customer={job.customer}
            createdBy={job.createdBy}
            createdAt={job.createdAt}
            dueDate={job.dueDate}
            brief={job.brief}
            resources={job.resources}
        />
    )
    const assetTab = (<AssetTab />)
    const chatTab = (<ChatTab />)

    return (
        <JobTabs
            currentTab={currentTab}
            brief={briefTab}
            assets={assetTab}
            chat={chatTab}
        />
    )
}
