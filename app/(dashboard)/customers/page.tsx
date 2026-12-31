import { type PageParams } from '@/lib/types'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import PageBody from '@/components/PageBody'
import { GetCustomers } from '@/lib/queries/customers'
import { routes } from '@/lib/routes'
import { FormatDateTime } from '@/lib/dates'

export default async function Customers({ searchParams }: PageParams) {
    const search = (await searchParams)?.search?.trim().toLowerCase() || ''
    const customers = await GetCustomers(search)

    return (
        <PageBody
            title='Customers'
            results={customers.length}
            placeholder='Search customers'
            query={search}
            isPadding
        >
            <section className='grid grid-cols-4 gap-4'>
                {customers.map(acc => {
                    return (
                        <Card key={acc.id}>
                            <CardHeader>
                                <CardTitle className='font-oswald'>
                                    {acc.name}
                                </CardTitle>
                                <CardDescription className='font-roboto'>
                                    {FormatDateTime(acc.createdAt)}
                                    <h4>Current Jobs: {acc._count.jobs}</h4>
                                </CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <Button>
                                    <Link
                                        href={routes.cus(acc.name, acc.id)}
                                        prefetch
                                        title={acc.name}
                                    >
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