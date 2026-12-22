'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"
import { Button } from './ui/button'
import { Search } from 'lucide-react'

export default function SearchInput({ results, placeholder }: { results: number, placeholder: string }) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const [text, setText] = useState(searchParams.get('search') ?? '')

    useEffect(() => {

        const timer = setTimeout(() => {
            const params = new URLSearchParams(searchParams)

            if (text.trim()) {
                params.set('search', text.trim())
            } else {
                params.delete('search')
            }

            router.replace(`${pathname}?${params.toString()}`)
        }, 300)

        return () => clearTimeout(timer)
    }, [text])

    return (
        <InputGroup className='px-0'>
            <InputGroupInput
                id='search'
                type='text'
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={placeholder}
                aria-label='Enter search here'
                autoComplete='off'
                className='flex-1 font-roboto rounded-sm'
            />
            <InputGroupAddon>
                <Search />
            </InputGroupAddon>
            {searchParams &&
                <InputGroupAddon
                    align="inline-end"
                    className='font-roboto flex items-center justify-center gap-4 pr-1'
                >
                    {results} {results === 1 ? 'result' : 'results'}
                    <Button onClick={() => setText("")} className='cursor-pointer' variant='default'>
                        Clear search
                    </Button>
                </InputGroupAddon>
            }
        </InputGroup >
    )
}