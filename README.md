# Modulara

Plataforma SaaS multi-tenant para que negocios gestionen sus operaciones y presencia web. **MVP:** dashboard administrativo con sistema de Citas/Agenda.

## Stack

- **Next.js 16** (App Router, Server Actions)
- **TypeScript** (strict)
- **Neon** (PostgreSQL serverless)
- **Drizzle ORM**
- **Auth.js v5** (JWT, credenciales)
- **Tailwind CSS** + **Shadcn/ui**

## Requisitos

- Node.js 18+
- pnpm (recomendado) o npm

## Instalación

```bash
# Clonar e instalar dependencias
git clone https://github.com/fcbarera0210/modulara.git
cd modulara
pnpm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env y completar DATABASE_URL, AUTH_SECRET y AUTH_URL

# Sincronizar el esquema con la base de datos
pnpm db:push
```

## Variables de entorno

| Variable        | Descripción |
|----------------|-------------|
| `DATABASE_URL` | Connection string de Neon (PostgreSQL). Obtener en [Neon Console](https://console.neon.tech). |
| `AUTH_SECRET`  | Secret para JWT/sesiones. Generar con: `openssl rand -base64 32` |
| `AUTH_URL`     | URL base de la app (desarrollo: `http://localhost:3000`) |

## Scripts

| Comando        | Descripción |
|----------------|-------------|
| `pnpm dev`     | Servidor de desarrollo |
| `pnpm build`   | Build de producción |
| `pnpm start`   | Servidor de producción |
| `pnpm db:push` | Sincroniza el schema Drizzle con la BD (crea/actualiza tablas) |
| `pnpm db:generate` | Genera migraciones a partir del schema |
| `pnpm db:migrate`  | Aplica migraciones |
| `pnpm db:studio`   | Abre Drizzle Studio |

## Flujo actual

1. **Registro** (`/register`) → crea usuario y redirige a login.
2. **Login** (`/login`) → Auth.js credenciales; redirige a onboarding o dashboard.
3. **Onboarding** (`/onboarding`) → crear primera organización (tenant); redirige al dashboard.
4. **Dashboard** (`/[tenantId]`) → panel con resumen, KPIs y próximas citas (UI v0).
5. **Configuración** (`/[tenantId]/settings`) → tema por tenant: colores (paletas predefinidas), bordes, tipografía (Google Fonts) y tamaños de fuente. El contraste del texto sobre botones y badges se ajusta automáticamente (WCAG).

## Tema por tenant

Cada organización puede personalizar su apariencia en **Configuración**:

- **Colores**: paletas predefinidas (primario, secundario, acento, badges) para mantener buen contraste.
- **Tipografía**: 5 fuentes de Google Fonts (Inter, Open Sans, Roboto, Lato, Poppins) para títulos y cuerpo.
- **Bordes y tamaños**: radio de bordes y tamaños de fuente base/títulos.
- **Contraste**: el color del texto sobre fondos primario/secundario/acento/badge se calcula automáticamente para cumplir WCAG AA.

La barra lateral del dashboard es fija en altura (`sticky`, viewport) para que todos los iconos (incl. cerrar sesión) queden visibles sin scroll.

## Estructura del proyecto

```
app/           # Rutas Next.js (auth, dashboard, api)
components/    # UI (Shadcn, sidebar, theme provider, dashboard)
db/schema/     # Esquema Drizzle (core + appointments)
lib/           # auth, db, utils, theme-options
modules/core/  # Lógica de negocio: usuarios, tenants, memberships, tema
drizzle/       # Migraciones SQL
```

Documentación de arquitectura y roadmap: [PROJECT_PLAN.md](PROJECT_PLAN.md).

## Licencia

Privado / por definir.
