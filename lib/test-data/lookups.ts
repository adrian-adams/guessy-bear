import { jobs } from "@/lib/test-data/jobs";
import { customers } from "@/lib/test-data/customers";
import { resources } from "@/lib/test-data/resources";
import { type JobWithRelations, Resource } from "../types";

export const customersById = new Map(customers.map(acc => [acc.id, acc]))
export const resourcesById = new Map(resources.map(res => [res.id, res]))

export function getJobsWithRelations(): JobWithRelations[] {
    return jobs.map(job => {
        const customer = customersById.get(job.customerId)
        const createdBy = resourcesById.get(job.createdById)

        if (!customer) {
            throw new Error(`Job ${job.id}: customer ${job.customerId} not found`)
        }

        if (!createdBy) {
            throw new Error(`Job ${job.id}: creator ${job.createdById} not found`)
        }

        const jobResources = job.resourceIds
            .map(id => resourcesById.get(id))
            .filter((r): r is Resource => r !== undefined)

        return { ...job, customer, createdBy, resources: jobResources }
    })
}
