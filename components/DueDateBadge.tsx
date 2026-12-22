'use client'

import { Suspense } from "react"
import { format, isValid } from "date-fns"

const WARNING_DAYS = 14

export default function DueDateBadge({ dueDate }: { dueDate: string }) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const due = new Date(`${dueDate}T00:00:00`)

    if (!isValid(due)) {
        console.log("Invalid dueDate:", JSON.stringify(dueDate))
        return <span>No due date</span>
    }
    const formattedDate = format(due, 'dd MMM yy, EEE')

    const msPerDay = 1000 * 60 * 60 * 24
    const daysLeft = Math.round((due.getTime() - today.getTime()) / msPerDay)

    const clampedDays = Math.min(Math.max(daysLeft, 0), WARNING_DAYS)

    const hue = (clampedDays / WARNING_DAYS) * 120

    const isDueTomorrow = daysLeft === 1
    const isDueToday = daysLeft === 0
    const isOverdue = daysLeft < 0

    return (
        <span
            className="rounded-md px-2 py-1 font-bold text-center block due-date max-w-60"
            style={{
                backgroundColor: isOverdue ? '' : `hsl(${hue}, 80%, 50%)`,
                color: isOverdue ? '' : '#000'
            }}
        >
            {formattedDate}
            {isDueTomorrow && <span> - Due Tomorrow</span>}
            {isDueToday && <span> - Due Today</span>}
            {isOverdue && <span> - Overdue</span>}
        </span>
    )
}