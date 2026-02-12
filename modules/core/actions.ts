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
} from "./services"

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
