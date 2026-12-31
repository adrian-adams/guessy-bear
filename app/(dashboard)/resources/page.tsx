import { type PageParams } from '@/lib/types'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import noPicPlaceholder from '@/public/guessy-bear/jobs/user.png'
import { Separator } from "@/components/ui/separator"
import { Mail, Phone } from "lucide-react"
import PageBody from "@/components/PageBody"
import { GetResources } from "@/lib/queries/resources"

export default async function page({ searchParams }: PageParams) {
    const search = (await searchParams)?.search?.trim().toLowerCase() || ''
    const resources = await GetResources(search)

    return (
        <PageBody
            title='Resources'
            results={resources.length}
            placeholder='Search Resources'
            query={search}
            isPadding
            isGrid
        >
            {resources.map(res => (
                <Card key={res.id} className="h-75">
                    <div className="rounded-full w-30 h-30 overflow-hidden relative mx-4">
                        <Image
                            src={res.picture ?? noPicPlaceholder}
                            alt={`${res.firstName} ${res.lastName}`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover"
                            placeholder="blur"
                            blurDataURL={res.picture ?? ''}
                        />
                    </div>
                    <CardHeader>
                        <CardTitle className='font-oswald'>
                            {res.firstName} {res.middleName} {res.lastName}
                        </CardTitle>
                        <CardDescription className='font-roboto'>
                            {res.position ?? 'Guest'}
                        </CardDescription>
                    </CardHeader>
                    <Separator />
                    <CardContent>
                        <div className="flex flex-col gap-2">
                            <p className="text-sm flex flex-row items-center gap-3">
                                <span><Mail size={14} /></span>
                                {res.email}
                            </p>
                            <p className="text-sm flex flex-row items-center gap-3">
                                <span><Phone size={14} /></span>
                                {res.phone ?? 'N/A'}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </PageBody>
    )
}
