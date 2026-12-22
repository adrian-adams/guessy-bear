import { notFound } from 'next/navigation'
import { customers } from '@/lib/test-data/customers'
import { getJobsWithRelations } from '@/lib/test-data/lookups'
import * as T from '@/components/ui/table'
import * as C from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import DueDate from '@/components/DueDate'
import BackButton from '@/components/BackButton'
import { routes } from '@/lib/routes'
import { type PageParams } from '@/lib/types'
import PageBody from '@/components/PageBody'
import { SerachNestedItems } from '@/actions/searchItems'
import ProfileToolTip from '@/components/ProfileToolTip'

export default async function page({ params, searchParams }: PageParams) {
    const { slug } = await params
    const search = (await searchParams)?.search?.trim().toLowerCase() || ''

    const customer = customers.find(cus => cus.slug === slug)

    if (!customer) {
        notFound()
    }

    const customerJobs = SerachNestedItems(
        getJobsWithRelations().filter(job => job.customerId === customer.id),
        search,
        acc => [
            acc.title,
            acc.createdBy.firstName,
            acc.createdBy.lastName,
        ]
    )

    return (
        <div className='p-4 flex flex-col gap-4'>
            <div className='flex flex-row items-center justify-between gap-4'>
                <h2>customer: {customer.name}</h2>
                <BackButton href={routes.customers()} />
            </div>
            <Separator />
            <section>
                <h3>Details:</h3>
                <T.Table>
                    <T.TableHeader>
                        <T.TableRow className='font-oswald'>
                            <T.TableHead className='text-xl'>Acount added</T.TableHead>
                            <T.TableHead className='text-xl'>Contact</T.TableHead>
                            <T.TableHead className='text-xl'>Contact Email</T.TableHead>
                            <T.TableHead className='text-xl'>Contact Number</T.TableHead>
                        </T.TableRow>
                    </T.TableHeader>
                    <T.TableBody className='font-roboto'>
                        <T.TableRow>
                            <T.TableCell>{customer.createdAt}</T.TableCell>
                            <T.TableCell>{customer.contact.firstName} {customer.contact.lastName}</T.TableCell>
                            <T.TableCell>{customer.contact.email}</T.TableCell>
                            <T.TableCell>{customer.contact.phone}</T.TableCell>
                        </T.TableRow>
                    </T.TableBody>
                </T.Table>
            </section>
            <Separator />
            <PageBody
                title="Current Jobs"
                results={customerJobs.length}
                placeholder='Search Jobs or AMs'
                query={search}
                showTopMenu={false}
                isGrid
                isPadding
                className='min-h-0 flex-1'
            >
                {customerJobs.map(job => (
                    <C.Card key={job.id} className='h-80'>
                        <C.CardHeader>
                            <C.CardTitle className='font-roboto truncate pb-1'>{job.title}</C.CardTitle>
                            <C.CardDescription className='flex flex-row items-center gap-4 p-2 bg-accent rounded-md'>
                                <h4>customer Manager:</h4>
                                <p className='text-sm pt-0.5'>{job.createdBy.firstName} {job.createdBy.lastName}</p>
                            </C.CardDescription>
                        </C.CardHeader>
                        <C.CardContent className='flex flex-col gap-4 flex-1'>
                            <div className='flex flex-col flex-1 space-y-4'>
                                <h4>Resources:</h4>
                                <div className='flex-1 flex flex-row items-center justify-center gap-4 overflow-x-scroll min-h-0'>
                                    {job.resources.map(res => (
                                        <ProfileToolTip key={res.id} {...res} />
                                    ))}
                                </div>
                            </div>
                            <DueDate dueDate={job.dueDate} />
                        </C.CardContent>
                        <C.CardFooter>
                            <Button>
                                <Link href={`/jobs/${job.slug}?tab=brief`}>
                                    View Brief
                                </Link>
                            </Button>
                        </C.CardFooter>
                    </C.Card>
                ))}
            </PageBody >
        </div>
    )
}
