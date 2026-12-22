import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

const prismaDatabase = process.env.DATABASE_URL

if (!prismaDatabase) {
    throw new Error("Prisma URL not available")
}

const adapter = new PrismaPg({ connectionString: prismaDatabase })

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}