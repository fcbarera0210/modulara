import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { getFirstTenantIdForUser } from "@/modules/core/actions"

export default async function HomePage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }
  const firstTenantId = await getFirstTenantIdForUser(session.user.id)
  if (!firstTenantId) {
    redirect("/onboarding")
  }
  redirect(`/${firstTenantId}`)
}
