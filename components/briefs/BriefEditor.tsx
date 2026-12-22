'use client'

import '@blocknote/shadcn/style.css'
import type { Block } from '@blocknote/core'
import { useCreateBlockNote } from '@blocknote/react'
import { BlockNoteView } from '@blocknote/shadcn'
import { cn } from 'cn'

type BriefEditorProps = {
    onChange: (blocks: Block[]) => void
    className?: string
}

export default function BriefEditor({ onChange, className }: BriefEditorProps) {
    const editor = useCreateBlockNote()

    return (
        <BlockNoteView
            editor={editor}
            onChange={() => onChange(editor.document)}
            className={cn(className)}
        />
    )
}
