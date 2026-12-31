'use client'

import '@blocknote/shadcn/style.css'
import type { Block } from '@blocknote/core'
import { useCreateBlockNote } from '@blocknote/react'
import { BlockNoteView } from '@blocknote/shadcn'
import { cn } from 'cn'

type BriefEditorProps = {
    onChange: (blocks: Block[]) => void
    initialContent?: Block[]
    className?: string
}

export default function BriefEditor({ onChange, initialContent, className }: BriefEditorProps) {
    const editor = useCreateBlockNote({
        initialContent: initialContent?.length ? initialContent : undefined
    })

    return (
        <BlockNoteView
            editor={editor}
            onChange={() => onChange(editor.document)}
            className={cn(className)}
        />
    )
}
