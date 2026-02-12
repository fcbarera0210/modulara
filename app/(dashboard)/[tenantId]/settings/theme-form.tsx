"use client"

import { useActionState, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  updateTenantThemeAction,
  type UpdateThemeState,
} from "@/modules/core/actions"
import type { TenantThemeConfig } from "@/components/tenant-theme-provider"
import {
  PRIMARY_PALETTE,
  SECONDARY_PALETTE,
  ACCENT_PALETTE,
  BADGE_PALETTE,
  FONT_OPTIONS,
} from "@/lib/theme-options"

const BORDER_RADIUS_OPTIONS = [
  { value: "0.5rem", label: "Pequeño (0.5rem)" },
  { value: "0.75rem", label: "Mediano (0.75rem)" },
  { value: "1rem", label: "Grande (1rem)" },
  { value: "1.25rem", label: "Extra grande (1.25rem)" },
] as const

const FONT_SIZE_BASE_OPTIONS = [
  { value: "0.875rem", label: "Pequeño (14px)" },
  { value: "1rem", label: "Normal (16px)" },
  { value: "1.125rem", label: "Mediano (18px)" },
  { value: "1.25rem", label: "Grande (20px)" },
] as const

const FONT_SIZE_HEADING_OPTIONS = [
  { value: "1.25rem", label: "Pequeño (1.25rem)" },
  { value: "1.5rem", label: "Normal (1.5rem)" },
  { value: "1.875rem", label: "Mediano (1.875rem)" },
  { value: "2rem", label: "Grande (2rem)" },
  { value: "2.25rem", label: "Extra grande (2.25rem)" },
] as const

const CONTRAST_AA = 4.5

function ColorSwatches({
  name,
  label,
  palette,
  defaultValue,
}: {
  name: string
  label: string
  palette: readonly { value: string; label: string }[]
  defaultValue: string
}) {
  const initial = palette.some((p) => p.value === defaultValue)
    ? defaultValue
    : palette[0].value
  const [current, setCurrent] = useState(initial)
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <input type="hidden" name={name} value={current} readOnly />
      <div className="flex flex-wrap gap-2">
        {palette.map((opt) => (
          <label
            key={opt.value}
            className="flex cursor-pointer flex-col items-center gap-1"
          >
            <span
              className="block h-10 w-10 rounded-xl border-2 border-border shadow-sm transition-[border-color,transform] hover:scale-105"
              style={{
                backgroundColor: opt.value,
                borderColor: current === opt.value ? "hsl(var(--ring))" : undefined,
              }}
            />
            <span className="text-xs text-muted-foreground">{opt.label}</span>
            <input
              type="radio"
              name={`${name}-radio`}
              value={opt.value}
              checked={current === opt.value}
              className="sr-only"
              onChange={() => setCurrent(opt.value)}
            />
          </label>
        ))}
      </div>
    </div>
  )
}

interface ThemeFormProps {
  tenantId: string
  themeConfig: TenantThemeConfig
}

const DEFAULT_PRIMARY = "#1e3a5f"
const DEFAULT_SECONDARY = "#f1f5f9"
const DEFAULT_ACCENT = "#2563eb"
const DEFAULT_BADGE = "#1e40af"

function ensureAllowed<T extends { value: string }>(
  current: string | undefined,
  options: readonly T[],
  fallback: string
): string {
  const allowed = options.map((o) => o.value)
  return current && allowed.includes(current) ? current : fallback
}

