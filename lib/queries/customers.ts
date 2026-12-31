import { prisma } from "@/lib/prisma";
import { type Prisma } from "@/app/generated/prisma/client";
import { jobInclude } from "./jobs";

const customerInclude = {
    contact: true,
    _count: true,
    jobs: true
} satisfies Prisma.CustomerInclude

export type Customers = Prisma.CustomerGetPayload<{
    include: typeof customerInclude
}>

export async function GetCustomers(query?: string) {
    return prisma.customer.findMany({
        where: query
        ? 
        {
            OR: 
            [
                { name: { contains: query, mode: 'insensitive' } }
            ]
        }
        : undefined,
        include: customerInclude,
        orderBy: { name: 'asc' }
    })
}

export async function GetCustomerByID(id: number, query?: string) {
    return prisma.customer.findUnique({
        where: { id },
        include: {
            ...customerInclude,
            jobs: {
                where: query
                ?
                { 
                    OR: 
                    [
                        {title: { contains: query, mode: 'insensitive' } },
                        {createdBy: { firstName: { contains: query, mode: 'insensitive' } } },
                        {createdBy: { lastName: { contains: query, mode: 'insensitive' } } }
                    ]
                }
                : undefined,
                include: jobInclude,
                orderBy: { createdAt: 'desc' }
             }
        }
    })
}

export async function getCustomerByIDForForm() {
    return prisma.customer.findMany({
        select: {
            id: true,
            name: true
        },
        orderBy: { name: 'asc' }
    })
}