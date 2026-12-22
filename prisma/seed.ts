import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from "../app/generated/prisma/client";

const prismaDatabase = process.env.DATABASE_URL

if (!prismaDatabase) {
    throw new Error("Prisma URL not available")
}

const adapter = new PrismaPg({ connectionString: prismaDatabase })
const prisma = new PrismaClient({ adapter })

async function main() {

    await prisma.invoice.deleteMany()
    await prisma.job.deleteMany()
    await prisma.account.deleteMany()
    await prisma.user.deleteMany()
    await prisma.brand.deleteMany()

    const counselling = await prisma.brand.create({
        data: {
            name: 'Calm Counselling'
        }
    })

    const baking = await prisma.brand.create({
        data: {
            name: 'Sweet Crumbs Bakery'
        }
    })

    const admin = await prisma.user.create({
        data: {
            name: 'Alex Admin',
            email: 'a4adams4@gmail.com',
            role: 'ADMIN',
            brands: { connect: [
                { id: counselling.id },
                { id: baking.id }
            ]}
        }
    })

    const counsellingClient = await prisma.account.create({
        data: {
            name: 'Jordan Smith',
            email: 'jordan@dgb.co.za',
            brandId: counselling.id
        }
    })

    await prisma.account.create({
        data: {
            name: 'Corner Cafe',
            email: 'orders@cornercafe.com',
            brandId: baking.id
        }
    })

    await prisma.job.create({
        data: {
            title: 'Intake Session',
            brief: 'First 60-minute consultation',
            accountId: counsellingClient.id,
            assigneeId: admin.id
        }
    })

    await prisma.invoice.create({
        data: {
            amount: 850.0,
            accountId: counsellingClient.id
        }
    })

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