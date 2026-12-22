import { type Route } from "next"

export type ParamsProps = {
    params: Promise<{ id?: number, name?: string, slug?: string }>
    searchParams: Promise<{ search: string }>
}

export type SearchParamsProps = {
    searchParams: Promise<{ search: string }>
}

// Used by Desktop & Mobile navbars
type NavBarProps = {
    page: string
    href: Route
}

// Used for Model page and sub-pages
export type Model = {
    id: number
    name: string
    description: string
    likes: number
    image: string
    category: string
    dateAdded: string
}

export type Category = {
    displayName: string
    slug: string
}


export type ModelProps = (typeof models)[number]
export type CategoryProps = (typeof categories)[number]