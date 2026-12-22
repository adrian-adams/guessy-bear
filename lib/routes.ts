import { type Route } from "next";

export const routes = {
    home: () => '/' as Route,
    login: () => '/login' as Route,
    jobs: () => '/jobs' as Route,
    brief: (slug: string) => `/jobs/${slug}` as Route,
    customers: () => '/customers' as Route,
    cus: (slug: string) => `/customers/${slug}` as Route,
    resources: () => '/resources'
} as const

type NavigationRoutesProps = {
    label: string
    href: Route
    page?: "Home" | "Sidebar"
}

export const navigationRoutes: NavigationRoutesProps[] = [
    { label: "Home", href: routes.home() },
    { label: "Calm Counselling", href: '/counselor/jobs', page: 'Home' },
    { label: "Sweet Crumbs Bakery", href: '/bakery/jobs', page: 'Home' }
]