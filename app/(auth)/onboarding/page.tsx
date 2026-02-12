import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { getFirstTenantIdForUser } from "@/modules/core/actions"
import { userHasMemberships } from "@/modules/core/services"
import { OnboardingForm } from "./onboarding-form"

export default async function OnboardingPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")
  const hasMemberships = await userHasMemberships(session.user.id)
  if (hasMemberships) {
    const first = await getFirstTenantIdForUser(session.user.id)
    if (first) redirect(`/${first}`)
  }
  return <OnboardingForm />
}