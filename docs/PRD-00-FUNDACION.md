# PRD-00 · Fundación técnica — Partner Manager (Kenny&Co)

> Prerrequisito de TODOS los módulos del [PLAN-PRS.md](PLAN-PRS.md). Nada de pantallas sin esto definido.
> Complementa `CLAUDE.md`: cubre lo que el blueprint visual no especifica — datos, seguridad, observabilidad, calidad.
> Estado: **v1.1 aprobada con decisiones** · 2026-07-23 · Decisiones #1 y #3 cerradas (ver §8); pendientes solo #2 y #4.

---

## 0. Objetivo

Definir la fundación que amarra las dos capas (CLIENTE y GESTIÓN) sobre **una sola base de datos con login único** (§7.1), de forma que cada módulo del plan se construya sobre contratos estables y no sobre mocks improvisados que luego haya que rehacer.

**Principio rector:** los mocks de Fase 1 deben tener **la misma forma** que los datos reales de la DB futura. El "backend después" del CLAUDE.md solo funciona si los tipos se definen una vez, aquí.

---

## 1. Modelo de datos multi-tenant

### 1.1 Decisión de arquitectura

- **Una sola DB PostgreSQL con Supabase SELF-HOSTED en el VPS Hostinger** (✅ decisión #1 actualizada, Opción A: stack Docker de Supabase — Postgres, GoTrue/Auth, PostgREST, Storage, Kong — corriendo en el VPS). Se conserva todo el diseño (Supabase Auth, RLS, SDK, Supabase CLI para migraciones); migrar a Supabase cloud después sería solo cambiar la URL del proyecto. Requisito: VPS con ≥4 GB RAM para el stack además de app y medios. Esquema compartido con **`tenant_id` en cada tabla de datos de cliente**.
- **Reparto de almacenamiento (explícito):** DB, auth y archivos livianos (avatares, thumbnails, CSV exportados) → **Supabase / Supabase Storage**. Medios pesados (grabaciones de sesiones, videos SOP, videos de Consejos, plantillas descargables) → **VPS Hostinger**, servidos con URLs firmadas por tenant (§2.3), para no inflar el plan de Supabase. Las tablas guardan solo la URL/key del medio, nunca el binario.
- **Migraciones versionadas:** toda alteración de esquema entra por **Supabase CLI** (`supabase/migrations/*.sql` en el repo, aplicadas vía CI) — nunca cambios manuales en el dashboard. **Backups (self-hosted, la DB vive en el VPS):** `pg_dump` diario por cron en el VPS con retención local ≥7 días + **workflow de n8n** que sube cada backup a almacenamiento externo gratuito (Google Drive; alternativa Backblaze B2 free tier) con retención externa ≥30 días y **alerta si un backup falla o no llega**. Regla: nunca el único backup dentro del mismo VPS — si el VPS muere, ahí estarían la DB y su respaldo. El mismo workflow n8n respalda los medios pesados (rsync/copia incremental al mismo destino externo). Restauración probada al menos 1 vez antes de tener clientes reales en producción.
- **Aislamiento por Row Level Security (RLS)**: las policies garantizan que un usuario cliente solo ve filas de su tenant. El rol admin (Kenny/equipo) ve todos los tenants.
- **No** DB-por-cliente ni schema-por-cliente: sobredimensionado para <100 clientes y rompe la vista unificada de GESTIÓN (Kanban unificado, Calendario unificado, Finanzas).

### 1.2 Entidades núcleo (v1)

Convenciones: PK `id uuid`, timestamps `created_at`/`updated_at` en `timestamptz` ISO 8601 (`YYYY-MM-DDTHH:mm:ssZ`), soft-delete con `deleted_at` donde aplique, tablas en inglés snake_case (código en inglés, UI en español).

| Tabla | Campos clave (síntesis) | Notas |
|---|---|---|
| `tenants` | `id, name, company, service_line, status, week_current, module_current, started_at` | 1 fila = 1 cliente (ej. sintético: "Blindaje 360") |
| `users` | `id, tenant_id?, email, role, display_name` | `tenant_id NULL` para equipo interno; `role`: ver §2 |
| `programs` | `id, name, weeks_total` | Digital OS = 12 semanas |
| `program_weeks` | `id, program_id, number, module, objective, why, what, deliverable_title` | plantilla global de las 12 semanas |
| `tenant_weeks` | `id, tenant_id, week_id, status, starts_on, ends_on` | instancia por cliente; `status: locked/active/done` |
| `tasks` | `id, tenant_id, week_id?, title, type, status, assignee, board` | un solo modelo para Kanban cliente (§7.3) y Kanban gestión; `board: client/admin`; `assignee: K/K1..K4/client` |
| `sops` | `id, area, module?, title, video_url, template_url, order_index` | viven en la Librería Maestra (§7.10), globales |
| `tenant_sop_state` | `id, tenant_id, sop_id, status, unlocked_at, completed_at` | desbloqueo progresivo (§7.4); el admin puede forzar `unlocked` |
| `sessions` | `id, tenant_id, week_id?, title, meet_url, recording_url, transcript, gemini_log jsonb` | bitácora Gemini = `{notes[], decisions[]}` |
| `deliverables` | `id, tenant_id, week_id, session_id?, title, status, document jsonb` | núcleo (§7.6): documento rich-text nativo + link a sesión |
| `events` | `id, tenant_id?, type, title, starts_at, ends_at, gcal_event_id?, status` | `gcal_event_id` reservado para sync §7.8; `tenant_id NULL` = evento interno |
| `contacts` | `id, kind, name, company, whatsapp, needs_followup, tenant_id?` | CRM; `kind: active/former/prospect/club` |
| `content_items` | `id, tenant_id, line, title, status, scheduled_for, channel` | Content Studio (§7.7): cola de publicación |
| `advice_videos` | `id, screen_key, title, duration_min, video_url` | Consejos de Kenny por pantalla |
| `activity_log` | `id, tenant_id?, user_id, action, entity, entity_id, meta jsonb, created_at` | alimenta "Actividad reciente" y auditoría |

Fase 2 añade `invoices/expenses/opportunities` — se diseñan en su momento, pero `tenants.service_line` y `activity_log` ya las anticipan.

### 1.3 Contrato con los mocks de Fase 1

- `lib/types.ts` (PR 04 del plan) se genera **desde este modelo**, no al revés. Mock = mismo shape que la fila de DB.
- Fechas en mocks: strings ISO 8601 (`"2026-07-23"` / `"2026-07-23T15:00:00-05:00"`). Nunca `Date` serializado ni formatos locales.
- Cuando llegue Supabase, los mocks se reemplazan por queries sin tocar componentes (capa `lib/data/` con interfaz única).

---

## 2. Auth, roles y seguridad

### 2.1 Auth
- **Email + contraseña** (sin Google, según mock de Login). **Supabase Auth** (✅ decisión #1).
- Login único que enruta por rol (§7.1): `client` → `/(cliente)`, roles internos → `/(gestion)`.
- Sesión: cookie httpOnly + middleware de Next.js protegiendo los route groups `(cliente)` y `(gestion)`.

### 2.2 Roles (v1 mínima, §7.9)
| Rol | Acceso |
|---|---|
| `client` | Solo su tenant, capa CLIENTE |
| `admin` | Todo: GESTIÓN + "Ver como cliente" de cualquier tenant |

K1–K4 **no son roles ni cuentas** en Fase 1 (§7.9: todos operan desde la misma cuenta): son valores del campo `assignee`. Si más adelante se dan accesos por miembro, se agrega rol `operator` sin migración de datos.

- **"Ver como cliente":** impersonación acotada al tenant, registrada en `activity_log` (`action: impersonate_start/stop`). Nunca cambia la sesión real del admin.

### 2.3 Reglas de seguridad (checklist por PR)
- RLS activa en toda tabla con `tenant_id`; tests de policies (un cliente jamás lee filas de otro tenant ni las notas internas SOLO ADMIN de su ficha).
- Validación de entrada con **Zod** en cada server action / route handler; nunca confiar en el cliente.
- Secretos solo en variables de entorno (`.env.local` git-ignored; `.env.example` versionado con claves vacías).
- Headers de seguridad en `next.config.ts` (CSP básica, `X-Frame-Options`, etc.).
- Rate limiting en login (bloqueo progresivo tras N intentos).
- Medios en el VPS Hostinger servidos con URLs firmadas o token por tenant — nunca URLs públicas adivinables para grabaciones de sesiones de clientes.
- **CORS del host de medios:** el servidor de medios del VPS solo acepta requests con `Origin` del dominio de la app (allowlist estricta en Caddy/Nginx); sin comodines ni acceso anónimo por hotlinking.
- Dependencias: `npm audit` en CI; Dependabot activado en el repo.

---

## 3. Logging y observabilidad

- **Logger único** en `lib/logger.ts` (pino o consola estructurada): JSON con `level, timestamp ISO, requestId, tenantId?, userId?, event, meta`. Prohibido `console.log` suelto (regla ESLint `no-console` con excepción del logger).
- **Errores de runtime:** Sentry (u opción self-hosted GlitchTip en el VPS) desde el PR de fundación — captura en server actions, route handlers y `error.tsx`.
- **`activity_log` (§1.2)** es el log de negocio (quién desbloqueó qué, quién delegó, quién impersonó); el logger técnico no lo sustituye.
- En Fase 1 con mocks: el logger ya existe y se usa; transporte consola en dev, Sentry en producción.

## 4. Manejo de errores y debug

- **Jerarquía de errores tipados** en `lib/errors.ts`: `AppError` base con `code`, `httpStatus`, `userMessage` (español, tono warm-tech) y `cause`. Subclases: `NotFoundError`, `ForbiddenError`, `ValidationError`, `IntegrationError`.
- **UI de error:** `error.tsx` y `not-found.tsx` por route group, con el sistema visual §4 (rojo coral `#ef4444` solo para crítico). Mensajes al cliente en español y sin detalles técnicos; el detalle va al logger con `requestId`.
- **Resultado tipado** en server actions: `{ ok: true, data } | { ok: false, error: { code, message } }` — nunca throw sin capturar hacia el cliente.
- **Debug:** `requestId` propagado (header → logger → Sentry) para correlacionar; flag `DEBUG_UI` en dev que muestra el `requestId` en pantallas de error.

## 5. Testing

| Nivel | Herramienta | Alcance Fase 1 |
|---|---|---|
| Unit | **Vitest** | `lib/` completo: progreso/donuts, desbloqueo progresivo (§7.4), cálculos de calendario, errores |
| Componentes | Vitest + Testing Library | primitivas (GlowCard, Consejo de Kenny), Kanban (drag & drop), franjas de estado |
| E2E | **Playwright** | flujos críticos: login por rol, aislamiento entre tenants (cuando haya DB), desbloquear SOP, mover tarjeta Kanban, "Ver como cliente" |
| Policies | pgTAP o tests de integración Supabase | RLS por tenant (desde que exista DB) |

- **Regla por PR:** todo PR `feat/*` incluye tests de su lógica (sin % obligatorio en UI pixel-perfect; sí cobertura en `lib/`).
- Smoke E2E de navegación (8 rutas cliente + 7 gestión responden 200) corre en cada PR.

## 6. CI/CD

- **GitHub Actions** (`.github/workflows/ci.yml`) en cada PR a `main`: `lint` (ESLint + Prettier) → `typecheck` (`tsc --noEmit`) → `test` (Vitest) → `build` (`next build`) → E2E smoke (Playwright). Branch protection: PR no mergeable con CI en rojo.
- **Deploy (✅ decisión #3):** `main` → producción automática en el **VPS Hostinger con Docker + Caddy/Nginx**; el job de deploy de CI construye la imagen y la publica en el VPS (SSH/registry). Requisito §8: cada sprint llega a producción real. Esto resuelve el riesgo #5 del plan.
- **Migraciones en CI:** paso `supabase db push` (o `migration up`) contra el proyecto Supabase antes del deploy de la app, para que esquema y código avancen juntos.
- Checks extra: `npm audit --audit-level=high` y grep de vocabulario prohibido ("Asignar") como paso de lint custom.

---

## 7. Impacto en el plan de PRs

PRD-00 se implementa en **3 PRs nuevos** entre el PR 01 y el resto:

| PR | Rama | Contenido | Depende de |
|---|---|---|---|
| 01b | `chore/fundacion-ci` | ESLint/Prettier estrictos, Vitest + Playwright, GitHub Actions, branch protection, `.env.example` | 01 |
| 01c | `chore/fundacion-core` | `lib/{logger,errors}.ts`, `error.tsx`/`not-found.tsx` base, middleware de auth mock por rol, headers de seguridad | 01b |
| 01d | `docs/modelo-datos` | Este PRD al repo + `lib/types.ts` generado del modelo §1.2 (absorbe la parte de tipos del antiguo PR 04) | 01c |

- El **PR 04** (`chore/mock-data`) pasa a depender de 01d y se limita a poblar mocks con el shape ya definido.
- El **PR 05** (login) usa el middleware y roles de 01c en vez de inventar un `lib/auth-mock.ts` propio.
- La integración real de Supabase (auth + DB + RLS) es un PR posterior (`feat/supabase-integracion`); gracias a §1.3 no obliga a reescribir pantallas.

## 8. Decisiones

1. ✅ **CERRADA (actualizada) — Supabase SELF-HOSTED en el VPS Hostinger** (Opción A: stack Docker completo) para auth + DB + RLS + Postgres. Medios pesados como archivos planos en el mismo VPS con URLs firmadas por tenant (§1.1). Backups: locales en el VPS + copia externa automatizada con n8n a Drive/storage free (§1.1); nunca solo dentro del VPS.
2. ⏳ **Pendiente (menor):** ¿Sentry SaaS o GlitchTip en el VPS? Recomendación: Sentry free tier para empezar.
3. ✅ **CERRADA — Deploy en el VPS Hostinger** con Docker + Caddy/Nginx; el deploy de CI apunta ahí (ver §6).
4. ⏳ **Pendiente (menor):** momento de la integración Supabase. Recomendación vigente: al cerrar la capa CLIENTE (fin de Sprint 04), para que GESTIÓN nazca contra datos reales.
