import { db } from "@/lib/db"
import { users, tenants, memberships } from "@/db/schema"
import { eq, and } from "drizzle-orm"
import type { CreateTenantInput } from "./types"

export async function getUserByEmail(email: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1)
  return user ?? null
}

export async function getTenantById(tenantId: string) {
  const [tenant] = await db
    .select()
    .from(tenants)
    .where(eq(tenants.id, tenantId))
    .limit(1)
  return tenant ?? null
}

export async function getTenantsForUser(userId: string) {
  return db
    .select({
      id: tenants.id,
      name: tenants.name,
      slug: tenants.slug,
      role: memberships.role,
    })
    .from(memberships)
    .innerJoin(tenants, eq(memberships.tenantId, tenants.id))
    .where(eq(memberships.userId, userId))
    .orderBy(tenants.name)
}

export async function createTenant(data: CreateTenantInput, ownerId: string) {
  const [tenant] = await db
    .insert(tenants)
    .values({
      name: data.name,
      slug: data.slug.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      ownerId,
    })
    .returning()
  return tenant ?? null
}

export async function createMembership(
  userId: string,
  tenantId: string,
  role: "admin" | "member" = "admin"
) {
  const [membership] = await db
    .insert(memberships)
    .values({ userId, tenantId, role })
    .returning()
  return membership ?? null
}

export async function userHasMemberships(userId: string): Promise<boolean> {
  const list = await db
    .select({ userId: memberships.userId })
    .from(memberships)
    .where(eq(memberships.userId, userId))
    .limit(1)
  return list.length > 0
}

export async function userCanAccessTenant(
  userId: string,
  tenantId: string
): Promise<boolean> {
  const [row] = await db
    .select()
    .from(memberships)
    .where(
      and(eq(memberships.userId, userId), eq(memberships.tenantId, tenantId))
    )
    .limit(1)
  return !!row
}

export type TenantThemeConfig = {
  primary?: string
  secondary?: string
  accent?: string
  badgeColor?: string
  borderRadius?: string
  fontFamily?: string
  fontHeading?: string
  fontBody?: string
  fontSizeBase?: string
  fontSizeHeading?: string
}

export async function updateTenantTheme(
  tenantId: string,
  themeConfig: TenantThemeConfig
) {
  const [tenant] = await db
    .update(tenants)
    .set({
      themeConfig,
      updatedAt: new Date(),
    })
    .where(eq(tenants.id, tenantId))
    .returning()
  return tenant ?? null
}
