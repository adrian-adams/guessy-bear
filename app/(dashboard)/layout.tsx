import AppSidebar from "@/components/sidebar/AppSidebar"

export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <AppSidebar />
            <main className="w-full">
                {children}
            </main>
        </>
    )
}
