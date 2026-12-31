import { type Route } from "next";
import slugify from 'slugify'

export const routes = {
    signUp: () => '/auth/sign-up' as Route,
    signIn: () => '/auth/sign-in' as Route,
    home: () => '/' as Route,
    login: () => '/login' as Route,
    jobs: () => '/jobs' as Route,
    brief: (title: string, id: number) => 
        `/jobs/${slugify(title, { lower: true, strict: true })}-${id}` as Route,
    customers: () => '/customers' as Route,
    cus: (name: string, id: number) => 
        `/customers/${slugify(name, { lower: true, strict: true })}-${id}` as Route,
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