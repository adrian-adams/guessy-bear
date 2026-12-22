import Form from 'next/form'
import { type Route } from 'next'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import SearchInput from './SearchInput'
import { cn } from 'cn'

type SectionHeaderProps = {
    title: string
    results: number
    placeholder: string
    className?: string
}

export default function SectionHeader({ title, results, placeholder, className }: SectionHeaderProps) {

    return (
        <section className={cn(
            'flex flex-row items-center gap-6 border-b-4 border-black dark:border-foreground pb-4',
            className
        )}>
            <h2>{title}</h2>
            <Separator orientation='vertical' />
            <div className='flex-1 flex flex-row gap-4'>
                {/* <Label htmlFor='search' className='font-oswald text-xl'>Search</Label> */}
                <SearchInput
                    results={results}
                    placeholder={placeholder}
                />
            </div>
        </section>
    )
}
