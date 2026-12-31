import { Suspense } from "react";
import DueDateBadge from "./DueDateBadge";

export default function DueDate({ dueDate }: { dueDate: Date }) {

    return (
        <Suspense fallback={<span>...</span>}>
            <DueDateBadge dueDate={dueDate} />
        </Suspense>
    )
}
