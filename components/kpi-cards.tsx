import { CalendarDays, DollarSign, UserPlus } from "lucide-react"

const kpis = [
  {
    title: "Citas Hoy",
    value: "12",
    subtitle: "+3 vs ayer",
    icon: CalendarDays,
    accent: false,
  },
  {
    title: "Ingresos Mes",
    value: "$4,520.0",
    subtitle: "**** 1810",
    icon: DollarSign,
    accent: true,
  },
  {
    title: "Nuevos Clientes",
    value: "28",
    subtitle: "+7 esta semana",
    icon: UserPlus,
    accent: false,
  },
]

export function KpiCards() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-card-foreground">Resumen</h3>
        <button className="text-xs font-medium text-muted-foreground transition-colors hover:text-card-foreground">
          Ver todo
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi) => (
          <div
            key={kpi.title}
            className={
              kpi.accent
                ? "relative overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground shadow-lg"
                : "relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm"
            }
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-wider opacity-70">
                  {kpi.title}
                </span>
                <span className="text-2xl font-bold tracking-tight">
                  {kpi.value}
                </span>
              </div>
              <div
                className={
                  kpi.accent
                    ? "flex h-9 w-9 items-center justify-center rounded-xl bg-primary-foreground/15"
                    : "flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"
                }
              >
                <kpi.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-xs opacity-60">
              {kpi.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
