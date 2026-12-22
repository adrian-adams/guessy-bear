export function SearchShallowItems<T>(
    items: T[], 
    query: string,
    keys: (keyof T)[]
) {
    if (!query) {
        return items
    }

    const search = query.toLowerCase()

    return items.filter(item => (
        keys
            .map(key => item[key])
            .join(" ")
            .toLowerCase()
            .includes(search)
    ))
}

export function SerachNestedItems<T>(
    items: T[],
    query: string,
    getValues: (item: T) => unknown[]
) {
    if (!query) {
        return items
    }

     const search = query.toLowerCase()

     return items.filter(item => (
        getValues(item)
            .join(" ")
            .toLowerCase()
            .includes(search)
     ))
}


