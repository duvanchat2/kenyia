# Cronograma de trabajo — Partner Manager (Kenny&Co)

> Alineado con [PLAN-PRS.md](PLAN-PRS.md) (26 PRs) y `CLAUDE.md` §8. Cada PR de feature incluye sus subtareas de testing, logging y errores como parte del **Definition of Done** — nunca en PR aparte.
> Fundación: [PRD-00-FUNDACION.md](PRD-00-FUNDACION.md). Specs de contexto: [claude-specs/](claude-specs/).

---

## FASE 1 — MVP Operativo (3–4 meses)

### Pre-sprint — Fundación (antes de cualquier pantalla)
**Entregable:** repo desplegable, tokens, shells, capa de datos mock tipada, CI y fundación técnica completos. **Dependencias:** ninguna (arranque).

**PR 01 · `chore/setup-nextjs`**
- [ ] `create-next-app` (App Router, TS estricto) + Tailwind v4 + shadcn init + `lucide-react`
- [ ] Fuentes Satoshi (Fontshare) + JetBrains Mono + Space Mono (verificar licencia/CDN, fallback local)
- [ ] `.gitignore`, README mínimo, subir `CLAUDE.md` + `story_board/`
- [ ] Aceptación: `npm run dev` con fondo `#050510`; `npm run build` verde

**PR 01b · `chore/fundacion-ci`**
- [ ] ESLint (incl. `no-console`) + Prettier estrictos
- [ ] Vitest + Testing Library configurados; Playwright con tag `@smoke`
- [ ] `.github/workflows/ci.yml`: lint→typecheck→test→build→E2E smoke + `npm audit` + grep "Asignar" (§7.5)
- [ ] Branch protection en `main`; Dependabot activo
- [ ] **Entorno `staging`** además de producción (deploy de preview antes de que Kenny/clientes vean cambios)
- [ ] `.env.example` versionado
- [ ] Mover `docs/claude-specs/github.md` → `.github/CLAUDE.md`

**PR 01c · `chore/fundacion-core`**
- [ ] `lib/logger.ts` (pino JSON) + `lib/errors.ts` (jerarquía `AppError`)
- [ ] `error.tsx` / `not-found.tsx` base por route group (visual §4)
- [ ] Middleware de auth mock por rol + headers de seguridad en `next.config.ts`
- [ ] `requestId` propagado; flag `DEBUG_UI`
- [ ] Mover specs → `lib/security/CLAUDE.md` y `lib/observability/CLAUDE.md`
- [ ] DoD: tests unit de logger/errors/middleware en este PR

**PR 01d · `docs/modelo-datos`**
- [ ] PRD-00 al repo + `lib/types.ts` generado del modelo §1.2 (fechas ISO 8601)
- [ ] Esqueleto de interfaz `lib/data/` (contrato único mock→Supabase)
- [ ] Mover specs → `lib/data/CLAUDE.md` y `tests/CLAUDE.md`
- [ ] DoD: `tsc` verde; tests de shape/parsers si aplica

**PR 02 · `chore/design-tokens`**
- [ ] Tokens §4 en `@theme` (colores, radios 8–18px, glows, gradients K/K1–K4)
- [ ] Primitivas: `GlowCard`, `HudCorners`, `AccentBar`, `StatusDot`, `MonoLabel`
- [ ] Página `/dev/tokens`; amarillo `#facc15` solo como token `consejo`
- [ ] DoD: tests de componentes de primitivas

**PR 03 · `chore/layout-shell`**
- [ ] Layout `(cliente)` sidebar 240px, menú §6 SIN "Biblioteca" (§7.2), 8 rutas stub
- [ ] DoD: smoke E2E de las 8 rutas

**PR 04 · `chore/mock-data`**
- [ ] Mocks de Blindaje 360 / Mauricio Corzo (Semana 2 · Content OS) + equipo K/K1–K4 (§7.9) con el shape de 01d
- [ ] `lib/progreso.ts` (cálculo real de donuts/porcentajes)
- [ ] DoD: tests unit de `lib/progreso.ts`; logging en la capa de datos