export function ThemeForm({ tenantId, themeConfig }: ThemeFormProps) {
  const router = useRouter()
  const [state, formAction, isPending] = useActionState<UpdateThemeState, FormData>(
    (_prev, formData) => updateTenantThemeAction(tenantId, formData),
    {}
  )

  useEffect(() => {
    if (state?.success) router.refresh()
  }, [state?.success, router])

  const cfg = themeConfig ?? {}
  const primaryValue = ensureAllowed(cfg.primary?.trim(), PRIMARY_PALETTE, DEFAULT_PRIMARY)
  const secondaryValue = ensureAllowed(cfg.secondary?.trim(), SECONDARY_PALETTE, DEFAULT_SECONDARY)
  const accentValue = ensureAllowed(cfg.accent?.trim(), ACCENT_PALETTE, DEFAULT_ACCENT)
  const badgeValue = ensureAllowed(cfg.badgeColor?.trim(), BADGE_PALETTE, DEFAULT_BADGE)
  const borderRadiusValue = cfg.borderRadius || "1rem"
  const fontHeadingValue = ensureAllowed(
    cfg.fontHeading?.trim(),
    FONT_OPTIONS,
    FONT_OPTIONS[0].value
  )
  const fontBodyValue = ensureAllowed(
    cfg.fontBody?.trim(),
    FONT_OPTIONS,
    FONT_OPTIONS[0].value
  )
  const fontSizeBaseValue = cfg.fontSizeBase || "1rem"
  const fontSizeHeadingValue = cfg.fontSizeHeading || "1.5rem"

  const useSameFont = () => {
    const bodySelect = document.getElementById("fontBody") as HTMLSelectElement
    const headingSelect = document.getElementById("fontHeading") as HTMLSelectElement
    if (bodySelect?.value && !headingSelect?.value) headingSelect.value = bodySelect.value
    else if (headingSelect?.value) bodySelect.value = headingSelect.value
  }

  return (
    <div className="space-y-6">
      {state?.error && (
        <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="rounded-xl bg-success/10 px-3 py-2 text-sm text-success">
          Tema guardado correctamente.
        </p>
      )}

      <form action={formAction} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Colores</CardTitle>
            <CardDescription>
              Elige entre paletas con buen contraste. El color del texto sobre botones y badges se ajusta automáticamente para mantener legibilidad.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ColorSwatches
              name="primary"
              label="Color primario"
              palette={PRIMARY_PALETTE}
              defaultValue={primaryValue}
            />
            <ColorSwatches
              name="secondary"
              label="Color secundario"
              palette={SECONDARY_PALETTE}
              defaultValue={secondaryValue}
            />
            <ColorSwatches
              name="accent"
              label="Color de enlaces y acentos"
              palette={ACCENT_PALETTE}
              defaultValue={accentValue}
            />
            <ColorSwatches
              name="badgeColor"
              label="Color de badges"
              palette={BADGE_PALETTE}
              defaultValue={badgeValue}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bordes</CardTitle>
            <CardDescription>Radio de bordes de botones y tarjetas.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="borderRadius">Radio</Label>
              <select
                id="borderRadius"
                name="borderRadius"
                defaultValue={borderRadiusValue}
                className="flex h-10 w-full max-w-xs items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                {BORDER_RADIUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tipografía</CardTitle>
            <CardDescription>
              Fuentes de Google Fonts para títulos y cuerpo (5 opciones).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fontHeading">Fuente de títulos</Label>
              <select
                id="fontHeading"
                name="fontHeading"
                defaultValue={fontHeadingValue}
                className="flex h-10 w-full max-w-xs items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                {FONT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fontBody">Fuente de texto</Label>
              <select
                id="fontBody"
                name="fontBody"
                defaultValue={fontBodyValue}
                className="flex h-10 w-full max-w-xs items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                {FONT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={useSameFont}
              className="rounded-xl"
            >
              Usar misma fuente en ambos
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tamaños de fuente</CardTitle>
            <CardDescription>
              Tamaño base del texto y de los títulos.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fontSizeBase">Tamaño texto base</Label>
              <select
                id="fontSizeBase"
                name="fontSizeBase"
                defaultValue={fontSizeBaseValue}
                className="flex h-10 w-full max-w-xs items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                {FONT_SIZE_BASE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fontSizeHeading">Tamaño títulos</Label>
              <select
                id="fontSizeHeading"
                name="fontSizeHeading"
                defaultValue={fontSizeHeadingValue}
                className="flex h-10 w-full max-w-xs items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                {FONT_SIZE_HEADING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Button
          type="submit"
          className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90"
          disabled={isPending}
        >
          {isPending ? "Guardando…" : "Guardar tema"}
        </Button>
      </form>
    </div>
  )
}
