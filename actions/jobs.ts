'use server'

import { revalidatePath } from 'next/cache'
import type { Block } from '@blocknote/core'
import { jobs } from '@/lib/test-data/jobs'
import { resources } from '@/lib/test-data/resources'
import { customers } from '@/lib/test-data/customers'
import { type JobWithRelations } from '@/lib/types'
import { makeSlug } from '@/lib/types'
import { isBriefEmpty } from '@/lib/brief'

type NewJobInputProps = 
    Pick<JobWithRelations, 
        'title' |
        'customerId' |
        'resourceIds' |
        'dueDate' 
    > & { brief: Block[] }

export async function createJob({ title, customerId, resourceIds, dueDate, brief }: NewJobInputProps) {
    const id = jobs.length + 1
    const accountExists = customers.some((account) => account.id === customerId)
    const cleanTitle = title.trim()
    const resourcesAreValid = 
        resourceIds.length > 0 && resourceIds.every(id => resources.some(res => res.id === id))

    if (!cleanTitle || !resourcesAreValid || !accountExists || isBriefEmpty(brief)) {
        return
    }

    jobs.push({
        slug: makeSlug(cleanTitle, String(id)),
        id, 
        title: cleanTitle,
        brief,
        customerId,
        resourceIds: resourceIds,
        createdById: 5,
        dueDate,
        createdAt: new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' })
    })

    revalidatePath('/', 'layout')
}