"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import { auth } from "@/lib/auth"
import bcrypt from "bcryptjs"
import { db } from "@/lib/db"
import { users } from "@/db/schema"
import {
  getUserByEmail,
  getTenantsForUser,
  createTenant,
  createMembership,
  userHasMemberships,
  userCanAccessTenant,
  updateTenantTheme,
  type TenantThemeConfig,
} from "./services"
import {
  ALLOWED_PRIMARY,
  ALLOWED_SECONDARY,
  ALLOWED_ACCENT,
  ALLOWED_BADGE,
  ALLOWED_FONTS,
} from "@/lib/theme-options"

const registerSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Email no válido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
})

const onboardingSchema = z.object({
  name: z.string().min(1, "El nombre de la organización es obligatorio"),
  slug: z
    .string()
    .min(1, "El slug es obligatorio")
    .regex(
      /^[a-z0-9-]+$/,
      "Solo letras minúsculas, números y guiones"
    ),
})

export type RegisterState = { error?: string }
export type OnboardingState = { error?: string }

export async function register(
  _prev: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  })
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors
    const msg =
      first.name?.[0] ?? first.email?.[0] ?? first.password?.[0] ?? "Datos inválidos"
    return { error: msg }
  }
  const { name, email, password } = parsed.data

  const existing = await getUserByEmail(email)
  if (existing) return { error: "Ya existe una cuenta con este email" }

  const hashed = await bcrypt.hash(password, 10)
  await db.insert(users).values({
    email,
    name,
    password: hashed,
    role: "member",
  })

  redirect("/login?registered=1")
}

export async function createOrganization(
  _prev: OnboardingState,
  formData: FormData
): Promise<OnboardingState> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return { error: "Debes iniciar sesión" }

  const parsed = onboardingSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
  })
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors
    const msg = first.name?.[0] ?? first.slug?.[0] ?? "Datos inválidos"
    return { error: msg }
  }
  const { name, slug } = parsed.data

  const hasMemberships = await userHasMemberships(userId)
  if (hasMemberships) return { error: "Ya tienes una organización" }

  const tenant = await createTenant({ name, slug }, userId)
  if (!tenant) return { error: "No se pudo crear la organización" }

  await createMembership(userId, tenant.id, "admin")
  redirect(`/${tenant.id}`)
}

export async function getFirstTenantIdForUser(userId: string): Promise<string | null> {
  const list = await getTenantsForUser(userId)
  return list[0]?.id ?? null
}

const themeUpdateSchema = z.object({
  primary: z
    .string()
    .refine((v) => !v || ALLOWED_PRIMARY.includes(v), "Color primario no permitido")
    .optional()
    .or(z.literal("")),
  secondary: z
    .string()
    .refine((v) => !v || ALLOWED_SECONDARY.includes(v), "Color secundario no permitido")
    .optional()
    .or(z.literal("")),
  accent: z
    .string()
    .refine((v) => !v || ALLOWED_ACCENT.includes(v), "Color acento no permitido")
    .optional()
    .or(z.literal("")),
  badgeColor: z
    .string()
    .refine((v) => !v || ALLOWED_BADGE.includes(v), "Color badge no permitido")
    .optional()
    .or(z.literal("")),
  borderRadius: z
    .string()
    .refine((v) => ["0.5rem", "0.75rem", "1rem", "1.25rem"].includes(v), "Valor no permitido")
    .optional()
    .or(z.literal("")),
  fontHeading: z
    .string()
    .refine((v) => !v || ALLOWED_FONTS.includes(v), "Fuente no permitida")
    .optional()
    .or(z.literal("")),
  fontBody: z
    .string()
    .refine((v) => !v || ALLOWED_FONTS.includes(v), "Fuente no permitida")
    .optional()
    .or(z.literal("")),
  fontSizeBase: z
    .string()
    .refine((v) => ["0.875rem", "1rem", "1.125rem", "1.25rem"].includes(v), "Valor no permitido")
    .optional()
    .or(z.literal("")),
  fontSizeHeading: z
    .string()
    .refine((v) => ["1.25rem", "1.5rem", "1.875rem", "2rem", "2.25rem"].includes(v), "Valor no permitido")
    .optional()
    .or(z.literal("")),
})

export type UpdateThemeState = { error?: string; success?: boolean }

export async function updateTenantThemeAction(
  tenantId: string,
  formData: FormData
): Promise<UpdateThemeState> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return { error: "Debes iniciar sesión" }

  const canAccess = await userCanAccessTenant(userId, tenantId)
  if (!canAccess) return { error: "No tienes acceso a esta organización" }

  const get = (key: string) => {
    const v = formData.get(key)
    return typeof v === "string" ? v : undefined
  }

  const parsed = themeUpdateSchema.safeParse({
    primary: get("primary"),
    secondary: get("secondary"),
    accent: get("accent"),
    badgeColor: get("badgeColor"),
    borderRadius: get("borderRadius"),
    fontHeading: get("fontHeading"),
    fontBody: get("fontBody"),
    fontSizeBase: get("fontSizeBase"),
    fontSizeHeading: get("fontSizeHeading"),
  })

  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors
    const msg =
      first.primary?.[0] ??
      first.secondary?.[0] ??
      first.borderRadius?.[0] ??
      first.fontHeading?.[0] ??
      first.fontSizeBase?.[0] ??
      "Datos inválidos"
    return { error: msg }
  }

  const d = parsed.data
  const themeConfig: TenantThemeConfig = {}
  if (d.primary?.trim()) themeConfig.primary = d.primary.trim()
  if (d.secondary?.trim()) themeConfig.secondary = d.secondary.trim()
  if (d.accent?.trim()) themeConfig.accent = d.accent.trim()
  if (d.badgeColor?.trim()) themeConfig.badgeColor = d.badgeColor.trim()
  if (d.borderRadius?.trim()) themeConfig.borderRadius = d.borderRadius.trim()
  if (d.fontHeading?.trim()) themeConfig.fontHeading = d.fontHeading.trim()
  if (d.fontBody?.trim()) themeConfig.fontBody = d.fontBody.trim()
  if (d.fontSizeBase?.trim()) themeConfig.fontSizeBase = d.fontSizeBase.trim()
  if (d.fontSizeHeading?.trim()) themeConfig.fontSizeHeading = d.fontSizeHeading.trim()

  const updated = await updateTenantTheme(tenantId, themeConfig)
  if (!updated) return { error: "No se pudo actualizar el tema" }
  return { success: true }
}