### Sprint 01 — Login + Home + Ruta (3 sem)
**Entregable:** cliente entra y ve su consola de semana y su ruta, en producción real. **Dependencias:** pre-sprint completo.

**PR 05 · `feat/login-cliente`** (dep: 02, 01c)
- [ ] Split cinematográfico + card glass (sin Google), starfield + auroras, inputs electrificados
- [ ] Login mock que enruta por rol (§7.1)
- [ ] DoD: rate limiting mock documentado; logging de intentos; errores tipados (`ValidationError`); E2E de enrutamiento por rol

**PR 06 · `feat/consejo-kenny`** (dep: 03)
- [ ] Callout amarillo exclusivo + chip flotante + modal placeholder + registro por pantalla
- [ ] DoD: test de que el amarillo no se usa fuera; test de colapso/reapertura

**PR 07 · `feat/home-cliente`** (dep: 03, 04, 06)
- [ ] Hero glass + donut + 4 KPIs + checklist + última sesión/SOP + ruta 12 nodos, todo derivado de mocks
- [ ] DoD: tests de cálculos de KPIs/donut; logging de vista; error boundary; vocabulario CLIENTE

**PR 08 · `feat/ruta-digital-os`** (dep: 03, 04, 06)
- [ ] Hero + donut grande + 3 cards maestras + timeline 12 semanas con estados
- [ ] DoD: tests de derivación de estados de semana; errores tipados en la carga

### Sprint 02 — Kanban cliente + SOP's (3 sem)
**Entregable:** el cliente opera su semana (arrastra tareas) y consume SOP's con desbloqueo. **Dependencias:** Sprint 01.

**PR 09 · `feat/kanban-semana`** (dep: 07) — `// CORRECCIÓN VIDEO §7.3`
- [ ] Kanban 3 columnas + drag & drop + panel de tarjeta (accionable + cómo + recurso) + persistencia localStorage
- [ ] Checklist de Home refleja el cambio
- [ ] DoD: tests de transición de estado + Testing Library del DnD; logging de movimientos; documentar supuesto sync cliente↔gestión

