import { Separator } from '@/components/ui/separator'
import SearchInput from './SearchInput'
import { cn } from 'cn'
import TopMenu from './TopMenu'

type PageBodyProps = {
    children: React.ReactNode
    title: string
    results: number
    query: string
    placeholder: string
    className?: string
    isPadding?: boolean
    isGrid?: boolean
    isFlexWrap?: boolean
    showTopMenu?: boolean
}

export default function PageBody({
    children,
    title,
    results,
    query,
    placeholder,
    showTopMenu = true,
    isPadding,
    isGrid,
    isFlexWrap,
    className
}: PageBodyProps) {
    return (
        <div className={cn(
            'h-svh flex flex-col',
            showTopMenu && 'bg-accent',
            className
        )}>
            <div className='shrink-0'>
                {showTopMenu &&
                    <TopMenu />
                }
                <section className={cn(
                    'flex flex-row items-center gap-4 border-b-4 pb-4 border-black dark:border-foreground w-full p-4 z-10',
                    showTopMenu && ''
                )}>
                    <h2 className={cn(
                        !showTopMenu && 'text-2xl min-w-30'
                    )}>
                        {title}
                    </h2>
                    <Separator orientation='vertical' />
                    <SearchInput
                        results={results}
                        placeholder={placeholder}
                    />
                </section>
            </div>
            <section className={cn(
                'flex-1 min-h-0 overflow-auto dark:bg-black',
                isPadding && 'p-4',
                isGrid && 'grid grid-cols-4 gap-4',
                isFlexWrap && 'flex flex-wrap items-center justify-center gap-4',
                results === 0 && 'h-full flex flex-col'
            )}>
                {children}
                {results === 0 &&
                    <div className='h-full flex items-center justify-center flex-1'>
                        <p>No results for <span className='italic underline underline-offset-4 font-bold px-2'>'{query}'</span> found</p>
                    </div>
                }
            </section>
        </div>
    )
}
