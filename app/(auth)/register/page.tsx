"use client"

import Link from "next/link"
import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { register, type RegisterState } from "@/modules/core/actions"

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState<RegisterState, FormData>(
    register,
    {}
  )

  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-card-foreground">Modulara</h1>
        <p className="mt-1 text-sm text-muted-foreground">Crea tu cuenta</p>
      </div>
      {state?.error && (
        <p className="mb-4 rounded-xl bg-destructive/10 px-3 py-2 text-center text-sm text-destructive">
          {state.error}
        </p>
      )}
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre</Label>
          <Input
            id="name"
            name="name"
            placeholder="Tu nombre"
            className="rounded-xl border-border"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="tu@email.com"
            className="rounded-xl border-border"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Mínimo 6 caracteres"
            className="rounded-xl border-border"
            minLength={6}
            required
          />
        </div>
        <Button
          type="submit"
          className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90"
          disabled={isPending}
        >
          {isPending ? "Creando cuenta…" : "Registrarme"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Inicia sesión
        </Link>
      </p>
    </>
  )
}