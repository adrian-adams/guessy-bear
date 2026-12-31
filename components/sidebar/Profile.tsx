import { type Prisma } from "@/app/generated/prisma/client"
import Image from 'next/image'
import { Separator } from "../ui/separator"
import { userPositions } from "@/lib/role-permissions"
import noProfilePic from '@/public/guessy-bear/jobs/user.png'

const profileListSelect = {
    picture: true,
    firstName: true,
    lastName: true,
    email: true,
    position: true
} satisfies Prisma.ResourceSelect

type ProfileProps = Prisma.ResourceGetPayload<{
    select: typeof profileListSelect
}>

export default function Profile({ ...props }: ProfileProps) {
    return (
        <section className="flex flex-col justify-start gap-2 bg-accent p-2 rounded-md">
            <div className="flex flex-row items-center justify-start gap-4">
                <Image
                    src={props.picture ?? noProfilePic}
                    alt={`${props.firstName} ${props.lastName}`}
                    width={50}
                    height={50}
                    className="object-cover rounded-full"
                />
                <h1 className="text-2xl">Welcome {props.firstName ?? 'User'}</h1>
            </div>
            <Separator />
            <div>
                <p className="text-sm">{props.position ? userPositions[props.position] : 'No position assinged'}</p>
            </div>
            <Separator />
            <div>
                <p className="text-sm">{props.email}</p>
            </div>
        </section>
    )
}
