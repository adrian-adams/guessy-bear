import { Suspense } from 'react'
import Link from 'next/link'
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableHead,
    TableRow,
} from "@/components/ui/table"
import { Checkbox } from '@/components/ui/checkbox'
import { type PageParams } from '@/lib/types'
import { ArrowRight } from 'lucide-react'
import DueDate from '@/components/duedate/DueDate'
import PageBody from '@/components/PageBody'
import { routes } from '@/lib/routes'
import { JobsQuery } from '@/lib/queries/jobs'
import Loading from '@/app/loading'
import { GetCurrentResource } from "@/lib/current-resource";
import { FormatDateTime } from '@/lib/dates'

const tableHeader = [
    null, 'Account', 'Brief', 'Created By', 'Created At', 'Due Date'
]


export default async function Jobs({ searchParams }: Pick<PageParams, 'searchParams'>) {

    return (
        <Suspense fallback={<Loading />}>
            <JobsList searchParams={searchParams} />
        </Suspense>
    )
}

async function JobsList({ searchParams }: Pick<PageParams, 'searchParams'>) {
    const search = (await searchParams)?.search?.trim().toLowerCase() || ''
    const jobs = await JobsQuery(search)

    return (
        <PageBody
            title='Jobs'
            results={jobs.length}
            placeholder='Search Accounts, Briefs or AMs'
            query={search}
        >
            <Table>
                <TableHeader className='sticky top-0 z-10 backdrop-blur-2xl'>
                    <TableRow>
                        {tableHeader.map((header, index) => (
                            <TableHead key={index} className='font-oswald text-xl py-3'>
                                {header}
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {jobs.map(job => (
                        <TableRow key={job.id} className='font-roboto'>
                            <TableCell>
                                <Checkbox />
                            </TableCell>
                            <TableCell>
                                {job.customer.name}
                            </TableCell>
                            <TableCell className='hover:text-accent hover:bg-foreground active:opacity-80 cursor-pointer hover:underline underline-offset-4'>
                                <Link
                                    href={routes.brief(job.title, job.id)}
                                    prefetch
                                    title={job.title}
                                    className='flex flex-row items-center gap-4'
                                >
                                    <ArrowRight size={18} />
                                    {job.title}
                                </Link>
                            </TableCell>
                            <TableCell>
                                {job.createdBy.firstName} {job.createdBy.lastName}
                            </TableCell>
                            <TableCell>
                                {FormatDateTime(job.createdAt)}
                            </TableCell>
                            <TableCell>
                                <DueDate dueDate={job.dueDate} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </PageBody>
    )
}
