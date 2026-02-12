import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const appointments = [
  {
    client: "Maria Lopez",
    initials: "ML",
    service: "Corte + Tinte",
    time: "09:00",
    date: "12 Feb 2026",
    status: "Confirmada",
  },
  {
    client: "Carlos Ruiz",
    initials: "CR",
    service: "Masaje Relajante",
    time: "10:30",
    date: "12 Feb 2026",
    status: "Pendiente",
  },
  {
    client: "Laura Gomez",
    initials: "LG",
    service: "Manicure Gel",
    time: "11:00",
    date: "12 Feb 2026",
    status: "Confirmada",
  },
  {
    client: "Pedro Sanchez",
    initials: "PS",
    service: "Corte Caballero",
    time: "12:00",
    date: "12 Feb 2026",
    status: "En Curso",
  },
  {
    client: "Sofia Torres",
    initials: "ST",
    service: "Facial Profunda",
    time: "14:00",
    date: "12 Feb 2026",
    status: "Confirmada",
  },
]

const avatarColors: Record<string, string> = {
  ML: "bg-accent text-accent-foreground",
  CR: "bg-primary text-primary-foreground",
  LG: "bg-success text-success-foreground",
  PS: "bg-warning text-warning-foreground",
  ST: "bg-secondary text-secondary-foreground",
}

function getStatusStyle(status: string) {
  switch (status) {
    case "Confirmada":
      return "text-success"
    case "Pendiente":
      return "text-warning"
    case "En Curso":
      return "text-accent"
    default:
      return "text-muted-foreground"
  }
}

export function UpcomingAppointments() {
  return (
    <section className="flex-1">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-card-foreground">
          Proximas Citas
        </h3>
        <span className="text-xs text-muted-foreground">Hoy, 12 Feb 2026</span>
      </div>

      {/* Table Header */}
      <div className="mb-2 grid grid-cols-[1fr_1fr_auto_auto] gap-4 px-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <span>Cliente</span>
        <span>Servicio</span>
        <span className="w-24 text-center">Hora</span>
        <span className="w-24 text-right">Estado</span>
      </div>

      {/* Table Rows */}
      <div className="flex flex-col gap-2">
        {appointments.map((apt, i) => (
          <div
            key={i}
            className="group grid grid-cols-[1fr_1fr_auto_auto] items-center gap-4 rounded-xl bg-surface px-4 py-3 transition-colors hover:bg-secondary"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback
                  className={`text-[10px] font-semibold ${avatarColors[apt.initials] || "bg-muted text-muted-foreground"}`}
                >
                  {apt.initials}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-card-foreground group-hover:text-secondary-foreground">
                {apt.client}
              </span>
            </div>
            <span className="text-sm text-muted-foreground group-hover:text-secondary-foreground">
              {apt.service}
            </span>
            <span className="w-24 text-center font-mono text-sm text-muted-foreground group-hover:text-secondary-foreground">
              {apt.time}
            </span>
            <div className="flex w-24 items-center justify-end gap-1.5">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${getStatusStyle(apt.status)} bg-current group-hover:bg-secondary-foreground`}
              />
              <span className={`text-sm font-medium ${getStatusStyle(apt.status)} group-hover:text-secondary-foreground`}>
                {apt.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
