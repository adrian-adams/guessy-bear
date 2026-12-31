'use server'

import { revalidatePath } from 'next/cache'
import type { Block } from '@blocknote/core'
import { isBriefEmpty } from '@/lib/brief'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth/server'
 
export type BriefInput = {
    title: string
    customerId: number
    resourceIds: number[]
    dueDate: string | Date // "2026-12-31"
    brief: Block[]
}

async function GetEditor() {
    const { data: session } = await auth.getSession()
    if (!session?.user) {
        return null
    }

    const resource = await prisma.resource.findUnique({
        where: { authUserId: session.user.id }
    })

    if(!resource || resource.role === 'Guest') {
        return null
    }

    return resource
}

function isValid({ title, resourceIds, dueDate, brief }: BriefInput) {
    return (
        title.trim() !== '' && 
        resourceIds.length > 0 && 
        dueDate !== '' &&
        !isBriefEmpty(brief)
    )
}

export async function createJob(input: BriefInput) {
    const editor = await GetEditor()

    if (!editor) {
        return { error: 'You are not allowed to create briefs' }
    }

    if (!isValid(input)) {
        return { error: 'Please fill in all fields' }
    }

    await prisma.job.create({
        data: {
            title: input.title.trim(),
            brief: JSON.parse(JSON.stringify(input.brief)),
            dueDate: new Date(input.dueDate),
            customer: { connect: { id: input.customerId } },
            createdBy: { connect: { id: editor.id } },
            resources: { connect: input.resourceIds.map((id) => ({ id })) },
        }
    })

    revalidatePath('/', 'layout')
    return { error: null }
}

export async function updateJob(jobId: number, input: BriefInput) {
    const editor = await GetEditor()

    if (!editor) {
        return { error: 'You are not allowed to edit briefs' }
    }

    if (!isValid(input)) {
        return { error: 'Please fill in all fields' }
    }

    await prisma.job.update({
        where: { id: jobId },
        data: {
            title: input.title.trim(),
            brief: JSON.parse(JSON.stringify(input.brief)),
            dueDate: new Date(input.dueDate),
            customer: { connect: { id: input.customerId } },
            resources: { set: input.resourceIds.map((id) => ({ id })) },
        },
    })

    revalidatePath('/', 'layout')
    return { error: null }
}
