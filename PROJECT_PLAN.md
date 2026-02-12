# Modulara - Technical Roadmap & Architecture

## 1. Visión del Proyecto
Plataforma SaaS Multi-tenant ("Modulara") que permite a negocios gestionar sus operaciones y presencia web.
**Enfoque MVP:** Dashboard administrativo personalizable con sistema de Citas/Agenda.
**Filosofía de Arquitectura:** Monolito Modular sobre Next.js. Todo vive en un repo, pero el código está desacoplado por dominios funcionales.

## 2. Stack Tecnológico
* **Framework:** Next.js 15 (App Router, Server Actions).
* **Lenguaje:** TypeScript (Strict Mode).
* **Base de Datos:** Neon (PostgreSQL Serverless).
* **ORM:** Drizzle ORM (por su ligereza y soporte serverless).
* **Auth:** Auth.js v5 (NextAuth) - Estrategia JWT.
* **UI/UX:** Tailwind CSS + Shadcn/ui.
* **Gestión de Estado (Server):** React Query (TanStack Query) o simplemente Server Components + `useFormStatus`.
* **Gestión de Estado (Client):** Zustand (solo si es estrictamente necesario).

## 3. Arquitectura de Software

### 3.1 Estructura de Carpetas (Domain Driven Design simplificado)
Para evitar el "spaghetti code" en un Next.js grande, separaremos la lógica de negocio (`modules`) de la capa de presentación (`app`).

```text
src/
├── app/                        # Rutas de Next.js
│   ├── (auth)/                 # Login, Register, Forgot Password
│   ├── (dashboard)/            # Layout del panel administrativo (protegido)
│   │   ├── [tenantId]/         # Espacio de trabajo dinámico
│   │   │   ├── settings/       # Configuración del tenant
│   │   │   ├── appointments/   # UI del Módulo de Citas
│   │   │   └── page.tsx        # Dashboard Home
│   └── api/                    # Webhooks o rutas externas (si fueran necesarias)
├── components/                 # UI Kit base (Shadcn)
├── lib/                        # Utilidades, configuración de Auth, Drizzle Client
├── db/                         # Esquema de Drizzle y migraciones
└── modules/                    # Lógica de Negocio Pura (Backend Logic)
    ├── core/                   # Gestión de Tenants, Usuarios, Auth, Theming
    │   ├── actions.ts          # Server Actions
    │   ├── services.ts         # Lógica de acceso a BD
    │   └── types.ts
    └── appointments/           # Módulo de Citas
        ├── actions.ts
        ├── services.ts
        └── utils.ts            # Lógica de intervalos de tiempo
```

### 3.2 Estrategia Multi-tenant & Seguridad
Tenant Isolation: TODAS las tablas de negocio (excepto users y tenants) deben tener una columna tenant_id.

Middleware: Detectará el subdominio o la ruta para inyectar el contexto del tenant.

RLS Lógico: Cada query a la base de datos debe incluir where(eq(table.tenantId, currentTenantId)).

### 3.3 Sistema de Theming (Personalización)
En la tabla tenants, tendremos una columna theme_config (JSON) que guarda colores primarios, radio de bordes, y fuente.

Un componente TenantThemeProvider en el layout del dashboard leerá esta config e inyectará variables CSS en el :root del documento HTML.

Ej: --primary: #ff5733;

Tailwind estará configurado para usar estas variables: bg-primary -> var(--primary).

## 4. Diseño de Base de Datos (Drizzle Schema)
Core Schema
users: id, email, password (o provider id), role (admin/member).

tenants: id, name, slug (url), theme_config (json), owner_id.

memberships: user_id, tenant_id, role (Link table para que un usuario pueda estar en varios negocios).

Module: Appointments Schema
services: id, tenant_id, name, duration_min, price, active.

staff: id, tenant_id, name, availability_rules (json).

appointments: id, tenant_id, service_id, customer_email, start_time, end_time, status (pending, confirmed, cancelled).

## 5. Roadmap de Desarrollo (Fase 1)
* Paso 1: "Cimientos"
Setup de Next.js + Drizzle + Neon.

Configuración de Auth.js (Login/Register).

Creación de flujo "Onboarding": Crear una cuenta -> Crear una Organización (Tenant).

* Paso 2: "El Camaleón" (Theming)
Crear página de configuración del Tenant.

Implementar el selector de colores.

Conectar TenantThemeProvider para que el dashboard cambie de color según la BD.

* Paso 3: "Agenda Core"
CRUD de Servicios (Ej: "Corte de Pelo - 30min").

Lógica de disponibilidad (Generar slots libres).

Creación de Citas (Manual desde el dashboard por ahora).

Visualización (Lista o Calendario básico).

## 6. Reglas para la IA (Cursor)
Strict Typing: No usar any. Definir interfaces para todo, especialmente las respuestas de la BD.

Server Actions First: Preferir Server Actions sobre API Routes para la interacción con la BD.

Shadcn/UI: Usar componentes de Shadcn para toda la UI. No inventar CSS si no es necesario.

Modularidad: Si estoy trabajando en "Citas", el código va en modules/appointments, no mezclado con core.