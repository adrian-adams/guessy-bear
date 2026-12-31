import { type Block } from '@blocknote/core'

export function isBriefEmpty(blocks: Block[]) {
    return blocks.every(block => 
        Array.isArray(block.content) &&
        block.content.length === 0 &&
        block.children.length === 0
    )
}

export function toBlocks(brief: string | Block[]) {
    if (typeof brief !== 'string') return brief

    return [
        { 
            type: 'paragraph', 
            content: [{ type: 'text', text: brief, styles: {} }] 
        },
    ] as unknown as Block[]
}