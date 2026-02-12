/**
 * Opciones permitidas para el tema (colores y fuentes).
 * Colores limitados para mantener buen contraste; fuentes desde Google Fonts.
 */

export const PRIMARY_PALETTE = [
  { value: "#1e3a5f", label: "Azul oscuro" },
  { value: "#14532d", label: "Verde oscuro" },
  { value: "#4c1d95", label: "Violeta" },
  { value: "#7c2d12", label: "Ámbar oscuro" },
  { value: "#1e293b", label: "Slate" },
] as const

export const SECONDARY_PALETTE = [
  { value: "#f1f5f9", label: "Gris claro" },
  { value: "#e0f2fe", label: "Celeste claro" },
  { value: "#fef3c7", label: "Amarillo claro" },
  { value: "#d1fae5", label: "Verde claro" },
  { value: "#fce7f3", label: "Rosa claro" },
] as const

export const ACCENT_PALETTE = [
  { value: "#2563eb", label: "Azul" },
  { value: "#7c3aed", label: "Púrpura" },
  { value: "#059669", label: "Esmeralda" },
  { value: "#dc2626", label: "Rojo" },
  { value: "#ea580c", label: "Naranja" },
] as const

export const BADGE_PALETTE = [
  { value: "#1e40af", label: "Azul" },
  { value: "#6b21a8", label: "Violeta" },
  { value: "#166534", label: "Verde" },
  { value: "#b91c1c", label: "Rojo" },
  { value: "#c2410c", label: "Naranja" },
] as const

export const ALLOWED_PRIMARY = PRIMARY_PALETTE.map((p) => p.value)
export const ALLOWED_SECONDARY = SECONDARY_PALETTE.map((p) => p.value)
export const ALLOWED_ACCENT = ACCENT_PALETTE.map((p) => p.value)
export const ALLOWED_BADGE = BADGE_PALETTE.map((p) => p.value)

/** 5 fuentes de Google Fonts para títulos y cuerpo */
export const FONT_OPTIONS = [
  { value: "Inter", label: "Inter" },
  { value: "Open Sans", label: "Open Sans" },
  { value: "Roboto", label: "Roboto" },
  { value: "Lato", label: "Lato" },
  { value: "Poppins", label: "Poppins" },
] as const

export const ALLOWED_FONTS = FONT_OPTIONS.map((f) => f.value)
