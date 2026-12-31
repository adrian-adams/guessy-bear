'use client'

import { useState, useActionState, startTransition, type FormEvent } from 'react'
import dynamic from 'next/dynamic'
import type { Block } from '@blocknote/core'
import { createJob, updateJob, type BriefInput } from '@/actions/jobs'
import type { ResourceOption } from '@/lib/queries/resources'
import { isBriefEmpty } from '@/lib/brief'
import { Button } from '@/components/ui/button'
import { Separator } from '../../ui/separator'
import * as F from '@/components/ui/field'
import TitleInput from '../inputs/TitleInput'
import SelectAccountInput from '../inputs/SelectAccountInput'
import SelectResourceInput from '../inputs/SelectResourceInput'
import SelectDueDate from '../inputs/SelectDueDate'

const BriefEditor = dynamic(() => import('../blocknote/BriefEditor'), { ssr: false })

export type BriefFormProps = {
    customers: { id: number; name: string }[]
    resources: ResourceOption[]
    job?: BriefInput & { id: number }
}

type FormState = { error: string | null }

export default function BriefForm({ customers, resources, job, onSuccess }: BriefFormProps & { onSuccess: () => void }) {
    const [brief, setBrief] = useState<Block[]>(job?.brief ?? [])

    const [state, formAction, isPending] = useActionState(
        async (_previous: FormState, formData: FormData): Promise<FormState> => {
            const values = {
                title: String(formData.get('title') ?? ''),
                customerId: Number(formData.get('customerId')),
                resourceIds: formData.getAll('resourceIds').map(Number),
                dueDate: String(formData.get('dueDate') ?? ''),
                brief,
            }

            const result = job ? await updateJob(job.id, values) : await createJob(values)

            if (!result.error) {
                onSuccess()
            }
            return result
        },
        { error: null }
    )

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        startTransition(() => formAction(formData))
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col flex-1">
            <F.FieldGroup>
                <TitleInput defaultValue={job?.title} />
                <F.FieldSet className="flex flex-row items-center gap-4">
                    <SelectAccountInput data={customers} defaultValue={job?.customerId} />
                    <SelectResourceInput data={resources} defaultIds={job?.resourceIds} />
                    <SelectDueDate defaultValue={job?.dueDate} />
                </F.FieldSet>
            </F.FieldGroup>

            <BriefEditor onChange={setBrief} initialContent={job?.brief} className="flex-2" />
            <Separator />

            {state.error && <p className="text-red-600">{state.error}</p>}

            <Button type="submit" disabled={isPending || isBriefEmpty(brief)} className="w-fit">
                {isPending ? 'Saving...' : 'Save Brief'}
            </Button>
        </form>
    )
}