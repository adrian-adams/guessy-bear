'use client'

import { format, isValid, differenceInCalendarDays } from "date-fns"

const WARNING_DAYS = 14

export default function DueDateBadge({ dueDate }: { dueDate: Date }) {
    if (!isValid(dueDate)) {
        return <span>No due date</span>
    }

    const formattedDate = format(dueDate, 'dd MMM yy, EEE')
    const daysLeft = differenceInCalendarDays(dueDate, new Date())

    const clampedDays = Math.min(Math.max(daysLeft, 0), WARNING_DAYS)

    const hue = (clampedDays / WARNING_DAYS) * 120

    const isDueTomorrow = daysLeft === 1
    const isDueToday = daysLeft === 0
    const isOverdue = daysLeft < 0

    return (
        <span
            className="rounded-md px-2 py-1 font-bold text-center block due-date max-w-60"
            style={{
                backgroundColor: isOverdue ? '#363636' : `hsl(${hue}, 80%, 50%)`,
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