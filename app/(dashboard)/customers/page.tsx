import { type PageParams } from '@/lib/types'
import { customers } from '@/lib/test-data/customers'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import { getJobsWithRelations } from '@/lib/test-data/lookups'
import PageBody from '@/components/PageBody'
import { SearchShallowItems } from '@/actions/searchItems'

export default async function Customers({ searchParams }: PageParams) {
    const search = (await searchParams)?.search?.trim().toLowerCase() || ''
    const searchCustomers = SearchShallowItems(customers, search, ['name'])
    const jobs = getJobsWithRelations()

    return (
        <PageBody
            title='customers'
            results={searchCustomers.length}
            placeholder='Search customers'
            query={search}
            isPadding
        >
            <section className='grid grid-cols-4 gap-4'>
                {searchCustomers.sort((a, b) => a.name.localeCompare(b.name)).map(acc => {
                    const customerJobs = jobs.filter(job => job.customerId === acc.id)
                    return (
                        <Card key={acc.id}>
                            <CardHeader>
                                <CardTitle className='font-oswald'>
                                    {acc.name}
                                </CardTitle>
                                <CardDescription className='font-roboto'>
                                    {acc.createdAt}
                                    <h4>Current Jobs: {customerJobs.length}</h4>
                                </CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <Button>
                                    <Link href={`/customers/${acc.slug}`} prefetch>
                                        View customer
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </section>
        </PageBody>
    )
}