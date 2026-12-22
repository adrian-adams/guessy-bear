import { Suspense } from "react";
import DueDateBadge from "./DueDateBadge";


export default function DueDate({ dueDate }: { dueDate: string }) {

    return (
        <Suspense fallback={<span>...</span>}>
            <DueDateBadge dueDate={dueDate} />
        </Suspense>
    )
}
