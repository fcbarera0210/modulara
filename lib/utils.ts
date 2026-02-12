import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const DEFAULT_PRIMARY_HSL = "220 15% 15%"

/**
 * Converts hex color to HSL string for CSS variables.
 * Returns "H S% L%" (no "hsl()" wrapper) for use with hsl(var(--primary)).
 */
export function hexToHsl(hex: string): string {
  const cleaned = hex.replace(/^#/, "")
  if (!/^([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(cleaned)) return DEFAULT_PRIMARY_HSL

  let r: number, g: number, b: number
  if (cleaned.length === 3) {
    r = parseInt(cleaned[0] + cleaned[0], 16) / 255
    g = parseInt(cleaned[1] + cleaned[1], 16) / 255
    b = parseInt(cleaned[2] + cleaned[2], 16) / 255
  } else {
    r = parseInt(cleaned.slice(0, 2), 16) / 255
    g = parseInt(cleaned.slice(2, 4), 16) / 255
    b = parseInt(cleaned.slice(4, 6), 16) / 255
  }

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6
        break
      case g:
        h = ((b - r) / d + 2) / 6
        break
      default:
        h = ((r - g) / d + 4) / 6
    }
  }

  const H = Math.round(h * 360)
  const S = Math.round(s * 100)
  const L = Math.round(l * 100)
  return `${H} ${S}% ${L}%`
}

/**
 * Relative luminance (0-1) per WCAG.
 * https://www.w3.org/WAI/GL/wiki/Relative_luminance
 */
function getLuminance(hex: string): number {
  const cleaned = hex.replace(/^#/, "")
  if (!/^([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(cleaned)) return 0.5
  let r: number, g: number, b: number
  if (cleaned.length === 3) {
    r = parseInt(cleaned[0] + cleaned[0], 16) / 255
    g = parseInt(cleaned[1] + cleaned[1], 16) / 255
    b = parseInt(cleaned[2] + cleaned[2], 16) / 255
  } else {
    r = parseInt(cleaned.slice(0, 2), 16) / 255
    g = parseInt(cleaned.slice(2, 4), 16) / 255
    b = parseInt(cleaned.slice(4, 6), 16) / 255
  }
  const [rs, gs, bs] = [r, g, b].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  )
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

/**
 * Contrast ratio between two hex colors (1-21).
 * WCAG AA requires >= 4.5 for normal text.
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const L1 = getLuminance(hex1)
  const L2 = getLuminance(hex2)
  const lighter = Math.max(L1, L2)
  const darker = Math.min(L1, L2)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Returns HSL string for foreground that meets contrast on the given background.
 * Uses white (0 0% 100%) or black (0 0% 0%) depending on background luminance.
 */
export function getContrastForegroundHsl(backgroundHex: string): string {
  const lum = getLuminance(backgroundHex)
  const whiteContrast = getContrastRatio(backgroundHex, "#ffffff")
  const blackContrast = getContrastRatio(backgroundHex, "#000000")
  if (whiteContrast >= 4.5) return "0 0% 100%"
  if (blackContrast >= 4.5) return "0 0% 0%"
  return lum > 0.5 ? "0 0% 0%" : "0 0% 100%"
}
