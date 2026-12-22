'use client'

import { useState } from "react";
import Image from "next/image";
import Link from "next/link"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button, buttonVariants } from "@/components/ui/button";
import { navigationRoutes } from "@/lib/routes";

const DESTINATIONS = {
    counselling: {
        label: "Calm Counselling",
        href: '/counselor/jobs'
    },
    bakery: {
        label: "Sweet Crumbs Bakery",
        href: '/bakery/jobs'
    }
} as const

type DestinationKey = keyof typeof DESTINATIONS

export default function BrandSelect() {
    const [selected, setSelected] = useState<DestinationKey>('counselling')

    const currentLink = DESTINATIONS[selected];

    const filteredBrands = navigationRoutes.filter(i => i.page?.includes('Home'))

    return (
        <Card className="min-w-xl">
            <CardHeader className="text-center">
                <CardTitle className="text-bold text-4xl">
                    Guessy Bear
                </CardTitle>
                <CardDescription className="text-2xl">
                    Let's get to work!
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-2">
                <p>Select a brand</p>
                <Select
                    value={selected}
                    onValueChange={(value) => setSelected(value as DestinationKey)}
                >
                    <SelectTrigger className="w-full max-w-48">
                        <SelectValue placeholder="Select a brand" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Brands</SelectLabel>
                            {filteredBrands.map(brand => (
                                <SelectItem key={brand.label} value={currentLink.label}>
                                    {brand.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </CardContent>
            <CardFooter className="flex items-center justify-center">
                <Button>
                    <Link href={currentLink.href ?? "#"}>
                        {currentLink.label}
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
