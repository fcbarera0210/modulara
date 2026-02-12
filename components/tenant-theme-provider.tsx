"use client"

import { useEffect } from "react"
import { hexToHsl, getContrastForegroundHsl } from "@/lib/utils"

const GOOGLE_FONTS_BASE = "https://fonts.googleapis.com/css2"
const FONT_WEIGHTS = "400;500;600;700"

function getGoogleFontUrl(family: string): string {
  const encoded = family.replace(/ /g, "+")
  return `${GOOGLE_FONTS_BASE}?family=${encoded}:wght@${FONT_WEIGHTS}&display=swap`
}

function loadGoogleFont(family: string): void {
  const id = `gf-${family.replace(/\s/g, "-")}`
  if (document.getElementById(id)) return
  const link = document.createElement("link")
  link.id = id
  link.rel = "stylesheet"
  link.href = getGoogleFontUrl(family)
  document.head.appendChild(link)
}

const THEME_VARS = [
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--accent",
  "--accent-foreground",
  "--ring",
  "--badge",
  "--badge-foreground",
  "--radius",
  "--font-heading",
  "--font-body",
  "--font-size-base",
  "--font-size-heading",
] as const

export type TenantThemeConfig = {
  primary?: string
  secondary?: string
  accent?: string
  badgeColor?: string
  borderRadius?: string
  fontFamily?: string
  fontHeading?: string
  fontBody?: string
  fontSizeBase?: string
  fontSizeHeading?: string
} | null

interface TenantThemeProviderProps {
  themeConfig: TenantThemeConfig
  children: React.ReactNode
}

/**
 * Injects tenant theme CSS variables into document root.
 * Expects primary in hex; converts to HSL for Tailwind (hsl(var(--primary))).
 */
export function TenantThemeProvider({ themeConfig, children }: TenantThemeProviderProps) {
  useEffect(() => {
    const root = document.documentElement

    THEME_VARS.forEach((key) => root.style.removeProperty(key))

    if (!themeConfig) {
      return
    }

    if (themeConfig.primary) {
      const primaryHsl = hexToHsl(themeConfig.primary)
      root.style.setProperty("--primary", primaryHsl)
      root.style.setProperty("--primary-foreground", getContrastForegroundHsl(themeConfig.primary))
      if (!themeConfig.accent) {
        root.style.setProperty("--accent", primaryHsl)
        root.style.setProperty("--accent-foreground", getContrastForegroundHsl(themeConfig.primary))
        root.style.setProperty("--ring", primaryHsl)
      }
    }
    if (themeConfig.secondary) {
      const secondaryHsl = hexToHsl(themeConfig.secondary)
      root.style.setProperty("--secondary", secondaryHsl)
      root.style.setProperty("--secondary-foreground", getContrastForegroundHsl(themeConfig.secondary))
    }
    if (themeConfig.accent) {
      const accentHsl = hexToHsl(themeConfig.accent)
      root.style.setProperty("--accent", accentHsl)
      root.style.setProperty("--accent-foreground", getContrastForegroundHsl(themeConfig.accent))
      root.style.setProperty("--ring", accentHsl)
    }
    if (themeConfig.badgeColor) {
      const badgeHsl = hexToHsl(themeConfig.badgeColor)
      root.style.setProperty("--badge", badgeHsl)
      root.style.setProperty("--badge-foreground", getContrastForegroundHsl(themeConfig.badgeColor))
    }
    if (themeConfig.borderRadius) {
      root.style.setProperty("--radius", themeConfig.borderRadius)
    }
    if (themeConfig.fontHeading) {
      loadGoogleFont(themeConfig.fontHeading)
      root.style.setProperty("--font-heading", `"${themeConfig.fontHeading}", sans-serif`)
    }
    if (themeConfig.fontBody) {
      loadGoogleFont(themeConfig.fontBody)
      root.style.setProperty("--font-body", `"${themeConfig.fontBody}", sans-serif`)
    }
    if (themeConfig.fontFamily) {
      root.style.setProperty("--font-geist-sans", themeConfig.fontFamily)
      if (!themeConfig.fontHeading) root.style.setProperty("--font-heading", themeConfig.fontFamily)
      if (!themeConfig.fontBody) root.style.setProperty("--font-body", themeConfig.fontFamily)
    }
    if (themeConfig.fontSizeBase) {
      root.style.setProperty("--font-size-base", themeConfig.fontSizeBase)
    }
    if (themeConfig.fontSizeHeading) {
      root.style.setProperty("--font-size-heading", themeConfig.fontSizeHeading)
    }

    return () => {
      THEME_VARS.forEach((key) => root.style.removeProperty(key))
      if (themeConfig.fontFamily) {
        root.style.removeProperty("--font-geist-sans")
      }
    }
  }, [themeConfig])

  return <>{children}</>
}
