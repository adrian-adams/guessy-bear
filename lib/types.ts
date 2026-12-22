import * as z from 'zod'
import type { Block } from '@blocknote/core'
import slugify from 'slugify'

export type PageParams = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{search?: string}>
}

export const RoleSchema = z.enum(["Admin", "Resource", "Guest"])
export type Role = z.infer<typeof RoleSchema>

export const PermissionSchema = z.enum(["create", "read", "update", "delete"])
export type Permission = z.infer<typeof PermissionSchema>

export const PositionSchema = z.enum([
  "Developer", "Designer", "CopyWriter", "SocialMedia", "Analytics", "ProjectManager", "Administrator"
])
export type Position = z.infer<typeof PositionSchema>

/* ==========================================================================
ACCOUNT
========================================================================== */

// export const AccountSchemaBase = z.object({
//   id: z.number(), 
//   name: z.string(),
//   contact: z.object({
//     firstName: z.string(),
//     lastName: z.string(),
//     email: z.email(),
//     phone: z.string()
//   }),
//   createdAt: z.string()
// })

// export const AccountSchema = AccountSchemaBase.transform((data) => ({
//   ...data,
//   slug: makeSlug(data.name, String(data.id))
// }))

// export type Account = z.infer<typeof AccountSchema>

/* ==========================================================================
CUSTOMER
========================================================================== */

export const CustomerSchemaBase = z.object({
  id: z.number(), 
  name: z.string(),
  contact: z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    phone: z.string()
  }),
  createdAt: z.coerce.string(),
  updatedAt: z.coerce.date().optional()
})

export const CustomerSchema = CustomerSchemaBase.transform((data) => ({
  ...data,
  slug: makeSlug(data.name, String(data.id))
}))

export type Customer = z.infer<typeof CustomerSchema>

/* ==========================================================================
JOB
========================================================================== */

export const JobSchemaBase = z.object({
  id: z.number().or(z.string()),
  title: z.string().min(1, "Give the job a title"),
  brief: z.array(z.custom<Block>()).or(z.string()),
  customerId: z.number(),
  resourceIds: z.array(z.number()),
  createdById: z.number(),
  dueDate: z.coerce.string(),
  createdAt: z.string(),
  updatedAt: z.coerce.date().optional()
})

export const JobSchema = JobSchemaBase.transform((data) => ({
  ...data,
  slug: makeSlug(data.title, String(data.id))
}))

export type Job = z.infer<typeof JobSchema>

/* ==========================================================================
RESOURCE
========================================================================== */

export const ResourceSchemaBase = z.object({
  id: z.number().or(z.string()),
  firstName: z.string(),
  middleName: z.string().nullish(),
  lastName: z.string(),
  email: z.email(),
  phone: z.string().nullish(),
  picture: z.string().nullish(),
  role: RoleSchema,
  position: PositionSchema.nullish(),
  permissions: z.array(PermissionSchema),
  startDate: z.string().nullish(),
  isActive: z.boolean().default(true),
  updatedAt: z.coerce.date().optional()
})

export const ResourceSchema = ResourceSchemaBase.transform((data) => ({
  ...data,
  slug: makeSlug(data.firstName, data.lastName, String(data.id))
}))

export type Resource = z.infer<typeof ResourceSchema>

/* ==========================================================================
HELPERS
========================================================================== */

export function makeSlug(...parts: (string | number)[]) {
  return slugify(parts.join("-"), { lower: true, strict: true })
}

export function getIdFromSlug(slug: string) {
  return Number(slug.split("-").at(-1))
}

export type JobWithRelations = Job & {
  customer: Customer 
  createdBy: Resource
  resources: Resource[]
}