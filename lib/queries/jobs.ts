import { prisma } from "@/lib/prisma";
import { type Prisma } from "@/app/generated/prisma/client";

export const jobInclude = {
    customer: true,
    createdBy: true,
    resources: true
} satisfies Prisma.JobInclude

const jobListSelect = {
    id: true,
    title: true,
    customerId: true,
    customer: { select: { name: true } },
    createdBy: { select: { firstName: true, lastName: true } },
    createdAt: true,
    dueDate: true,
    resources: { 
        select: { 
            id: true,
            picture: true,
            firstName: true, 
            lastName: true, 
            position: true,
            email: true,
            phone: true
        } 
    },
    brief: true
} satisfies Prisma.JobSelect

export type JobWithRelations = Prisma.JobGetPayload<{ include: typeof jobInclude }>
export type JobListItem = Prisma.JobGetPayload<{ include: typeof jobListSelect }>

export async function JobsQuery( query?: string ) {
    return prisma.job.findMany({
        where: query 
        ? 
        {
            OR: 
            [
                { title: { contains: query, mode: 'insensitive' } },
                { customer: { name: { contains: query, mode: 'insensitive' } } },
                { createdBy: { firstName: { contains: query, mode: 'insensitive' } } },
                { createdBy: { lastName: { contains: query, mode: 'insensitive' } } },
            ]
        }
        : undefined, 
        select: {
            id: true,
            customer: { select: { name: true } },
            title: true,
            createdBy: { select: { firstName: true, lastName: true } },
            createdAt: true,
            dueDate: true
        },
        orderBy: { createdAt: 'desc' }
    })
}

export async function GetJobWithID(id: number) {
    return prisma.job.findUnique({
        where: { id },
        select: jobListSelect
    })
}