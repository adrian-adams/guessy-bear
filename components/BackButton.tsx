import { type Route } from "next"
import { Button } from "./ui/button"
import Link from 'next/link'
import { ArrowLeft } from "lucide-react"

type BackButtonProps = {
    href: Route
}

export default function BackButton({ href }: BackButtonProps) {
    return (
        <Button className="group w-30 relative overflow-hidden ring ring-foreground">
            <Link href={href} prefetch className="flex flex-row items-center justify-center gap-2 font-roboto">
                <div className="bg-accent h-full w-1/4 flex items-center justify-center absolute left-0 top-0 group-hover:w-full z-10 duration-500">
                    <ArrowLeft className="stroke-accent-foreground" />
                </div>
                Back
            </Link>
        </Button>
    )
}
