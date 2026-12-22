import { type Block } from '@blocknote/core'

export function isBriefEmpty(blocks: Block[]) {
    return blocks.every(block => 
        Array.isArray(block.content) &&
        block.content.length === 0 &&
        block.children.length === 0
    )
}