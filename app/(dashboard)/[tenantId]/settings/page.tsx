import { notFound } from "next/navigation"
import { getTenantById } from "@/modules/core/services"
import { ThemeForm } from "./theme-form"

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ tenantId: string }>
}) {
  const { tenantId } = await params
  const tenant = await getTenantById(tenantId)
  if (!tenant) notFound()

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-2">
      <h2 className="text-base font-semibold text-card-foreground">
        Configuración
      </h2>
      <ThemeForm tenantId={tenantId} themeConfig={tenant.themeConfig ?? null} />
    </div>
  )
}
