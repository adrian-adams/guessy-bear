'use client'

import { useState } from 'react'
import * as D from '@/components/ui/dialog'
import { buttonVariants } from '@/components/ui/button'
import BriefForm, { type BriefFormProps } from './forms/BriefForm'

export default function BriefDialog(props: BriefFormProps) {
    const [open, setOpen] = useState(false)
    const heading = props.job ? 'Edit Brief' : 'New Brief'
    const title = props.job ? 'Edit Brief' : 'Add Brief'

    return (
        <D.Dialog open={open} onOpenChange={setOpen}>
            <D.DialogTrigger className={buttonVariants()}>
                {title}
            </D.DialogTrigger>
            <D.DialogContent className="sm:min-w-6xl min-h-[calc(100vh-20%)] overflow-y-auto flex flex-col">
                <D.DialogTitle className="font-oswald text-2xl">
                    {heading}
                </D.DialogTitle>
                <BriefForm {...props} onSuccess={() => setOpen(false)} />
            </D.DialogContent>
        </D.Dialog>
    )
}