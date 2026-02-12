import { KpiCards } from "@/components/kpi-cards"
import { UpcomingAppointments } from "@/components/upcoming-appointments"
import { QuickActions } from "@/components/quick-actions"

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-2">
      <QuickActions />
      <KpiCards />
      <UpcomingAppointments />
    </div>
  )
}