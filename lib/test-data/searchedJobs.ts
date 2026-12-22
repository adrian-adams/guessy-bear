import { useMemo } from "react";
import { getJobsWithRelations } from "./lookups";

export function SearchedJobs(q: string) {
    const jobs = getJobsWithRelations()

    if (!q) {
        return jobs
    }

    const search = q.toLowerCase()

    const searchedJobs = useMemo(() => {
        return jobs.filter((job) =>
            [
            job.title,
            job.createdBy.firstName,
            job.createdBy.lastName,
            job.customer.name,
            ]
            .join(' ')
            .toLowerCase()
            .includes(search)
        );
    }, [jobs, search])

    return searchedJobs
}