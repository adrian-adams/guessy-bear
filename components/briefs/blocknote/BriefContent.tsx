'use client'

import dynamic from 'next/dynamic'
import type { Block } from '@blocknote/core'

const BriefViewer = dynamic(() => import('./BriefViewer'), { ssr: false })

export default function BriefContent({ brief }: { brief: string | Block[] }) {
    if (typeof brief === 'string') {
        return <p>{brief}</p>
    }
    return (
        <BriefViewer key={JSON.stringify(brief)} blocks={brief} />
    )
}
