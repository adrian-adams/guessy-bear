"use client"

import { useState } from "react"
import { format, parseISO } from "date-fns"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

export default function DatePicker({ defaultValue }: { defaultValue?: Date | string }) {
    const [date, setDate] = useState<Date | undefined>(
        typeof defaultValue === 'string' ? parseISO(defaultValue) : defaultValue
    )

    return (
        <>
            <input
                type='hidden'
                name='dueDate'
                value={date ? format(date, 'yyyy-MM-dd') : ''}
            />
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        data-empty={!date}
                        className="w-53 justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                    >
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                        <ChevronDownIcon />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 font-roboto" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        defaultMonth={date}
                    />
                </PopoverContent>
            </Popover>
        </>
    )
}
