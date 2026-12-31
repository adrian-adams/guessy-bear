import { routes } from "@/lib/routes"
import Link from 'next/link'
import { Button } from "@/components/ui/button"

export default function NotFound() {
    return (
        <div className="min-h-0">
            <div className="h-full flex-1 flex flex-col items-center justify-center">
                <section className="text-center">
                    <h1>OOPS! Page not found</h1>
                    <p>Let's go back home</p>
                </section>
                <section>
                    <Button>
                        <Link href={routes.jobs()}>
                            Back to Jobs
                        </Link>
                    </Button>
                </section>
            </div>
        </div>
    )
}
