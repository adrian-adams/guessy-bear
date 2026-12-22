'use client'

import '@blocknote/shadcn/style.css'
import type { Block } from '@blocknote/core'
import { useCreateBlockNote } from '@blocknote/react'
import { BlockNoteView } from '@blocknote/shadcn'

export default function BriefViewer({ blocks }: { blocks: Block[] }) {
    const editor = useCreateBlockNote({
        initialContent: blocks,
        domAttributes: {
            editor: { class: "blocknote-editor" },

        }
    })

    return (
        <BlockNoteView editor={editor} editable={false} />
    )
}
