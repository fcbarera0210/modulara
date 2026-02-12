"use client"

import {
  CalendarDays,
  Users,
  Briefcase,
  Settings,
  LayoutGrid,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const navItems: { title: string; icon: React.ComponentType<{ className?: string }>; path: string }[] = [
  { title: "Inicio", icon: LayoutGrid, path: "" },
  { title: "Agenda", icon: CalendarDays, path: "/agenda" },
  { title: "Clientes", icon: Users, path: "/clientes" },
  { title: "Servicios", icon: Briefcase, path: "/servicios" },
  { title: "Configuracion", icon: Settings, path: "/settings" },
]

interface IconSidebarProps {
  tenantId: string
}

export function IconSidebar({ tenantId }: IconSidebarProps) {
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={0}>
      <aside className="sticky top-0 flex h-screen w-[72px] shrink-0 flex-col items-center bg-sidebar py-6">
        {/* Logo */}
        <Link
          href={`/${tenantId}`}
          className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-accent transition-colors hover:bg-sidebar-accent/80"
        >
          <span className="text-base font-bold text-sidebar-primary">M</span>
        </Link>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col items-center gap-2">
          {navItems.map((item) => {
            const href = `/${tenantId}${item.path}`
            const isActive = pathname === href || (item.path === "" && pathname === `/${tenantId}`)
            return (
              <Tooltip key={item.title}>
                <TooltipTrigger asChild>
                  <Link
                    href={href}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="sr-only">{item.title}</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={8}>
                  {item.title}
                </TooltipContent>
              </Tooltip>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="flex flex-col items-center gap-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Cerrar sesion</span>
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={8}>
              Cerrar sesion
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}
