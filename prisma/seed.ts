import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient, type Prisma } from "../app/generated/prisma/client";
import { jobs } from '@/lib/test-data/jobs'
import { customers } from '@/lib/test-data/customers'
import { resources } from '@/lib/test-data/resources'

const prismaDatabase = process.env.DATABASE_URL

if (!prismaDatabase) {
    throw new Error("Prisma URL not available")
}

const adapter = new PrismaPg({ connectionString: prismaDatabase })
const prisma = new PrismaClient({ adapter })

async function main() {

    await prisma.job.deleteMany()
    await prisma.customer.deleteMany()
    await prisma.customerContact.deleteMany()
    await prisma.resource.deleteMany()

    const resourceMap = new Map<number, number>()
    const customerMap = new Map<number, number>()

    for (const item of resources) {
        const { id, slug, startDate, ...data } = item

        const saved = await prisma.resource.create({
            data: { 
                ...data,
                phone: data.phone ?? '',
                startDate: startDate ? new Date(startDate) : null 
            }
        })

        resourceMap.set(id, saved.id)
    }

    for (const item of customers) {
        const { id, slug, contact, createdAt, ...data } = item

        const saved = await prisma.customer.create({
            data: {
                ...data,
                createdAt: new Date(createdAt),
                contact: { create: contact }
            }
        })

        customerMap.set(id, saved.id)
    }

    for (const item of jobs) {
        const { id, slug, resourceIds, customerId, createdById, dueDate, createdAt, brief, ...data } = item

        await prisma.job.create({
            data: {
            ...data,
            brief: brief as Prisma.InputJsonValue,
            dueDate: new Date(dueDate),
            createdAt: new Date(createdAt),
            customerId: customerMap.get(customerId)!,
            createdById: resourceMap.get(createdById)!,
            resources: {
                connect: resourceIds.map((oldId) => ({ id: resourceMap.get(oldId)! })),
            },
            },
        })
    }

    console.log('Seeding completed!')
}

main()
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })