"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  createOrganization,
  type OnboardingState,
} from "@/modules/core/actions"

export function OnboardingForm() {
  const [state, formAction, isPending] = useActionState<
    OnboardingState,
    FormData
  >(createOrganization, {})

  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-card-foreground">
          Crear organización
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Crea tu primera organización para empezar
        </p>
      </div>
      {state?.error && (
        <p className="mb-4 rounded-xl bg-destructive/10 px-3 py-2 text-center text-sm text-destructive">
          {state.error}
        </p>
      )}
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre de la organización</Label>
          <Input
            id="name"
            name="name"
            placeholder="Mi negocio"
            className="rounded-xl border-border"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug (URL)</Label>
          <Input
            id="slug"
            name="slug"
            placeholder="mi-negocio"
            className="rounded-xl border-border font-mono text-sm"
            pattern="[a-z0-9-]+"
            title="Solo letras minúsculas, números y guiones"
            required
          />
          <p className="text-xs text-muted-foreground">
            Solo letras minúsculas, números y guiones (ej: mi-negocio)
          </p>
        </div>
        <Button
          type="submit"
          className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90"
          disabled={isPending}
        >
          {isPending ? "Creando…" : "Crear organización"}
        </Button>
      </form>
    </>
  )
}