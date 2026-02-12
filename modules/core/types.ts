import type { users, tenants, memberships } from "@/db/schema"

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Tenant = typeof tenants.$inferSelect
export type NewTenant = typeof tenants.$inferInsert
export type Membership = typeof memberships.$inferSelect
export type NewMembership = typeof memberships.$inferInsert

export interface CreateTenantInput {
  name: string
  slug: string
}
