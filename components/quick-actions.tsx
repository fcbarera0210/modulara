import { CalendarPlus, Users, Clock, Star } from "lucide-react"

const actions = [
  { label: "Nueva Cita", icon: CalendarPlus, active: true },
  { label: "Clientes", icon: Users, active: false },
  { label: "Historial", icon: Clock, active: false },
  { label: "Favoritos", icon: Star, active: false },
]

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => (
        <button
          key={action.label}
          className={
            action.active
              ? "flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              : "flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
          }
        >
          <action.icon className="h-4 w-4" />
          {action.label}
        </button>
      ))}
    </div>
  )
}
