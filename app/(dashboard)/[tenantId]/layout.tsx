import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { userCanAccessTenant } from "@/modules/core/services"
import { IconSidebar } from "@/components/icon-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ tenantId: string }>
}) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const { tenantId } = await params
  const canAccess = await userCanAccessTenant(session.user.id, tenantId)
  if (!canAccess) redirect("/onboarding")

  return (
    <div className="flex min-h-screen bg-background">
      <IconSidebar tenantId={tenantId} />
      <main className="flex flex-1 flex-col p-3 pl-0">
        <div className="flex flex-1 flex-col rounded-2xl bg-card shadow-sm">
          <DashboardHeader user={session.user} />
          {children}
        </div>
      </main>
    </div>
  )
}
