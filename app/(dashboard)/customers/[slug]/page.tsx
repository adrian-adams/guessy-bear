import { notFound } from 'next/navigation'
import * as T from '@/components/ui/table'
import * as C from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import DueDate from '@/components/duedate/DueDate'
import BackButton from '@/components/BackButton'
import { routes } from '@/lib/routes'
import { type PageParams } from '@/lib/types'
import PageBody from '@/components/PageBody'
import ProfileToolTip from '@/components/ProfileToolTip'
import { GetCustomerByID } from '@/lib/queries/customers'
import { FormatDateTime } from '@/lib/dates'

export default async function SingleCustomer({ params, searchParams }: PageParams) {
    const { slug } = await params
    const search = (await searchParams)?.search?.trim().toLowerCase() || ''

    const id = slug.split('-').pop()
    const customer = await GetCustomerByID(Number(id), search)

    if (!customer) {
        notFound()
    }

    return (
        <div className='p-4 flex flex-col gap-4'>
            <div className='flex flex-row items-center justify-between gap-4'>
                <h2>customer: {customer.name}</h2>
                <BackButton href={routes.customers()} />
            </div>
            <Separator />
            <CustomerTable
                firstName={customer.contact.firstName}
                lastName={customer.contact.lastName}
                email={customer.contact.email}
                phone={customer.contact.phone}
                {...customer}
            />
            <Separator />
            <PageBody
                title="Current Jobs"
                results={customer.jobs.length}
                placeholder='Search Jobs or AMs'
                query={search}
                showTopMenu={false}
                isGrid
                isPadding
                className='min-h-0 flex-1'
            >
                {customer.jobs.map(job => (
                    <JobCard
                        {...job}
                        firstName={job.createdBy.firstName}
                        lastName={job.createdBy.lastName}
                        id={job.id}
                    />
                ))}
            </PageBody >
        </div>
    )
}

function CustomerTable({ ...props }: { createdAt: Date, firstName: string, lastName: string, email: string, phone: string }) {
    return (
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
                        <T.TableCell>{FormatDateTime(props.createdAt)}</T.TableCell>
                        <T.TableCell>{props.firstName} {props.lastName}</T.TableCell>
                        <T.TableCell>{props.email}</T.TableCell>
                        <T.TableCell>{props.phone}</T.TableCell>
                    </T.TableRow>
                </T.TableBody>
            </T.Table>
        </section>
    )
}

function JobCard({ ...props }: { id: number, title: string, firstName: string, lastName: string, dueDate: Date }) {
    return (
        <C.Card key={props.id}>
            <C.CardHeader>
                <C.CardTitle className='font-roboto truncate pb-1'>{props.title}</C.CardTitle>
                <C.CardDescription className='flex flex-col items-center gap-4 p-2 bg-accent rounded-md'>
                    <h4>Customer Manager:</h4>
                    <p className='text-sm pt-0.5'>{props.firstName} {props.lastName}</p>
                </C.CardDescription>
            </C.CardHeader>
            <C.CardContent>

            </C.CardContent>
            <C.CardFooter>
                <Button>
                    <Link href={routes.brief(props.title, props.id)}>
                        View Brief
                    </Link>
                </Button>
            </C.CardFooter>
        </C.Card>
    )
}
