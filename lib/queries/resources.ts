import { prisma } from "@/lib/prisma";
import { Position, type Prisma } from "@/app/generated/prisma/client";

export const selectResource = {
    id: true,
    firstName: true,
    lastName: true,
    position: true,
} satisfies Prisma.ResourceSelect

export type ResourceOption = Prisma.ResourceGetPayload<{ select: typeof selectResource }>

export async function GetResources(query: string) {

    const search = query?.toUpperCase().replaceAll(' ', '_') ?? ''

    const matchingPositions = Object.values(Position).filter(i =>
        i.toUpperCase().includes(search)
    )

    return prisma.resource.findMany({
        where: query
        ?
        {
            OR:
            [
               { firstName: { contains: query, mode: 'insensitive' } },
               { lastName: { contains: query, mode: 'insensitive' } },
               { position: { in: matchingPositions } }
            ]
        }
        : undefined,
        orderBy: { firstName: 'asc' },
        // take: 10
    })
}

export async function getResourcesForForm() {

    return prisma.resource.findMany({
        select: selectResource,
        orderBy: { firstName: 'asc' }
    })
}