**PR 10 · `feat/sops-cliente`** (dep: 07) — §7.4, §7.5, §7.2
- [ ] Hero + donut + filtros + destacado + 3 franjas (12 SOP's)
- [ ] `lib/desbloqueo.ts` — lógica de desbloqueo progresivo mock
- [ ] DoD: tests unit de `desbloqueo.ts` (candado y desbloqueo); E2E de desbloqueo; grep "Asignar" = 0; `ForbiddenError` al abrir SOP bloqueado; logging `sop_unlock`

### Sprint 03 — Sesiones + Entregables (3 sem)
**Entregable:** el núcleo del valor (§7.6) navegable con mocks. **Dependencias:** Sprint 01 (03, 04).

**PR 11 · `feat/sesiones`** (dep: 03, 04)
- [ ] Galería + player placeholder + transcripción + bitácora Gemini (notas/decisiones)
- [ ] Componentes `player/transcripcion` reutilizables (para PR 12)
- [ ] DoD: tests de parseo de bitácora; logging; errores

**PR 12 · `feat/entregables`** (dep: 11) — `// CORRECCIÓN VIDEO §7.6`
- [ ] 3 franjas + detalle con video + transcripción + documento juntos (rich-text nativo)
- [ ] DoD: tests de estados de franja; `NotFoundError` en `[id]` inexistente + `not-found.tsx`; logging de apertura

### Sprint 04 — Calendario + Cuenta + Content Studio (2–3 sem)
**Entregable:** capa CLIENTE completa. Al cierre: **integración Supabase** (decisión #4). **Dependencias:** Sprints 01–03.

**PR 13 · `feat/calendario-cliente`** (dep: 04)
- [ ] Vista mes + eventos por tipo/color + "Unirse" placeholder; modelo compatible con sync GCal (§7.8)
- [ ] DoD: tests de cálculos de calendario; logging; errores

**PR 14 · `feat/cuenta-cliente`** (dep: 13)
- [ ] Tabs Datos/Equipo/Consejos/Soporte/Configuración; equipo genérico §7.9; `wa.me` placeholder
- [ ] DoD: tests de tabs; logging

**PR 15 · `feat/content-studio`** (dep: 07) — §7.7, sin mock: **validar wireframe con Kenny antes de codificar**
- [ ] Tablero tipo Miro simple + Content Calendar + export CSV mock + cola de publicación
- [ ] DoD: tests de estados de cola y export; logging; errores; UI mínima (§7.14)

**PR extra · `feat/supabase-integracion`** (fin de Sprint 04, decisión #4)
- [ ] Proyecto Supabase + migraciones iniciales del modelo §1.2 vía CLI
- [ ] Auth real (email+contraseña) reemplaza mock; RLS + policies
- [ ] `lib/data/` cambia de mock → Supabase sin tocar componentes (§1.3)
- [ ] `pg_dump` cron en VPS; Sentry conectado a producción
- [ ] DoD: pgTAP de RLS; E2E de aislamiento entre tenants; logging con `tenantId` real

### Sprint 05 — Comando Central + Kanban Unificado (3 sem)
**Entregable:** Kenny opera su día desde la consola. **Dependencias:** Sprint 04 (GESTIÓN nace contra datos reales). ⚠️ Agendar aquí la **sesión de diseño §7.11** con Kenny.

**PR 16 · `chore/layout-gestion`** (dep: 03)
- [ ] Layout `(gestion)` denso sin glass + sidebar con bloque PORTAL CLIENTES + stubs
- [ ] DoD: smoke E2E 7 rutas; middleware bloquea rol `client`

**PR 17 · `feat/comando-central`** (dep: 16, 04)
- [ ] 4 KPIs + agenda + Pin "Urgente Kenny" + clientes activos + actividad reciente (desde `activity_log`) + donut por línea
- [ ] DoD: tests de agregaciones; logging; errores

**PR 18 · `feat/kanban-unificado`** (dep: 16, 09)
- [ ] 4 columnas + filtros cliente/módulo + 6 tipos + panel con **Delegar a K/K1–K4** (§7.9, §7.5)
- [ ] DoD: tests de filtros y delegación; `activity_log` de delegaciones; E2E drag & drop

### Sprint 06 — Cartera + Ficha + Calendario Unificado + Crear cliente (3 sem)
**Entregable:** administración completa de clientes. **Dependencias:** Sprint 05 + diseño §7.11 aprobado.

**PR 19 · `feat/clientes-cartera`** (dep: 16)
- [ ] Lista maestra + KPIs + widget proyección (hueco octubre) + fichas resumen
- [ ] DoD: tests de proyección; logging

**PR 20 · `feat/ficha-cliente`** (dep: 19)
- [ ] Expediente completo + **notas internas SOLO ADMIN** + "Ver como cliente" + "Exportar" placeholder
- [ ] DoD: E2E de impersonación registrada en `activity_log`; test/policy de que notas internas no existen en `(cliente)`; errores tipados

**PR 21 · `feat/calendario-unificado`** (dep: 16, 13)
- [ ] Mes multi-cliente + 6 tipos por color + alertas de conflicto/sin confirmar
- [ ] DoD: tests de detección de solape; logging

**PR 22 · `feat/crear-cliente` — 🔒 BLOQUEADO hasta diseño §7.11** (dep: 19, 20 + diseño aprobado por Kenny)
- [ ] (previsto) Crear usuario-cliente + amarrar a dashboard + desbloquear recursos iniciales + enviar brief
- [ ] DoD previsto: Zod en creación; `activity_log`; E2E del alta completa; RLS del nuevo tenant
- [ ] ⚠️ No abrir la rama sin diseño; la sesión de diseño debe ocurrir en Sprint 04–05

### Sprint 07 — Contactos + Librería Maestra (2 sem)
**Entregable:** CRM operativo y catálogo central que activa SOP's globalmente. **Dependencias:** Sprint 05 (16); PR 24 depende también de 10.

**PR 23 · `feat/contactos-crm`** (dep: 16)
- [ ] Tabla 247 contactos + filtros por segmento + WhatsApp + "Requieren seguimiento"
- [ ] DoD: tests de filtros; logging

**PR 24 · `feat/libreria-maestra`** (dep: 16, 10) — §7.10, §7.5
- [ ] Catálogo 7 áreas (Visión = dorado); crear SOP aquí → aparece en "Actualizaciones" de todos los clientes; verbo "Desbloquear"
- [ ] DoD: test de activación global; ausencia de flujo de crear SOP por cliente; `activity_log` de creación/desbloqueo

### Sprint 08 — QA + simplicidad (2 sem)
**Entregable:** Fase 1 estable en producción con clientes reales. **Dependencias:** PRs 05–24 mergeados.

**PR 25 · `refactor/simplicidad-qa`**
- [ ] Auditoría de vocabulario (verbos §6), regla de oro de colores, grep "Asignar" = 0
- [ ] Eliminación de UI no pedida (§7.14), revisión responsive
- [ ] Fixes de QA con clientes reales; checklist §11 verde en todas las pantallas
- [ ] Limpiar rutas temporales (`/dev/tokens`, stubs)
- [ ] DoD: suite completa verde; revisión de cobertura en `lib/`

---

## FASE 2 — Inteligencia (+2 meses)
Dependencia: Fase 1 en producción estable. En orden: `feat/finanzas` (§7.12: números grandes, utilidad, flujo de caja 90 días, carga Excel/manual) → `feat/pipeline` (§7.13) → `feat/proyeccion-facturacion` → `feat/export-excel` → integraciones reales (Google Calendar §7.8 bidireccional, Meet/Gemini, WhatsApp, pasarela COP).

## FASE 3 — IA (+3 meses)
`feat/partner-bot` → `feat/consulta-transcripciones` → `feat/consejos-autogenerados`.

---

## Hitos por fase
- **H1 (fin pre-sprint):** repo con CI verde, deploy a VPS operativo, fundación completa.
- **H2 (fin Sprint 04):** capa CLIENTE completa + **Supabase real integrado** (auth+DB+RLS).
- **H3 (fin Sprint 06):** administración de clientes end-to-end (incluye §7.11).
- **H4 (fin Sprint 08):** Fase 1 = MVP en producción con clientes reales; Kenny&Co sin Notion/Excel/Drive.
- **H5 (Fase 2):** detección de huecos de facturación con 60 días de anticipación.
- **H6 (Fase 3):** Partner Bot en producción.

## Ruta crítica
01 → 01b → 01c → 01d → 04 → 07 → 09/10 → 11 → 12 → **supabase-integracion** → 16 → 17/18 → 19 → 20 → **22 (§7.11, bloqueado)** → 25.
Estrangulamientos: la integración Supabase (fin S04, condiciona que GESTIÓN nazca con datos reales) y el diseño §7.11 (si no se resuelve en S04–S05, el PR 22 bloquea el cierre de Fase 1).

## Estado de decisiones
- ✅ **Cerradas:** Supabase **self-hosted** (auth+DB+RLS) · deploy VPS Hostinger Docker+Caddy + **staging** · backups n8n → Drive/B2 · **Brevo** (emails transaccionales) · **Bunny.net** (streaming de medios, costo a exponer a Kenny) · Sentry free tier · integración Supabase al fin del Sprint 04 · K1–K4 como `assignee` · mock = shape de DB · DoD (tests/logging/errores en el mismo PR) · legal fuera de alcance (herramienta interna).
- Ver detalle de riesgos y dueños en [RIESGOS-Y-PENDIENTES.md](RIESGOS-Y-PENDIENTES.md).
- ⏳ **Abiertas:** diseño del módulo crear-cliente **§7.11** (crítica, antes de S06) · wireframe de **Content Studio** validado por Kenny (antes del PR 15) · acceso al código del módulo de autopublicación existente (§7.7, afecta Fase 2) · licencia/fallback de Satoshi (menor, en PR 01).
