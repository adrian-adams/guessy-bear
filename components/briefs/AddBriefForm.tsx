'use client'

import { useState } from "react"
import dynamic from "next/dynamic"
import { type Block } from "@blocknote/core"
import * as D from '@/components/ui/dialog'
import { Button, buttonVariants } from '@/components/ui/button'
import { Plus } from "lucide-react"
import { cn } from "cn"
import { createJob } from "@/actions/jobs"
import { Separator } from "../ui/separator"
import * as F from '@/components/ui/field'
import SelectResourceInput from "./SelectResourceInput"
import TitleInput from "./TitleInput"
import SelectAccountInput from "./SelectAccountInput"
import SelectDueDate from "./SelectDueDate"
import { isBriefEmpty } from "@/lib/brief"

const BriefEditor = dynamic(() => import('./BriefEditor'), { ssr: false })

export default function AddBriefForm() {
    // const router = useRouter()
    const [open, setOpen] = useState(false)
    const [brief, setBrief] = useState<Block[]>([])

    function handleOpenChange(isOpen: boolean) {
        setOpen(isOpen)
        setBrief([])
    }

    async function handleSubmit(formData: FormData) {
        await createJob({
            title: String(formData.get('title') ?? ''),
            customerId: Number(formData.get('customerId')),
            resourceIds: formData.getAll('resourceIds').map(Number),
            dueDate: String(formData.get('dueDate') ?? ''),
            brief
        })

        handleOpenChange(false)
    }

    return (
        <D.Dialog open={open} onOpenChange={handleOpenChange}>
            <D.DialogTrigger
                className={cn(
                    'flex flex-row items-center gap-4 group',
                    buttonVariants()
                )}
            >
                Add Brief
                <Plus className="group-hover:has-[svg]:rotate-45" />
            </D.DialogTrigger>
            <D.DialogContent className='sm:min-w-6xl min-h-[calc(100vh-20%)] overflow-y-auto flex flex-col'>
                <D.DialogHeader className="font-oswald text-2xl flex-0">
                    New Brief
                </D.DialogHeader>
                <Separator />
                <form action={handleSubmit} className="space-y-4 flex flex-col justify-start flex-1">
                    <F.FieldSet className="space-y-4">
                        <F.FieldGroup>
                            <F.FieldSet className="flex flex-row items-center gap-4">
                                <TitleInput />
                            </F.FieldSet>
                            <F.FieldSet className="flex flex-row items-center gap-4">
                                <SelectAccountInput />
                                <SelectResourceInput />
                                <SelectDueDate />
                            </F.FieldSet>
                        </F.FieldGroup>
                    </F.FieldSet>
                    <BriefEditor
                        onChange={setBrief}
                        className="flex-2"
                    />
                    <Separator />
                    <Button type="submit" disabled={isBriefEmpty(brief)} className="w-fit">Save Brief</Button>
                </form>
            </D.DialogContent>
        </D.Dialog>
    )
}