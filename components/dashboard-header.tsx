"use client"

import { Search, ChevronDown, LogOut } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { signOut } from "next-auth/react"

function getInitials(name?: string | null, email?: string | null): string {
  if (name?.trim()) {
    const parts = name.trim().split(/\s+/)
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase().slice(0, 2)
    }
    return name.slice(0, 2).toUpperCase()
  }
  if (email) {
    return email.slice(0, 2).toUpperCase()
  }
  return "?"
}

interface DashboardHeaderProps {
  user?: {
    name?: string | null
    email?: string | null
  }
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const initials = getInitials(user?.name, user?.email)
  const displayName = user?.name?.trim() || user?.email || "Usuario"

  return (
    <header className="flex items-center justify-between px-6 pb-4 pt-6">
      {/* Greeting */}
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10 border-2 border-accent/30">
          <AvatarFallback className="bg-accent text-accent-foreground text-sm font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-base font-semibold text-card-foreground">
            Hola, {displayName.split(/[\s@]/)[0]}!
          </h2>
          <p className="text-xs text-muted-foreground">
            Gestiona tu dia con Modulara
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="hidden max-w-sm flex-1 md:flex md:justify-center">
        <div className="relative w-full max-w-xs text-secondary-foreground">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar..."
            className="h-9 w-full rounded-xl border-0 bg-secondary pl-9 pr-4 text-sm text-secondary-foreground placeholder:text-secondary-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Account */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="bg-accent text-accent-foreground text-[10px] font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              Mi cuenta
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/login" })}>
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
